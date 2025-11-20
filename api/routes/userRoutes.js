import express from "express";
import { fetchUser } from "../controllers/userController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get('/details', authMiddleware, fetchUser)


export default router;

