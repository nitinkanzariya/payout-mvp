import React from "react";
import { PayoutStatus } from "@/app/types";

interface StatusBadgeProps {
  status: PayoutStatus | "Active" | "Inactive";
}

const statusMap: Record<string, string> = {
  Draft: "status-draft",
  Submitted: "status-submitted",
  Approved: "status-approved",
  Rejected: "status-rejected",
  Active: "status-approved",
  Inactive: "status-rejected",
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  return (
    <span className={`status-badge ${statusMap[status] || "status-draft"}`}>
      {status}
    </span>
  );
};

export default StatusBadge;
