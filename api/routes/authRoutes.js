import express from "express";
import { registerUser, loginUser, verifyEmail, resendVerification, logout } from "../controllers/authController.js";
const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-email", verifyEmail)
router.post("/resend-verification", resendVerification)
router.post("/login", loginUser);
router.get("/logout", logout)

export default router;
