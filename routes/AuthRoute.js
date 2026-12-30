import express from "express";

import { getUser, register, login, getProfile } from "../controller/AuthController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get('/users', getUser);
router.get('/profile', authMiddleware, getProfile);
router.post('/register',register);
router.post('/login',login);

export default router;