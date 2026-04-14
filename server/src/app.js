import cors from "cors";
import express from "express";
import { dashboardRouter } from "./routes/dashboard.js";
import { healthRouter } from "./routes/health.js";
import { pitchesRouter } from "./routes/pitches.js";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: true,
    }),
  );
  app.use(express.json());

  app.get("/api", (_request, response) => {
    response.json({ name: "PitchOCI API" });
  });

  app.use("/api/health", healthRouter);
  app.use("/api/pitches", pitchesRouter);
  app.use("/api/dashboard", dashboardRouter);

  app.use((error, _request, response, _next) => {
    const status = error.status || 500;
    response.status(status).json({
      error:
        status === 500
          ? "The server could not process the request."
          : error.message,
    });
  });

  return app;
}
