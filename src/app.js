// import packages
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

// create and config app
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    optionsSuccessStatus: true,
  })
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cookieParser());

// add routes
import snippetsRoutes from "./routes/snippets.js";

app.use("/api/v1/snippets", snippetsRoutes);

export { app };
