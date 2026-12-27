import express from "express";
import path from "node:path";
import { logger } from "./middleware/logger.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";
import matchRoutes from "./routes/matchRoutes.js";

const app = express();
const clientPath = path.join(import.meta.dirname, "../../client");

app.use(logger);
app.use(express.json());
app.use(express.static(clientPath));

app.use("/api/matches", matchRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
