import dotenv from "dotenv";
dotenv.config();

import bcrypt from "bcryptjs";
import User from "./models/User.js";
import connectDB from "./config/db.js";
import logger from "./utils/logger.js";

const seedUsers = async () => {
  try {
    await connectDB();

    const salt = await bcrypt.genSalt(12);

    const usersToSeed = [
      {
        name: "OPS User",
        email: "ops@demo.com",
        password: await bcrypt.hash("ops123", salt),
        role: "OPS",
      },
      {
        name: "Finance User",
        email: "finance@demo.com",
        password: await bcrypt.hash("fin123", salt),
        role: "FINANCE",
      },
    ];

    let created = 0;
    let skipped = 0;

    for (const userData of usersToSeed) {
      const existingUser = await User.findOne({ email: userData.email });

      if (existingUser) {
        logger.info(
          `⏭️  User already exists: ${userData.email} (${userData.role}) — skipped`,
        );
        skipped++;
      } else {
        await User.create(userData);
        logger.info(`✅ Created user: ${userData.email} (${userData.role})`);
        created++;
      }
    }

    logger.info(`\n📊 Seed summary: ${created} created, ${skipped} skipped`);
    logger.info("   Credentials:");
    logger.info("   - ops@demo.com / ops123 (OPS)");
    logger.info("   - finance@demo.com / fin123 (FINANCE)");

    process.exit(0);
  } catch (error) {
    logger.error("❌ Seed error:", { message: error.message });
    process.exit(1);
  }
};

seedUsers();
