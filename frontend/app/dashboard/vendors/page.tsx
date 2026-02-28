"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import {
  PageHeader,
  Button,
  Spinner,
  StatusBadge,
} from "../../components/ui";
import { toast } from "react-toastify";
import api from "../../lib/api";
import { getErrorMessage } from "../../lib/utils";
import { Vendor, ApiResponse } from "../../types";

export default function VendorsPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await api.get<ApiResponse<Vendor[]>>("/vendors");
        setVendors(res.data.data);
      } catch (err: any) {
        toast.error(getErrorMessage(err, "Failed to load vendors."));
      } finally {
        setLoading(false);
      }
    };
    fetchVendors();
  }, []);

  return (
    <div>
      <PageHeader title="Vendors">
        <Link href="/dashboard/vendors/new">
          <Button variant="primary">+ Add Vendor</Button>
        </Link>
      </PageHeader>

      {loading ? (
        <Spinner />
      ) : vendors.length === 0 ? (
        <div className="empty-state card">
          <p>No vendors found</p>
          <Link href="/dashboard/vendors/new">
            <Button variant="primary">Add Your First Vendor</Button>
          </Link>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>UPI ID</th>
                <th>Bank Account</th>
                <th>IFSC</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map((vendor) => (
                <tr key={vendor._id}>
                  <td className="font-medium text-slate-100">
                    {vendor.name}
                  </td>
                  <td>{vendor.upi_id || "—"}</td>
                  <td>{vendor.bank_account || "—"}</td>
                  <td>{vendor.ifsc || "—"}</td>
                  <td>
                    <StatusBadge
                      status={vendor.is_active ? "Active" : "Inactive"}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
