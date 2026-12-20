import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import path from "path";
import fs from "fs";
import { fileURLToPath } from 'url';
import connectDB from "./utilis/connectDB.js";
import adminRoutes from "./routes/admin.routes.js";
import clientRoutes from "./routes/client.route.js";
import compression from "compression";

if (!process.env.VERCEL) {
  dotenv.config({ path: path.resolve(process.cwd(), '.env.production') });
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Trust Vercel / reverse-proxy headers so express-rate-limit identifies client IPs correctly
app.set("trust proxy", 1);

app.use(compression());

// CORS
app.use(cors({
  origin: true,
  credentials: true
}));

// Helmet
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginResourcePolicy: { policy: "cross-origin" },
  crossOriginEmbedderPolicy: false
}));

app.use(cookieParser()); // Required for reading httpOnly cookies in auth middleware
app.use(express.json());

// Ensure MongoDB connection is ready on each invocation (cached across warm serverless runs)
app.use("/api", async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection error:", error);
    res.status(500).json({ success: false, message: "Database connection failed" });
  }
});

// API Routes
app.use("/api/clients", clientRoutes);
app.use("/api/secure-panel", adminRoutes);

app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "API route not found" });
});

// Local server mode: serve built frontend and bind port (Vercel handles static assets & invocation)
if (!process.env.VERCEL) {
  const frontendPath = path.join(__dirname, "../frontend/dist");

  if (fs.existsSync(frontendPath)) {
    app.use(express.static(frontendPath));

    app.use((req, res) => {
      res.sendFile(path.join(frontendPath, "index.html"));
    });
  }

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    connectDB().catch((error) => {
      console.error("Initial MongoDB connection failed:", error);
    });
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;
