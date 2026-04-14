import dotenv from "dotenv";
import { createApp } from "./app.js";
import { initializeOracle } from "./db/oracle.js";

dotenv.config();

const port = Number(process.env.PORT || 3001);
const app = createApp();

async function bootstrap() {
  try {
    await initializeOracle();
    app.listen(port, "0.0.0.0", () => {
      console.log(`PitchOCI API listening on ${port}`);
    });
  } catch (error) {
    console.error("Failed to start PitchOCI API", error);
    process.exit(1);
  }
}

bootstrap();
