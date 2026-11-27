import express from "express";
import cors from "cors";
import helmet from "helmet";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";

const app = express();

app.use(helmet()); // security headers
app.use(cors()); // cross-origin requests allow
app.use(express.json()); // JSON body parse

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use(notFound);
app.use(errorHandler);

export default app;
