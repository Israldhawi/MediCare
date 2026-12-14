
import { Router } from "express";

import {
  getClinics,
  createClinic,
  updateClinic,
  deleteClinic,
} from "../controllers/clinicController.js";

const router = Router();

router.get("/", getClinics);
router.post("/", createClinic);
router.put("/:id", updateClinic);
router.delete("/:id", deleteClinic);

export default router;
