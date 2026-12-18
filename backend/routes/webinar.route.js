import express from 'express';
import { honeypot } from '../controllers/waitlist.controller.js';
import { requestWebinarCode, verifyWebinarCode } from '../controllers/webinar.controller.js';
import webinarGuard from '../middlewares/webinarGuard.js';
import { validateWebinarEmail, validateWebinarCode } from '../validators/webinar.validator.js';

const router = express.Router();

// 1. e-mail → envoi d'un code à 6 chiffres
router.post('/code', honeypot, validateWebinarEmail, webinarGuard, requestWebinarCode);
// 2. e-mail + code → inscription confirmée
router.post('/verify', validateWebinarCode, verifyWebinarCode);

export default router;
