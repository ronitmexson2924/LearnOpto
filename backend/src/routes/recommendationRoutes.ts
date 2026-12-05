import { Router } from "express";
import { getRecommendations } from "../controllers/recommendationController";
import { requireAuth } from "../middleware/authMiddleware";
import { recommendationRateLimiter } from "../middleware/rateLimiters";

const router = Router();

router.get("/", requireAuth, recommendationRateLimiter, getRecommendations);

export default router;
