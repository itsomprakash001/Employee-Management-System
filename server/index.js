

import "dotenv/config";
import express from "express";
import cors from "cors";
import dns from "dns";
import { clerkMiddleware } from "@clerk/express";

import authRouter from "./routes/auth.js";
import departmentRouter from "./routes/department.js";
import employeeRouter from "./routes/employee.js";
import salaryRouter from "./routes/salary.js";
import leaveRoutes from "./routes/leaveRoutes.js";
import dashboardRoutes from "./routes/dashboardRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

import connectToDatabase from "./db/db.js";

dns.setServers(["1.1.1.1", "8.8.8.8"]);

const app = express();

if (!process.env.GEMINI_API_KEY) {
  console.error("WARNING: GEMINI_API_KEY is missing!");
} else {
  console.log("Gemini API key loaded successfully.");
}

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

app.use("/uploads", express.static("public/uploads"));

app.use("/api/auth", authRouter);
app.use("/api/department", departmentRouter);
app.use("/api/employee", employeeRouter);
app.use("/api/salary", salaryRouter);
app.use("/api/leave", leaveRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.use("/api/ai", aiRoutes);

// Temporary AI route test
app.get("/api/ai/test", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI API route is working!",
  });
});

connectToDatabase();

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
