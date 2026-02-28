import payoutService from "../services/payoutService.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { PAYOUT_STATUS } from "../utils/constants.js";

export const createPayout = asyncHandler(async (req, res) => {
  const payout = await payoutService.createPayout(req.body, req.user._id);
  ApiResponse.created(res, payout, "Payout created successfully");
});

export const getPayouts = asyncHandler(async (req, res) => {
  const { status, vendor_id } = req.query;
  const payouts = await payoutService.getPayouts({ status, vendor_id });
  ApiResponse.success(res, payouts);
});

export const getPayoutById = asyncHandler(async (req, res) => {
  const result = await payoutService.getPayoutById(req.params.id);
  ApiResponse.success(res, result);
});

export const submitPayout = asyncHandler(async (req, res) => {
  const payout = await payoutService.transitionStatus(
    req.params.id,
    PAYOUT_STATUS.SUBMITTED,
    req.user._id,
  );
  ApiResponse.success(res, payout, "Payout submitted successfully");
});

export const approvePayout = asyncHandler(async (req, res) => {
  const payout = await payoutService.transitionStatus(
    req.params.id,
    PAYOUT_STATUS.APPROVED,
    req.user._id,
  );
  ApiResponse.success(res, payout, "Payout approved successfully");
});

export const rejectPayout = asyncHandler(async (req, res) => {
  const payout = await payoutService.transitionStatus(
    req.params.id,
    PAYOUT_STATUS.REJECTED,
    req.user._id,
    req.body.decision_reason,
  );
  ApiResponse.success(res, payout, "Payout rejected");
});
