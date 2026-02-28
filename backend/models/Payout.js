import mongoose from "mongoose";
import { PAYOUT_STATUS, PAYOUT_MODES } from "../utils/constants.js";

const payoutSchema = new mongoose.Schema(
  {
    vendor_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Vendor",
      required: [true, "Vendor is required"],
      index: true,
    },
    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [0.01, "Amount must be greater than 0"],
    },
    mode: {
      type: String,
      enum: {
        values: PAYOUT_MODES,
        message: "{VALUE} is not a valid payment mode",
      },
      required: [true, "Payment mode is required"],
    },
    note: {
      type: String,
      trim: true,
      maxlength: [500, "Note cannot exceed 500 characters"],
      default: null,
    },
    status: {
      type: String,
      enum: {
        values: Object.values(PAYOUT_STATUS),
        message: "{VALUE} is not a valid status",
      },
      default: PAYOUT_STATUS.DRAFT,
      index: true,
    },
    decision_reason: {
      type: String,
      trim: true,
      maxlength: [500, "Reason cannot exceed 500 characters"],
      default: null,
    },
    created_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

payoutSchema.index({ status: 1, vendor_id: 1 });
payoutSchema.index({ created_by: 1 });

const Payout = mongoose.model("Payout", payoutSchema);
export default Payout;
