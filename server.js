import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import pool from "./config/db.js";
import hotelRoutes from "./routes/hotelRoutes.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.get("/api/health", (_req, res) => res.json({ message: "Hotel API is running." }));
app.use("/api/hotels", hotelRoutes);

app.use((err, _req, res, _next) => {
  console.error(err);
  const message = err.message || "Internal server error.";
  const status = err instanceof Error && message.includes("Only JPG") ? 400 :
    err.code === "LIMIT_FILE_SIZE" ? 400 : 500;
  res.status(status).json({ message: status === 500 ? "Server error. Check backend terminal." : message });
});

try {
  await pool.query("SELECT 1");
  console.log("MySQL connected successfully.");
  app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
} catch (error) {
  console.error("Could not connect to MySQL. Check backend/.env and ensure MySQL Server is running.", error.message);
  process.exit(1);
}
