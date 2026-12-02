import express from 'express';
import { register, login, logout, getMe, updateMe, getPublicClasses } from '../controllers/auth.controller.js';
import { validationRules } from '../middlewares/validate.middleware.js';
import { authUser } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.get('/classes', getPublicClasses);
router.post('/register', validationRules, register);
router.post('/login', login);
router.post('/loginuser', login); // backward compatibility
router.post('/logout', logout);
router.get('/me', authUser, getMe);
router.put('/me', authUser, updateMe);

export default router;
