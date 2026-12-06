

import express from "express";

import {
  askAI,
  publicAskAI,
} from "../controllers/aiController.js";

import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/public-ask", publicAskAI);


router.post("/ask", authMiddleware, askAI);

export default router;

