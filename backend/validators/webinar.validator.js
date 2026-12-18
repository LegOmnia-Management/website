import { body } from "express-validator";
import { returnErrors } from "./index.js";

// étape 1 : demande d'un code par e-mail
const validateWebinarEmail = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("L'email est obligatoire")
        .bail()
        .isEmail()
        .withMessage("L'email est invalide"),

    returnErrors
];

// étape 2 : vérification du code reçu
const validateWebinarCode = [
    body("email")
        .trim()
        .notEmpty()
        .withMessage("L'email est obligatoire")
        .bail()
        .isEmail()
        .withMessage("L'email est invalide"),

    body("code")
        .trim()
        .matches(/^\d{6}$/)
        .withMessage("Le code doit contenir 6 chiffres"),

    returnErrors
];

export { validateWebinarEmail, validateWebinarCode };
