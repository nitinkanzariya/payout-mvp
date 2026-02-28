import { Router } from "express";
import {
  createPayout,
  getPayouts,
  getPayoutById,
  submitPayout,
  approvePayout,
  rejectPayout,
} from "../controllers/payoutController.js";
import {
  createPayoutRules,
  rejectPayoutRules,
} from "../validators/payoutValidator.js";
import validate from "../middlewares/validate.js";
import auth from "../middlewares/auth.js";
import authorize from "../middlewares/role.js";
import { ROLES } from "../utils/constants.js";

const router = Router();

router.use(auth);

router.post(
  "/",
  authorize(ROLES.OPS),
  createPayoutRules,
  validate,
  createPayout,
);
router.get("/", getPayouts);
router.get("/:id", getPayoutById);
router.post("/:id/submit", authorize(ROLES.OPS), submitPayout);
router.post("/:id/approve", authorize(ROLES.FINANCE), approvePayout);
router.post(
  "/:id/reject",
  authorize(ROLES.FINANCE),
  rejectPayoutRules,
  validate,
  rejectPayout,
);

export default router;
