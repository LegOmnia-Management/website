import crypto from "crypto";
import { WebinarRegistration, WebinarVerification } from "../models/index.js";
import { sendMail } from "../utils/mailer.js";

const MINUTE_MS = 60 * 1000;
const HOUR_MS = 60 * MINUTE_MS;

const CODE_VALIDITY_MS = 10 * MINUTE_MS; // durée de validité d'un code
const RESEND_COOLDOWN_MS = MINUTE_MS;     // délai minimum entre deux envois à la même adresse
const MAX_CODES_PER_HOUR = 5;             // envois max par adresse et par heure
const MAX_ATTEMPTS = 5;                   // essais max par code

const SENT_MESSAGE = "Un code de confirmation vient de vous être envoyé par e-mail";
const REGISTERED_MESSAGE = "Votre inscription au webinaire est bien enregistrée";

// Adresse qui reçoit les nouvelles inscriptions (lue à l'exécution : dotenv est chargé après les imports)
const notifyAddress = () => process.env.WEBINAR_EMAIL || process.env.WAITLIST_EMAIL || "contact@legomnia.com";

// Le code n'est jamais stocké en clair : HMAC avec un secret serveur, lié à l'adresse
const hashCode = (email, code) => {
    const secret = process.env.WEBINAR_CODE_SECRET;
    if (!secret) throw new Error("WEBINAR_CODE_SECRET non défini");
    return crypto.createHmac("sha256", secret).update(`${email}:${code}`).digest("hex");
};

const sameHash = (a, b) => {
    const bufA = Buffer.from(a, "hex");
    const bufB = Buffer.from(b, "hex");
    return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
};

// code à 6 chiffres, tiré avec une source cryptographique
const newCode = () => String(crypto.randomInt(0, 1_000_000)).padStart(6, "0");

const escapeHtml = (value = "") => String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const serverError = (res, error) => {
    if (process.env.NODE_ENV === "development") {
        console.error("Erreur serveur :", error);
    }
    return res.status(500).json({
        success: false,
        message: "Erreur serveur"
    });
};

/********** ÉTAPE 1 : envoi du code **********/
const requestWebinarCode = async (req, res) => {
    try {
        const email = req.body.email.trim().toLowerCase();
        const now = Date.now();

        const pending = await WebinarVerification.findOne({ email });

        if (pending) {
            // délai entre deux envois
            if (now - pending.lastSentAt.getTime() < RESEND_COOLDOWN_MS) {
                return res.status(429).json({ errors: { email: "Patientez une minute avant de demander un nouveau code" } });
            }
            // quota horaire par adresse (évite d'être utilisé pour spammer une boîte)
            const inWindow = now - pending.windowStart.getTime() < HOUR_MS;
            if (inWindow && pending.sentInWindow >= MAX_CODES_PER_HOUR) {
                return res.status(429).json({ errors: { email: "Trop de codes demandés, réessayez plus tard" } });
            }
        }

        const windowStart = pending && now - pending.windowStart.getTime() < HOUR_MS
            ? pending.windowStart
            : new Date(now);
        const sentInWindow = pending && now - pending.windowStart.getTime() < HOUR_MS
            ? pending.sentInWindow + 1
            : 1;

        const code = newCode();

        await WebinarVerification.findOneAndUpdate(
            { email },
            {
                $set: {
                    codeHash: hashCode(email, code),
                    codeExpiresAt: new Date(now + CODE_VALIDITY_MS),
                    attempts: 0,
                    lastSentAt: new Date(now),
                    windowStart,
                    sentInWindow,
                    cleanupAt: new Date(now + HOUR_MS)
                }
            },
            { upsert: true }
        );

        await sendMail({
            to: email,
            subject: "Votre code de confirmation LegOmnia",
            html: `
                <p>Bonjour,</p>
                <p>Voici votre code de confirmation pour l'inscription au webinaire LegOmnia :</p>
                <p style="font-size:24px;font-weight:bold;letter-spacing:4px">${escapeHtml(code)}</p>
                <p>Ce code est valable 10 minutes. Si vous n'êtes pas à l'origine de cette demande, ignorez simplement cet e-mail.</p>
                <p>L'équipe LegOmnia</p>
            `,
        });

        return res.status(202).json({
            success: true,
            message: SENT_MESSAGE
        });
    } catch (error) {
        return serverError(res, error);
    }
};

/********** ÉTAPE 2 : vérification du code **********/
const verifyWebinarCode = async (req, res) => {
    try {
        const email = req.body.email.trim().toLowerCase();
        const code = req.body.code.trim();
        const now = Date.now();

        const pending = await WebinarVerification.findOne({ email });

        if (!pending || pending.codeExpiresAt.getTime() < now) {
            return res.status(400).json({ errors: { code: "Ce code a expiré, demandez-en un nouveau" } });
        }

        if (pending.attempts >= MAX_ATTEMPTS) {
            await pending.deleteOne();
            return res.status(429).json({ errors: { code: "Trop de tentatives, demandez un nouveau code" } });
        }

        if (!sameHash(hashCode(email, code), pending.codeHash)) {
            await WebinarVerification.updateOne({ _id: pending._id }, { $inc: { attempts: 1 } });
            return res.status(400).json({ errors: { code: "Code incorrect" } });
        }

        // code valide : le code est consommé
        await pending.deleteOne();

        // une seule inscription par adresse (index unique) : on ne crée que si elle n'existe pas
        const result = await WebinarRegistration.updateOne(
            { email },
            { $setOnInsert: { email, verifiedAt: new Date(now), source: "popup" } },
            { upsert: true }
        );

        if (result.upsertedCount === 1) {
            await sendMail({
                to: notifyAddress(),
                subject: `Inscription webinaire : ${email}`,
                html: `
                    <p><strong>Nouvelle inscription au webinaire (e-mail vérifié)</strong></p>
                    <hr/>
                    <p><strong>Email :</strong> ${escapeHtml(email)}</p>
                `,
            });

            await sendMail({
                to: email,
                replyTo: notifyAddress(),
                subject: "Votre inscription au webinaire LegOmnia",
                html: `
                    <p>Bonjour,</p>
                    <p>Votre inscription au webinaire LegOmnia est bien confirmée.</p>
                    <p>Nous vous enverrons les informations pratiques (date et lien d'accès) avant l'événement.</p>
                    <p>À bientôt,<br/>L'équipe LegOmnia</p>
                `,
            });
        }

        return res.status(201).json({
            success: true,
            message: REGISTERED_MESSAGE
        });
    } catch (error) {
        // double validation simultanée : l'inscription existe déjà
        if (error?.code === 11000) {
            return res.status(201).json({ success: true, message: REGISTERED_MESSAGE });
        }
        return serverError(res, error);
    }
};

export { requestWebinarCode, verifyWebinarCode };
