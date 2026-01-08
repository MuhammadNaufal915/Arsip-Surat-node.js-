import express from "express";
import { Login, Logout, Me, UpdateProfile } from "../controllers/AuthController.js";

const router = express.Router();

router.post('/login', Login);
router.delete('/logout', Logout);
router.get('/me', Me);
router.patch('/me', UpdateProfile);

export default router;
