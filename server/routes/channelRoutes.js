import express from "express";
import {
  getChannels,
  createChannel,
} from "../controllers/channelController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getChannels);
router.post("/", protect, createChannel);

export default router;