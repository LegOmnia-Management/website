import mongoose from 'mongoose';

// Inscription à un webinaire : créée uniquement après validation du code reçu par e-mail
const webinarRegistrationSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true, // une seule inscription par adresse
            trim: true,
            lowercase: true,
            match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        },
        verifiedAt: {
            type: Date,
            required: true // adresse confirmée par code : c'est le « double facteur »
        },
        source: {
            type: String,
            default: "popup"
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model("WebinarRegistration", webinarRegistrationSchema, "webinar_registrations");
