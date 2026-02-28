"use client";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, Button, Input, Card } from "../../../components/ui";
import { toast } from "react-toastify";
import api from "../../../lib/api";
import { getErrorMessage } from "../../../lib/utils";
import { VendorFormData } from "../../../types";

export default function AddVendorPage() {
  const [form, setForm] = useState<VendorFormData>({
    name: "",
    upi_id: "",
    bank_account: "",
    ifsc: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post("/vendors", form);
      toast.success("Vendor created successfully");
      router.push("/dashboard/vendors");
    } catch (err: any) {
      toast.error(getErrorMessage(err, "Failed to create vendor."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <PageHeader title="Add Vendor" />

      <Card className="max-w-[560px]">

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

          <div className="flex gap-3 mt-2">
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
