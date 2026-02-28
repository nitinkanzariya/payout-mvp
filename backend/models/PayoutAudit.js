import mongoose from "mongoose";
import { AUDIT_ACTIONS } from "../utils/constants.js";

const payoutAuditSchema = new mongoose.Schema(
  {
    payout_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Payout",
      required: true,
      index: true,
    },
    action: {
      type: String,
      enum: {
        values: Object.values(AUDIT_ACTIONS),
        message: "{VALUE} is not a valid audit action",
      },
      required: true,
    },
    performed_by: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    note: { type: String, trim: true, default: null },
  },
  { timestamps: true },
);

payoutAuditSchema.index({ payout_id: 1, createdAt: 1 });

const PayoutAudit = mongoose.model("PayoutAudit", payoutAuditSchema);
export default PayoutAudit;
