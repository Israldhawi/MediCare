
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import { connectDB } from "./config/db.js";

import doctorRoutes from "./routes/doctorRoutes.js";
import appointmentRoutes from "./routes/appointmentRoutes.js";
import clinicRoutes from "./routes/clinicRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",
  })
);

app.use(express.json());

app.get("/api/health", (req, res) =>
  res.json({
    status: "ok",
    service: "MediCare API",
  })
);

app.use("/api/doctors", doctorRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/clinics", clinicRoutes);
app.use("/api/auth", authRoutes);

const PORT = process.env.PORT || 5000;

await connectDB();

app.listen(PORT, () =>
  console.log(
    `MediCare API running on port ${PORT}`
  )
);
