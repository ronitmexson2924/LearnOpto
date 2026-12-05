import { Response } from "express";
import { AuthenticatedRequest } from "../middleware/authMiddleware";
import { getRecommendationsForUser } from "../services/recommendationService";

export const getRecommendations = async (req: AuthenticatedRequest, res: Response): Promise<void> => {
  try {
    if (!req.userId) {
      res.status(401).json({ error: "Unauthorized" });
      return;
    }
    const recommendations = await getRecommendationsForUser(req.userId);
    res.setHeader("Cache-Control", "private, max-age=60");
    res.status(200).json(recommendations);
  } catch (error) {
    console.error("Error building recommendations:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};
