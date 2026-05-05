import express, { json } from "express";
import dotenv from "dotenv";
import cors from "cors";

import tvarouter from "../routes/tva.route";

dotenv.config();

const app = express();

app.use(json());
app.use(
  cors({
    origin: "*",
  }),
);

app.use("/api/v1", tvarouter);

export function run() {
  const PORT = process.env.PORT ?? 3001;
  app.listen(PORT);
  console.log("Server running on port : ", PORT);
}
