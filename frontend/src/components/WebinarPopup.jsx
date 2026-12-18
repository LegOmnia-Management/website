import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

import { requestWebinarCode, verifyWebinarCode } from '../api/webinar';

import '../assets/styles/webinarPopup.css';

import useLang from '../i18n/useLang';
import { ROUTES } from '../i18n/routes';
import { translateApiErrors } from '../i18n/apiErrors';

// petit délai pour laisser la page s'afficher avant la pop-up
const OPEN_DELAY = 400;

// inscription à la démo (Demio), proposée une fois l'adresse confirmée
const DEMO_URL = 'https://my.demio.com/ref/MA04Nn3j5lVC2YMG';

// délai avant de pouvoir renvoyer un code (aligné sur le backend)
const RESEND_DELAY = 60;

// inscrit : la pop-up ne réapparaît plus (localStorage)
const REGISTERED_KEY = 'legomnia-webinar-registered';

// fermée : plus de pop-up jusqu'à la prochaine visite (sessionStorage)
const CLOSED_KEY = 'legomnia-webinar-closed';

// pages où la pop-up ne s'ouvre pas (formulaire complet et pages légales)
const EXCLUDED = ['waitlist', 'cgu', 'confidentialite', 'cookies', 'mentionsLegales']
    .flatMap((key) => Object.values(ROUTES[key]));

const read = (storage, key) => {
    try {
        return storage.getItem(key);
    } catch {
        return null;
    }
};

const write = (storage, key) => {
    try {
        storage.setItem(key, '1');
    } catch {
        // stockage indisponible (navigation privée...) : on ignore
    }
};

const shouldOpen = () => {
    // prerender (Puppeteer) : jamais de pop-up dans le HTML statique
    if (navigator.webdriver) return false;

    return !read(localStorage, REGISTERED_KEY) && !read(sessionStorage, CLOSED_KEY);
};

const WebinarPopup = () => {

    const { pathname } = useLocation();
    const { lang, lp, tr } = useLang();

    const dialogRef = useRef(null);
    const hasOpened = useRef(false);

    const [ isOpen, setIsOpen ] = useState(false);
    // étapes : 'email' → 'code' → 'done'
    const [ step, setStep ] = useState('email');
    const [ email, setEmail ] = useState('');
    const [ code, setCode ] = useState('');
    const [ cooldown, setCooldown ] = useState(0);
    const [ error, setError ] = useState("");
    const [ isSending, setIsSending ] = useState(false);

    const isExcluded = EXCLUDED.includes(pathname.replace(/\/+$/, '') || '/');

    // ouverture dès l'arrivée sur le site (une fois par visite)
    useEffect(() => {
        if (hasOpened.current || isExcluded || !shouldOpen()) return;

        const timer = setTimeout(() => {
            hasOpened.current = true;
            setIsOpen(true);
        }, OPEN_DELAY);
        return () => clearTimeout(timer);
    }, [isExcluded]);

    // synchronise l'état React avec le <dialog> natif
    // (focus piégé, Échap et arrière-plan inerte gérés par le navigateur)
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;
        if (isOpen && !dialog.open) {
            dialog.showModal();
            dialog.querySelector('input[type="email"]')?.focus();
        }
        if (!isOpen && dialog.open) dialog.close();
    }, [isOpen]);

    // décompte avant renvoi du code
    useEffect(() => {
        if (cooldown <= 0) return;
        const timer = setTimeout(() => setCooldown((s) => s - 1), 1000);
        return () => clearTimeout(timer);
    }, [cooldown]);

    // place le focus sur le champ de l'étape courante
    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog || !dialog.open) return;
        if (step === 'code') dialog.querySelector('#webinar-popup-code')?.focus();
        if (step === 'email') dialog.querySelector('#webinar-popup-email')?.focus();
    }, [step]);

    const handleClose = () => {
        write(sessionStorage, CLOSED_KEY);
        setIsOpen(false);
    };

    const getErrorMessage = (err) => {
        if (err?.errors) return Object.values(translateApiErrors(err.errors, lang))[0];
        return tr("Une erreur est survenue. Merci de réessayer.", "Something went wrong. Please try again.");
    };

    // envoi d'un code par e-mail (première demande ou renvoi)
    const sendCode = async (address, website = "") => {
        setIsSending(true);
        setError("");

        try {
            await requestWebinarCode({ email: address, website });
            setEmail(address);
            setCode("");
            setCooldown(RESEND_DELAY);
            setStep('code');
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsSending(false);
        }
    };

    const handleEmailSubmit = (e) => {
        e.preventDefault();

        const data = Object.fromEntries(new FormData(e.target).entries());
        sendCode(data.email.trim(), data.website);
    };

    const handleCodeSubmit = async (e) => {
        e.preventDefault();

        setIsSending(true);
        setError("");

        try {
            await verifyWebinarCode({ email, code });
            write(localStorage, REGISTERED_KEY);
            setStep('done');
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setIsSending(false);
        }
    };

    const changeEmail = () => {
        setStep('email');
        setCode("");
        setCooldown(0);
        setError("");
    };

    if (!isOpen) return null;

    const errorId = "webinar-popup-error";

    return (
        <dialog
            ref={dialogRef}
            className="webinar-popup"
            aria-labelledby="webinar-popup-title"
            onClose={handleClose}
        >
            <div className="webinar-popup__card">
                <button
                    type="button"
                    className="webinar-popup__close"
                    onClick={() => dialogRef.current.close()}
                    aria-label={tr("Fermer", "Close")}
                >
                    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                        <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    </svg>
                </button>

                <span className="webinar-popup__badge">{tr("Webinaire", "Webinar")}</span>

                {step === 'done' && (
                    <>
                        <h2 id="webinar-popup-title" className="webinar-popup__title">
                            {tr("Inscription confirmée !", "Registration confirmed!")}
                        </h2>
                        <p className="webinar-popup__text">
                            {tr(
                                "Votre adresse est confirmée. Inscrivez-vous à la démo LegOmnia pour réserver votre place.",
                                "Your email is confirmed. Register for the LegOmnia demo to book your seat."
                            )}
                        </p>
                        <a
                            href={DEMO_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="ui__btn webinar-popup__submit"
                        >
                            {tr("Accéder à l'inscription à la démo", "Go to the demo registration")}
                        </a>
                        <button type="button" className="webinar-popup__link" onClick={() => dialogRef.current.close()}>
                            {tr("Fermer", "Close")}
                        </button>
                    </>
                )}

                {step === 'email' && (
                    <>
                        <h2 id="webinar-popup-title" className="webinar-popup__title">
                            {tr("Inscrivez-vous au webinaire", "Register for the webinar")}
                        </h2>
                        <p className="webinar-popup__text">
                            {tr(
                                "Laissez votre e-mail : nous vous enverrons un code de confirmation pour valider votre inscription.",
                                "Leave your email: we'll send you a confirmation code to validate your registration."
                            )}
                        </p>

                        <form className="webinar-popup__form" onSubmit={handleEmailSubmit}>
                            <label htmlFor="webinar-popup-email" className="webinar-popup__label">
                                {tr("E-mail", "Email")}
                            </label>
                            <input
                                type="email"
                                id="webinar-popup-email"
                                name="email"
                                className="webinar-popup__input"
                                placeholder={tr("vous@exemple.com", "you@example.com")}
                                autoComplete="email"
                                aria-invalid={error ? "true" : undefined}
                                aria-describedby={error ? errorId : undefined}
                                required
                            />

                            {/* Honeypot anti-spam : champ invisible pour un humain, rempli par les bots */}
                            <div className="form__hp" aria-hidden="true">
                                <label htmlFor="webinar-popup-website">{tr("Ne pas remplir ce champ", "Do not fill in this field")}</label>
                                <input
                                    type="text"
                                    id="webinar-popup-website"
                                    name="website"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    defaultValue=""
                                />
                            </div>

                            {error && <p id={errorId} className="webinar-popup__error" role="alert">{error}</p>}

                            <button type="submit" className="ui__btn webinar-popup__submit" disabled={isSending}>
                                {isSending
                                    ? tr("Envoi du code...", "Sending code...")
                                    : tr("Recevoir mon code", "Get my code")}
                            </button>
                        </form>

                        <p className="webinar-popup__note">
                            {tr(
                                <>Nous utiliserons cet e-mail uniquement pour votre inscription au webinaire. Consultez notre <Link to={lp("/confidentialite")} target="_blank">Politique de confidentialité</Link> et notre <Link to={lp("/cookies")} target="_blank">Politique cookies</Link>.</>,
                                <>We'll only use this email for your webinar registration. Read our <Link to={lp("/confidentialite")} target="_blank">Privacy Policy</Link> and <Link to={lp("/cookies")} target="_blank">Cookie Policy</Link>.</>
                            )}
                        </p>
                    </>
                )}

                {step === 'code' && (
                    <>
                        <h2 id="webinar-popup-title" className="webinar-popup__title">
                            {tr("Confirmez votre adresse", "Confirm your email")}
                        </h2>
                        <p className="webinar-popup__text">
                            {tr(
                                `Saisissez le code à 6 chiffres envoyé à ${email}. Il est valable 10 minutes.`,
                                `Enter the 6-digit code sent to ${email}. It is valid for 10 minutes.`
                            )}
                        </p>

                        <form className="webinar-popup__form" onSubmit={handleCodeSubmit}>
                            <label htmlFor="webinar-popup-code" className="webinar-popup__label">
                                {tr("Code de confirmation", "Confirmation code")}
                            </label>
                            <input
                                type="text"
                                id="webinar-popup-code"
                                name="code"
                                className="webinar-popup__code"
                                inputMode="numeric"
                                autoComplete="one-time-code"
                                maxLength={6}
                                placeholder="000000"
                                value={code}
                                onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                aria-invalid={error ? "true" : undefined}
                                aria-describedby={error ? errorId : undefined}
                                required
                            />

                            {error && <p id={errorId} className="webinar-popup__error" role="alert">{error}</p>}

                            <button type="submit" className="ui__btn webinar-popup__submit" disabled={isSending || code.length !== 6}>
                                {isSending
                                    ? tr("Vérification...", "Checking...")
                                    : tr("Valider mon inscription", "Confirm my registration")}
                            </button>
                        </form>

                        <div className="webinar-popup__actions">
                            <button
                                type="button"
                                className="webinar-popup__link"
                                onClick={changeEmail}
                                disabled={isSending}
                            >
                                {tr("Modifier mon adresse", "Change my email")}
                            </button>
                            <button
                                type="button"
                                className="webinar-popup__link"
                                onClick={() => sendCode(email)}
                                disabled={isSending || cooldown > 0}
                            >
                                {cooldown > 0
                                    ? tr(`Renvoyer le code (${cooldown} s)`, `Resend code (${cooldown} s)`)
                                    : tr("Renvoyer le code", "Resend code")}
                            </button>
                        </div>
                    </>
                )}
            </div>
        </dialog>
    );
};

export default WebinarPopup;
