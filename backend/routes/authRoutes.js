import { Router } from "express";
import { login } from "../controllers/authController.js";
import { loginRules } from "../validators/authValidator.js";
import validate from "../middlewares/validate.js";
import { authLimiter } from "../middlewares/rateLimiter.js";

const router = Router();

router.post("/login", authLimiter, loginRules, validate, login);

export default router;
