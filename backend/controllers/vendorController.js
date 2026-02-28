import vendorService from "../services/vendorService.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";

export const getVendors = asyncHandler(async (req, res) => {
  const vendors = await vendorService.getAllVendors();
  ApiResponse.success(res, vendors);
});

export const createVendor = asyncHandler(async (req, res) => {
  const vendor = await vendorService.createVendor(req.body);
  ApiResponse.created(res, vendor, "Vendor created successfully");
});
