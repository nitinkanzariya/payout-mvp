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
  Card,
} from "../../../components/ui";
import { toast } from "react-toastify";
import api from "../../../lib/api";
import { getErrorMessage } from "../../../lib/utils";
import { Vendor, PayoutFormData, ApiResponse } from "../../../types";

export default function CreatePayoutPage() {
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [form, setForm] = useState<PayoutFormData>({
    vendor_id: "",
    amount: "",
    mode: "UPI",
    note: "",
  });
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user?.role?.toUpperCase() !== "OPS") {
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
    setLoading(true);

    try {
      await api.post("/payouts", {
        vendor_id: form.vendor_id,
        amount: parseFloat(form.amount),
        mode: form.mode,
        note: form.note || undefined,
      });
      toast.success("Payout created successfully");
      router.push("/dashboard/payouts");
    } catch (err: any) {
      toast.error(getErrorMessage(err, "Failed to create payout."));
    } finally {
      setLoading(false);
    }
  };

  if (user?.role?.toUpperCase() !== "OPS") return null;

  const vendorOptions = vendors.map((v) => ({ value: v._id, label: v.name }));
  const modeOptions = [
    { value: "UPI", label: "UPI" },
    { value: "IMPS", label: "IMPS" },
    { value: "NEFT", label: "NEFT" },
  ];

  return (
    <div>
      <PageHeader title="Create Payout" />

      <Card className="max-w-[560px]">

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

          <div className="flex gap-3 mt-2">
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
