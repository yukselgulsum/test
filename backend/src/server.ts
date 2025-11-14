import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { env } from "./config/env.js";
import { pingDB } from "./config/db.js";
import { ensureSchema } from "./config/schema.js";
import authRoutes from "./routes/auth.routes.js";
import vehicleRoutes from "./routes/vehicles.routes.js";

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/health", (req, res) => res.json({ ok: true }));
app.use("/auth", authRoutes);
app.use("/vehicles", vehicleRoutes);

async function start() {
  try {
    await pingDB();
    await ensureSchema();
    app.listen(env.port, () => console.log(`✅ Server running on port ${env.port}`));
  } catch (e) {
    console.error("❌ Failed to start server", e);
    process.exit(1);
  }
}

start();
