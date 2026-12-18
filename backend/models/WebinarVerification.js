import mongoose from 'mongoose';

// Code de confirmation en attente (double facteur par e-mail).
// Stocké haché (HMAC), jamais en clair. Supprimé automatiquement à l'échéance de « cleanupAt ».
const webinarVerificationSchema = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            lowercase: true
        },
        codeHash: {
            type: String,
            required: true
        },
        codeExpiresAt: {
            type: Date,
            required: true
        },
        attempts: {
            type: Number,
            default: 0
        },
        lastSentAt: {
            type: Date,
            required: true
        },
        windowStart: {
            type: Date,
            required: true
        },
        sentInWindow: {
            type: Number,
            default: 0
        },
        // TTL : la fiche disparaît 1 h après le dernier envoi (conserve le compteur anti-spam)
        cleanupAt: {
            type: Date,
            required: true,
            index: { expireAfterSeconds: 0 }
        }
    },
    {
        timestamps: true
    }
);

export default mongoose.model("WebinarVerification", webinarVerificationSchema, "webinar_verifications");
