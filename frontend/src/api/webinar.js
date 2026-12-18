const ENDPOINT = import.meta.env.VITE_API_URL || "";

// Traitement commun : lève l'objet d'erreur de l'API ({ errors: { champ: message } })
const postJson = async (path, body) => {
    try {
        const response = await fetch(`${ENDPOINT}${path}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(body)
        });

        if (!response.ok) {
            throw await response.json();
        }

        return await response.json();
    } catch (error) {

        if (import.meta.env.MODE === "development") {
            console.error("Erreur inscription webinaire : ", error);
        }
        throw error;
    }
};

// étape 1 : envoie un code de confirmation par e-mail (double facteur)
export const requestWebinarCode = ({ email, website = "" }) =>
    postJson("/api/webinar/code", { email, website });

// étape 2 : valide le code reçu et enregistre l'inscription
export const verifyWebinarCode = ({ email, code }) =>
    postJson("/api/webinar/verify", { email, code });
