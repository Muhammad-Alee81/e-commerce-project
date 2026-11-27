import express from "express";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(helmet());          // security headers
app.use(cors());            // cross-origin requests allow
app.use(express.json());    // JSON body parse

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

export default app;