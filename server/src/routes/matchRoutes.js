import { Router } from "express";
import { validateId } from "../middleware/validateId.js";
import { validateMatch } from "../middleware/validateMatch.js";
import {
  getMatches,
  getMatchById,
  createMatch,
  updateMatch,
  deleteMatch
} from "../controllers/matchController.js";

const router = Router();

router.get("/", getMatches);
router.get("/:id", validateId, getMatchById);
router.post("/", validateMatch, createMatch);
router.put("/:id", validateId, validateMatch, updateMatch);
router.delete("/:id", validateId, deleteMatch);

export default router;
