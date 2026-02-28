"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../context/AuthContext";
import {
  PageHeader,
  Button,
  Spinner,
  Alert,
  StatusBadge,
  Select,
} from "../../components/ui";
import api from "../../lib/api";
import { formatAmount, formatDate } from "../../lib/utils";
import { Payout, Vendor, ApiResponse } from "../../types";

export default function PayoutsPage() {
  const [payouts, setPayouts] = useState<Payout[]>([]);
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterVendor, setFilterVendor] = useState("");
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await api.get<ApiResponse<Vendor[]>>("/vendors");
        setVendors(res.data.data);
      } catch {
        console.error("Failed to fetch vendors");
      }
    };
    fetchVendors();
  }, []);

  const fetchPayouts = useCallback(async () => {
    setLoading(true);
    try {
      const params: Record<string, string> = {};
      if (filterStatus) params.status = filterStatus;
      if (filterVendor) params.vendor_id = filterVendor;
      const res = await api.get<ApiResponse<Payout[]>>("/payouts", { params });
      setPayouts(res.data.data);
    } catch {
      setError("Failed to load payouts.");
    } finally {
      setLoading(false);
    }
  }, [filterStatus, filterVendor]);

  useEffect(() => {
    fetchPayouts();
  }, [fetchPayouts]);

  const statusOptions = [
    { value: "Draft", label: "Draft" },
    { value: "Submitted", label: "Submitted" },
    { value: "Approved", label: "Approved" },
    { value: "Rejected", label: "Rejected" },
  ];

  const vendorOptions = vendors.map((v) => ({ value: v._id, label: v.name }));

  return (
    <div>
      <PageHeader title="Payouts">
        {user?.role === "OPS" && (
          <Link href="/dashboard/payouts/new">
            <Button variant="primary">+ Create Payout</Button>
          </Link>
        )}
      </PageHeader>

      <Alert type="error" message={error} />

      <div className="filters-bar">
        <Select
          options={statusOptions}
          placeholder="All Statuses"
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
        />
        <Select
          options={vendorOptions}
          placeholder="All Vendors"
          value={filterVendor}
          onChange={(e) => setFilterVendor(e.target.value)}
        />
      </div>

      {loading ? (
        <Spinner />
      ) : payouts.length === 0 ? (
        <div className="empty-state card">
          <p>No payouts found</p>
          {user?.role === "OPS" && (
            <Link href="/dashboard/payouts/new">
              <Button variant="primary">Create Your First Payout</Button>
            </Link>
          )}
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Vendor</th>
                <th>Amount</th>
                <th>Mode</th>
                <th>Status</th>
                <th>Created By</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {payouts.map((payout) => (
                <tr
                  key={payout._id}
                  className="clickable-row"
                  onClick={() =>
                    router.push(`/dashboard/payouts/${payout._id}`)
                  }
                >
                  <td style={{ color: "var(--text-primary)", fontWeight: 500 }}>
                    {payout.vendor_id?.name || "Unknown"}
                  </td>
                  <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>
                    {formatAmount(payout.amount)}
                  </td>
                  <td>{payout.mode}</td>
                  <td>
                    <StatusBadge status={payout.status} />
                  </td>
                  <td>{payout.created_by?.name || "—"}</td>
                  <td>{formatDate(payout.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
