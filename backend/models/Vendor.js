import mongoose from "mongoose";

const vendorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Vendor name is required"],
      trim: true,
      maxlength: [100, "Name cannot exceed 100 characters"],
    },
    upi_id: { type: String, trim: true, default: null },
    bank_account: { type: String, trim: true, default: null },
    ifsc: { type: String, trim: true, default: null },
    is_active: { type: Boolean, default: true },
  },
  { timestamps: true },
);

const Vendor = mongoose.model("Vendor", vendorSchema);
export default Vendor;
