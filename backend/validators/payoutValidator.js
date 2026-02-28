import { body } from "express-validator";
import { PAYOUT_MODES } from "../utils/constants.js";

export const createPayoutRules = [
  body("vendor_id")
    .trim()
    .notEmpty()
    .withMessage("Vendor is required")
    .isMongoId()
    .withMessage("Invalid vendor ID"),
  body("amount")
    .notEmpty()
    .withMessage("Amount is required")
    .isFloat({ gt: 0 })
    .withMessage("Amount must be greater than 0")
    .toFloat(),
  body("mode")
    .trim()
    .notEmpty()
    .withMessage("Payment mode is required")
    .isIn(PAYOUT_MODES)
    .withMessage(`Mode must be one of: ${PAYOUT_MODES.join(", ")}`),
  body("note")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 500 })
    .withMessage("Note must be under 500 characters"),
];

export const rejectPayoutRules = [
  body("decision_reason")
    .trim()
    .notEmpty()
    .withMessage("Rejection reason is required")
    .isLength({ min: 3, max: 500 })
    .withMessage("Reason must be 3-500 characters"),
];
