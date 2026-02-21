import express from "express";

import { upload } from "../middleware/uploadMulter.middleware.js";
import {
  uploadSingleImage,
  deleteSingleImage,
} from "../controllers/upload.controller.js";

const router = express.Router();

router.post("/upload", upload.single("image"), uploadSingleImage);
router.delete("/delete", deleteSingleImage);

export default router;
