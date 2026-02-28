// ===== User & Auth =====
export interface User {
  id: string;
  name: string;
  email: string;
  role: "OPS" | "FINANCE";
}

export interface LoginResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
}

// ===== Vendor =====
export interface Vendor {
  _id: string;
  name: string;
  upi_id: string | null;
  bank_account: string | null;
  ifsc: string | null;
  is_active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface VendorFormData {
  name: string;
  upi_id: string;
  bank_account: string;
  ifsc: string;
}

// ===== Payout =====
export type PayoutStatus = "Draft" | "Submitted" | "Approved" | "Rejected";
export type PayoutMode = "UPI" | "IMPS" | "NEFT";

export interface Payout {
  _id: string;
  vendor_id: Vendor;
  amount: number;
  mode: PayoutMode;
  note: string | null;
  status: PayoutStatus;
  decision_reason: string | null;
  created_by: User;
  createdAt: string;
  updatedAt: string;
}

export interface PayoutFormData {
  vendor_id: string;
  amount: string;
  mode: PayoutMode;
  note: string;
}

// ===== Audit =====
export type AuditAction = "CREATED" | "SUBMITTED" | "APPROVED" | "REJECTED";

export interface AuditEntry {
  _id: string;
  payout_id: string;
  action: AuditAction;
  performed_by: {
    name: string;
    email: string;
    role: string;
  };
  note: string | null;
  createdAt: string;
}

// ===== API Response =====
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: { field: string; message: string }[];
}
