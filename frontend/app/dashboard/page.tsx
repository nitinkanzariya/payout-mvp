"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { Card, Spinner, PageHeader, Button } from "../components/ui";
import api from "../lib/api";
import { Payout, ApiResponse } from "../types";

export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    total: 0,
    draft: 0,
    submitted: 0,
    approved: 0,
    rejected: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await api.get<ApiResponse<Payout[]>>("/payouts");
        const payouts = res.data.data;
        setStats({
          total: payouts.length,
          draft: payouts.filter((p) => p.status === "Draft").length,
          submitted: payouts.filter((p) => p.status === "Submitted").length,
          approved: payouts.filter((p) => p.status === "Approved").length,
          rejected: payouts.filter((p) => p.status === "Rejected").length,
        });
      } catch {
        console.error("Failed to fetch stats");
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const statCards = [
    { label: "Total Payouts", value: stats.total, color: "var(--accent)" },
    { label: "Draft", value: stats.draft, color: "var(--text-muted)" },
    { label: "Submitted", value: stats.submitted, color: "var(--info)" },
    { label: "Approved", value: stats.approved, color: "var(--success)" },
    { label: "Rejected", value: stats.rejected, color: "var(--danger)" },
  ];

  return (
    <div>
      <PageHeader title={`Welcome back, ${user?.name} 👋`} />

      {loading ? (
        <Spinner />
      ) : (
        <div className="stats-grid">
          {statCards.map((card) => (
            <div key={card.label} className="stat-card">
              <div className="stat-value" style={{ color: card.color }}>
                {card.value}
              </div>
              <div className="stat-label">{card.label}</div>
            </div>
          ))}
        </div>
      )}

      <Card style={{ marginTop: "1rem" }}>
        <h3 style={{ marginBottom: "0.75rem", fontSize: "1rem" }}>
          Quick Actions
        </h3>
        <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
          {user?.role?.toUpperCase() === "OPS" && (
            <>
              <Link href="/dashboard/payouts/new">
                <Button variant="primary">+ Create Payout</Button>
              </Link>
              <Link href="/dashboard/vendors/new">
                <Button variant="ghost">+ Add Vendor</Button>
              </Link>
            </>
          )}
          <Link href="/dashboard/payouts">
            <Button variant="ghost">View All Payouts</Button>
          </Link>
          <Link href="/dashboard/vendors">
            <Button variant="ghost">View Vendors</Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
