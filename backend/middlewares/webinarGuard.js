import { checkEmail } from "../utils/emailFilter.js";

// Limite d'envois de codes par adresse IP (mémoire, comme le formulaire de liste d'attente)
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_IP = 10;
const hits = new Map();

const tooMany = (key, max) => {
    const now = Date.now();
    const list = (hits.get(key) || []).filter((t) => now - t < WINDOW_MS);
    if (list.length >= max) {
        hits.set(key, list);
        return true;
    }
    list.push(now);
    hits.set(key, list);
    if (hits.size > 10000) hits.clear();
    return false;
};

// À placer après la validation et le honeypot, avant l'envoi du code :
// filtre les adresses jetables / suspectes et limite le nombre de demandes par IP.
const webinarGuard = async (req, res, next) => {
    const email = String(req.body?.email || "").trim().toLowerCase();

    const emailError = await checkEmail(email);
    if (emailError) return res.status(400).json({ errors: { email: emailError } });

    if (tooMany(`webinar-ip:${req.ip}`, MAX_PER_IP)) {
        return res.status(429).json({ errors: { email: "Trop de demandes, veuillez réessayer plus tard" } });
    }
    next();
};

export default webinarGuard;
