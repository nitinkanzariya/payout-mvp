import { Router } from "express";
import authRoutes from "./authRoutes.js";
import vendorRoutes from "./vendorRoutes.js";
import payoutRoutes from "./payoutRoutes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/vendors", vendorRoutes);
router.use("/payouts", payoutRoutes);

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "Payout MVP API is running",
    timestamp: new Date().toISOString(),
  });
});

export default router;
