import { Router } from "express";
import { getVendors, createVendor } from "../controllers/vendorController.js";
import { createVendorRules } from "../validators/vendorValidator.js";
import validate from "../middlewares/validate.js";
import auth from "../middlewares/auth.js";

const router = Router();

router.use(auth);

router.get("/", getVendors);
router.post("/", createVendorRules, validate, createVendor);

export default router;
