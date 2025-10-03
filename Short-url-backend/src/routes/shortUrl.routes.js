import express from "express";
import { createShortUrl, redirectUrl } from "../controllers/shortUrl.controllers.js";

const router = express.Router();
router.post("/shorten", createShortUrl);
router.get("/:code", redirectUrl);

export default router;

