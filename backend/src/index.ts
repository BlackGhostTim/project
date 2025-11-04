import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import { AppDataSource } from "./data-source";
import tasksRouter from "./routes/tasks";
import authRouter from "./routes/auth";

const PORT = process.env.PORT || 4000;
const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use("/api/tasks", tasksRouter);
app.use("/api/auth", authRouter);

AppDataSource.initialize()
  .then(() => {
    console.log("DB initialized");
    app.listen(PORT, () => {
      console.log(`Server listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("DB error", err);
  });
