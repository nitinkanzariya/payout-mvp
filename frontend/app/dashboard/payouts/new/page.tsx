"use client";
import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";
import {
  PageHeader,
  Button,
  Input,
  Select,
  Textarea,
  Alert,
  Card,
} from "../../../components/ui";
import api from "../../../lib/api";
import { Vendor, PayoutFormData, ApiResponse } from "../../../types";

export default function CreatePayoutPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [form, setForm] = useState<PayoutFormData>({
    vendor_id: "",
    amount: "",
    mode: "UPI",
    note: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user?.role !== "OPS") {
      router.replace("/dashboard/payouts");
      return;
    }
    const fetchVendors = async () => {
      try {
        const res = await api.get<ApiResponse<Vendor[]>>("/vendors");
        setVendors(res.data.data);
      } catch {
        console.error("Failed to fetch vendors");
      }
    };
    fetchVendors();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/payouts", {
        vendor_id: form.vendor_id,
        amount: parseFloat(form.amount),
        mode: form.mode,
        note: form.note || undefined,
      });
      router.push("/dashboard/payouts");
    } catch (err: any) {
      const msg =
        err.response?.data?.errors?.[0]?.message ||
        err.response?.data?.message ||
        "Failed to create payout.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  if (user?.role !== "OPS") return null;

  const vendorOptions = vendors.map((v) => ({ value: v._id, label: v.name }));
  const modeOptions = [
    { value: "UPI", label: "UPI" },
    { value: "IMPS", label: "IMPS" },
    { value: "NEFT", label: "NEFT" },
  ];

  return (
    <div>
      <PageHeader title="Create Payout" />

      <Card style={{ maxWidth: "560px" }}>
        <Alert type="error" message={error} />

        <form onSubmit={handleSubmit}>
          <Select
            id="vendor_id"
            name="vendor_id"
            label="Vendor *"
            options={vendorOptions}
            placeholder="Select a vendor"
            value={form.vendor_id}
            onChange={handleChange}
            required
          />
          <Input
            id="amount"
            name="amount"
            label="Amount (₹) *"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="Enter amount"
            value={form.amount}
            onChange={handleChange}
            required
          />
          <Select
            id="mode"
            name="mode"
            label="Payment Mode *"
            options={modeOptions}
            value={form.mode}
            onChange={handleChange}
          />
          <Textarea
            id="note"
            name="note"
            label="Note (Optional)"
            rows={3}
            placeholder="Add a note..."
            value={form.note}
            onChange={handleChange}
          />

          <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
            <Button type="submit" variant="primary" loading={loading}>
              Create Payout
            </Button>
            <Button
              type="button"
              variant="ghost"
              onClick={() => router.push("/dashboard/payouts")}
            >
              Cancel
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
}
