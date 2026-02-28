import Vendor from "../models/Vendor.js";

class VendorService {
  async getAllVendors() {
    return Vendor.find().sort({ createdAt: -1 });
  }

  async createVendor(data) {
    return Vendor.create({
      name: data.name,
      upi_id: data.upi_id || null,
      bank_account: data.bank_account || null,
      ifsc: data.ifsc || null,
    });
  }
}

export default new VendorService();
