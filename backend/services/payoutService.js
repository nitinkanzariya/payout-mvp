import Payout from "../models/Payout.js";
import PayoutAudit from "../models/PayoutAudit.js";
import ApiError from "../utils/ApiError.js";
import {
  PAYOUT_STATUS,
  AUDIT_ACTIONS,
  STATUS_TRANSITIONS,
} from "../utils/constants.js";
import logger from "../utils/logger.js";

class PayoutService {
  async createPayout(data, userId) {
    const payout = await Payout.create({
      vendor_id: data.vendor_id,
      amount: data.amount,
      mode: data.mode,
      note: data.note || null,
      status: PAYOUT_STATUS.DRAFT,
      created_by: userId,
    });

    await this._logAudit(payout._id, AUDIT_ACTIONS.CREATED, userId, data.note);
    return this._populatePayout(payout._id);
  }

  async getPayouts(filters = {}) {
    const query = {};
    if (filters.status) query.status = filters.status;
    if (filters.vendor_id) query.vendor_id = filters.vendor_id;

    return Payout.find(query)
      .populate("vendor_id", "name")
      .populate("created_by", "name email")
      .sort({ createdAt: -1 });
  }

  async getPayoutById(payoutId) {
    const payout = await Payout.findById(payoutId)
      .populate("vendor_id")
      .populate("created_by", "name email role");

    if (!payout) throw ApiError.notFound("Payout not found.");

    const auditTrail = await PayoutAudit.find({ payout_id: payoutId })
      .populate("performed_by", "name email role")
      .sort({ createdAt: 1 });

    return { payout, auditTrail };
  }

  async transitionStatus(payoutId, targetStatus, userId, reason = null) {
    const payout = await Payout.findById(payoutId);
    if (!payout) throw ApiError.notFound("Payout not found.");

    const allowedTransitions = STATUS_TRANSITIONS[payout.status] || [];
    if (!allowedTransitions.includes(targetStatus)) {
      throw ApiError.badRequest(
        `Cannot transition from "${payout.status}" to "${targetStatus}". Allowed: ${allowedTransitions.join(", ") || "none"}.`,
      );
    }

    payout.status = targetStatus;
    if (targetStatus === PAYOUT_STATUS.REJECTED && reason) {
      payout.decision_reason = reason;
    }
    await payout.save();

    const auditAction = this._statusToAuditAction(targetStatus);
    await this._logAudit(payout._id, auditAction, userId, reason);
    logger.info(`Payout ${payoutId} transitioned to ${targetStatus}`, {
      userId,
    });

    return this._populatePayout(payout._id);
  }

  // ===== Private helpers =====

  async _logAudit(payoutId, action, userId, note = null) {
    await PayoutAudit.create({
      payout_id: payoutId,
      action,
      performed_by: userId,
      note,
    });
  }

  async _populatePayout(payoutId) {
    return Payout.findById(payoutId)
      .populate("vendor_id", "name")
      .populate("created_by", "name email");
  }

  _statusToAuditAction(status) {
    const map = {
      [PAYOUT_STATUS.SUBMITTED]: AUDIT_ACTIONS.SUBMITTED,
      [PAYOUT_STATUS.APPROVED]: AUDIT_ACTIONS.APPROVED,
      [PAYOUT_STATUS.REJECTED]: AUDIT_ACTIONS.REJECTED,
    };
    return map[status] || status;
  }
}

export default new PayoutService();
