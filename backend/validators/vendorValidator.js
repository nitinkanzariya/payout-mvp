import { body } from "express-validator";

export const createVendorRules = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Vendor name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be 2-100 characters"),
  body("upi_id")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 50 })
    .withMessage("UPI ID must be under 50 characters"),
  body("bank_account")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 30 })
    .withMessage("Bank account must be under 30 characters"),
  body("ifsc")
    .optional({ values: "falsy" })
    .trim()
    .isLength({ max: 20 })
    .withMessage("IFSC must be under 20 characters"),
];
