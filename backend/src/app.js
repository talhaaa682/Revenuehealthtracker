import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";

import dashboardRoutes from "./routes/dashboard.routes.js";
import revenueRoutes from "./routes/revenue.routes.js";
import hubspotRoutes from "./routes/hubspot.routes.js";

dotenv.config();

const app = express();

app.use(helmet());

app.use(cors());

app.use(express.json());

app.use(morgan("dev"));

app.get("/health", (req, res) => {
    res.json({
        success: true,
        message: "HOF API Running",
        timestamp: new Date()
    });
});

app.use("/api/dashboard", dashboardRoutes);
app.use("/api/revenue", revenueRoutes);
app.use("/api/hubspot", hubspotRoutes);

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

app.use((err, req, res, next) => {
    console.error(err);

    res.status(500).json({
        success: false,
        message: err.message
    });
});

export default app;
