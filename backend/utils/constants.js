/**
 * Application-wide constants.
 */
export const ROLES = {
  OPS: "OPS",
  FINANCE: "FINANCE",
};

export const PAYOUT_STATUS = {
  DRAFT: "Draft",
  SUBMITTED: "Submitted",
  APPROVED: "Approved",
  REJECTED: "Rejected",
};

export const PAYOUT_MODES = ["UPI", "IMPS", "NEFT"];

export const AUDIT_ACTIONS = {
  CREATED: "CREATED",
  SUBMITTED: "SUBMITTED",
  APPROVED: "APPROVED",
  REJECTED: "REJECTED",
};

// Status transition rules
export const STATUS_TRANSITIONS = {
  Draft: ["Submitted"],
  Submitted: ["Approved", "Rejected"],
  Approved: [],
  Rejected: [],
};
