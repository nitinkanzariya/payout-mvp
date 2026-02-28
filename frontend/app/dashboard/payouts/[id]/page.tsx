"use client";
import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";
import {
  Button,
  Card,
  Spinner,
  Alert,
  StatusBadge,
  PageHeader,
  Modal,
  Textarea,
} from "../../../components/ui";
import api from "../../../lib/api";
import { formatAmount, formatDateTime } from "../../../lib/utils";
import { Payout, AuditEntry, ApiResponse } from "../../../types";

interface PayoutDetailResponse {
  payout: Payout;
  auditTrail: AuditEntry[];
}

const auditIcons: Record<string, string> = {
  CREATED: "🆕",
  SUBMITTED: "📤",
  APPROVED: "✅",
  REJECTED: "❌",
};

export default function PayoutDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const resolvedParams = use(params);
  const { id } = resolvedParams;
  const [payout, setPayout] = useState<Payout | null>(null);
  const [auditTrail, setAuditTrail] = useState<AuditEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);
  const [error, setError] = useState("");
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    fetchPayout();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchPayout = async () => {
    try {
      const res = await api.get<ApiResponse<PayoutDetailResponse>>(
        `/payouts/${id}`,
      );
      setPayout(res.data.data.payout);
      setAuditTrail(res.data.data.auditTrail);
    } catch {
      setError("Failed to load payout details.");
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (action: "submit" | "approve" | "reject") => {
    setActionLoading(true);
    setError("");

    try {
      if (action === "reject") {
        if (!rejectReason.trim()) {
          setError("Rejection reason is required.");
          setActionLoading(false);
          return;
        }
        await api.post(`/payouts/${id}/reject`, {
          decision_reason: rejectReason,
        });
        setShowRejectModal(false);
        setRejectReason("");
      } else {
        await api.post(`/payouts/${id}/${action}`);
      }
      await fetchPayout();
    } catch (err: any) {
      setError(err.response?.data?.message || `Failed to ${action} payout.`);
    } finally {
      setActionLoading(false);
    }
  };

  if (loading) return <Spinner />;

  if (!payout) {
    return (
      <Card>
        <Alert type="error" message="Payout not found." />
        <Button
          variant="ghost"
          onClick={() => router.push("/dashboard/payouts")}
        >
          ← Back to Payouts
        </Button>
      </Card>
    );
  }

  const canSubmit = user?.role === "OPS" && payout.status === "Draft";
  const canApprove = user?.role === "FINANCE" && payout.status === "Submitted";
  const canReject = user?.role === "FINANCE" && payout.status === "Submitted";

  return (
    <div>
      <PageHeader title="Payout Detail">
        <Button
          variant="ghost"
          onClick={() => router.push("/dashboard/payouts")}
        >
          ← Back to Payouts
        </Button>
      </PageHeader>

      <Alert type="error" message={error} />

      {/* Payout Info Card */}
      <Card style={{ marginBottom: "1.5rem" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            marginBottom: "1.25rem",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <div>
            <h2 style={{ fontSize: "1.3rem", fontWeight: 700 }}>
              {formatAmount(payout.amount)}
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.85rem",
                marginTop: "0.2rem",
              }}
            >
              to {payout.vendor_id?.name || "Unknown Vendor"}
            </p>
          </div>
          <StatusBadge status={payout.status} />
        </div>

        <div className="detail-grid">
          <DetailItem label="Vendor" value={payout.vendor_id?.name || "—"} />
          <DetailItem label="Payment Mode" value={payout.mode} />
          <DetailItem label="UPI ID" value={payout.vendor_id?.upi_id || "—"} />
          <DetailItem
            label="Bank Account"
            value={payout.vendor_id?.bank_account || "—"}
          />
          <DetailItem label="IFSC" value={payout.vendor_id?.ifsc || "—"} />
          <DetailItem
            label="Created By"
            value={`${payout.created_by?.name || "—"} (${payout.created_by?.role})`}
          />
          <DetailItem
            label="Created At"
            value={formatDateTime(payout.createdAt)}
          />
          <DetailItem
            label="Last Updated"
            value={formatDateTime(payout.updatedAt)}
          />
          {payout.note && (
            <DetailItem label="Note" value={payout.note} fullWidth />
          )}
          {payout.decision_reason && (
            <DetailItem
              label="Rejection Reason"
              value={payout.decision_reason}
              fullWidth
              danger
            />
          )}
        </div>

        {/* Action Buttons */}
        {(canSubmit || canApprove || canReject) && (
          <div className="action-buttons">
            {canSubmit && (
              <Button
                variant="warning"
                onClick={() => handleAction("submit")}
                loading={actionLoading}
              >
                📤 Submit for Approval
              </Button>
            )}
            {canApprove && (
              <Button
                variant="success"
                onClick={() => handleAction("approve")}
                loading={actionLoading}
              >
                ✅ Approve
              </Button>
            )}
            {canReject && (
              <Button
                variant="danger"
                onClick={() => setShowRejectModal(true)}
                disabled={actionLoading}
              >
                ❌ Reject
              </Button>
            )}
          </div>
        )}
      </Card>

      {/* Audit Trail Card */}
      <Card>
        <h3
          style={{ fontSize: "1rem", fontWeight: 600, marginBottom: "1.25rem" }}
        >
          📋 Audit Trail
        </h3>
        {auditTrail.length === 0 ? (
          <p style={{ color: "var(--text-muted)" }}>
            No audit history available.
          </p>
        ) : (
          <div className="audit-timeline">
            {auditTrail.map((item, idx) => (
              <div key={idx} className="audit-item">
                <div className="audit-action">
                  {auditIcons[item.action] || ""} {item.action}
                </div>
                <div className="audit-meta">
                  by <strong>{item.performed_by?.name || "Unknown"}</strong> (
                  {item.performed_by?.role}){" • "}
                  {formatDateTime(item.createdAt)}
                </div>
                {item.note && (
                  <div
                    className="audit-meta"
                    style={{ marginTop: "0.3rem", fontStyle: "italic" }}
                  >
                    &ldquo;{item.note}&rdquo;
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Reject Modal */}
      <Modal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        title="Reject Payout"
      >
        <p
          style={{
            color: "var(--text-muted)",
            fontSize: "0.88rem",
            marginBottom: "1rem",
          }}
        >
          Please provide a reason for rejecting this payout of{" "}
          {formatAmount(payout.amount)}.
        </p>
        <Textarea
          id="reject-reason"
          label="Rejection Reason *"
          rows={3}
          placeholder="Enter rejection reason..."
          value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)}
          required
        />
        <div style={{ display: "flex", gap: "0.75rem" }}>
          <Button
            variant="danger"
            onClick={() => handleAction("reject")}
            loading={actionLoading}
          >
            Confirm Reject
          </Button>
          <Button variant="ghost" onClick={() => setShowRejectModal(false)}>
            Cancel
          </Button>
        </div>
      </Modal>
    </div>
  );
}

// ===== Reusable Detail Item Sub-Component =====
interface DetailItemProps {
  label: string;
  value: string;
  fullWidth?: boolean;
  danger?: boolean;
}

function DetailItem({ label, value, fullWidth, danger }: DetailItemProps) {
  return (
    <div
      className="detail-item"
      style={fullWidth ? { gridColumn: "span 2" } : undefined}
    >
      <div className="detail-label">{label}</div>
      <div
        className="detail-value"
        style={danger ? { color: "var(--danger)" } : undefined}
      >
        {value}
      </div>
    </div>
  );
}
