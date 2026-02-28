"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, Button, Input, Alert, Card } from "../../../components/ui";
import api from "../../../lib/api";
import { VendorFormData } from "../../../types";

export default function AddVendorPage() {
  const [form, setForm] = useState<VendorFormData>({
    name: "",
    upi_id: "",
    bank_account: "",
    ifsc: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/vendors", form);
      router.push("/dashboard/vendors");
    } catch (err: any) {
      const msg =
        err.response?.data?.errors?.[0]?.message ||
        err.response?.data?.message ||
        "Failed to create vendor.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader title="Add Vendor" />

      <Card style={{ maxWidth: "560px" }}>
        <Alert type="error" message={error} />

        <form onSubmit={handleSubmit}>
          <Input
            id="name"
            name="name"
            label="Vendor Name *"
            placeholder="Enter vendor name"
            value={form.name}
            onChange={handleChange}
            required
          />
          <Input
            id="upi_id"
            name="upi_id"
            label="UPI ID"
            placeholder="e.g. vendor@upi"
            value={form.upi_id}
            onChange={handleChange}
          />
          <Input
            id="bank_account"
            name="bank_account"
            label="Bank Account Number"
            placeholder="Enter bank account number"
            value={form.bank_account}
            onChange={handleChange}
          />
          <Input
            id="ifsc"
            name="ifsc"
            label="IFSC Code"
            placeholder="e.g. SBIN0001234"
            value={form.ifsc}
            onChange={handleChange}
          />

          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
            <Button type="submit" variant="primary" loading={loading}>
              Create Vendor
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => router.push("/dashboard/vendors")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
