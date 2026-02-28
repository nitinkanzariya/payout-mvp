import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import mongoose from "mongoose";
import config from "./config/index.js";
import connectDB from "./config/db.js";
import routes from "./routes/index.js";
import errorHandler from "./middlewares/errorHandler.js";
import { apiLimiter } from "./middlewares/rateLimiter.js";
import logger from "./utils/logger.js";

const app = express();

// ===== Security Middleware =====
app.use(helmet());
app.use(
  cors({
    origin: config.corsOrigins,
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// ===== Request Parsing =====
app.use(express.json({ limit: "10kb" }));
app.use(express.urlencoded({ extended: true, limit: "10kb" }));

// ===== Logging =====
if (config.nodeEnv === "development") {
  app.use(morgan("dev"));
} else {
  app.use(morgan("combined"));
}

// ===== Rate Limiting =====
app.use("/api", apiLimiter);

// ===== API Routes =====
app.use("/api", routes);

// ===== 404 Handler =====
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`,
  });
});

// ===== Global Error Handler (must be last) =====
app.use(errorHandler);

// ===== Start Server =====
const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(config.port, () => {
      logger.info(
        `🚀 Server running on port ${config.port} [${config.nodeEnv}]`,
      );
    });

    const gracefulShutdown = (signal) => {
      logger.info(`${signal} received. Shutting down gracefully...`);
      server.close(async () => {
        logger.info("HTTP server closed.");
        await mongoose.connection.close();
        logger.info("MongoDB connection closed.");
        process.exit(0);
      });
      setTimeout(() => {
        logger.error("Forced shutdown after timeout.");
        process.exit(1);
      }, 10000);
    };

    process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
    process.on("SIGINT", () => gracefulShutdown("SIGINT"));
    process.on("unhandledRejection", (err) => {
      logger.error("Unhandled Rejection:", {
        message: err.message,
        stack: err.stack,
      });
      gracefulShutdown("UNHANDLED_REJECTION");
    });
    process.on("uncaughtException", (err) => {
      logger.error("Uncaught Exception:", {
        message: err.message,
        stack: err.stack,
      });
      gracefulShutdown("UNCAUGHT_EXCEPTION");
    });
  } catch (error) {
    logger.error("Failed to start server:", { message: error.message });
    process.exit(1);
  }
};

startServer();
