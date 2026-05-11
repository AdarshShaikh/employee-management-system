import { Router } from 'express';
import { login, logout, profile, refresh, register } from '../controllers/auth.controller.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/errorHandler.js';
import { loginRules, registerRules } from '../validators/auth.validator.js';

const router = Router();

router.post('/register', validate(registerRules), register);
router.post('/login', validate(loginRules), login);
router.post('/refresh', refresh);
router.get('/profile', protect, profile);
router.post('/logout', protect, logout);

export default router;
