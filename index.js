import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import cors from "cors"; // <-- import cors
import { mconn } from "./db.js";
import User from "./models/user_model.js";
import { router } from "./router/router.js";

dotenv.config();

const app = express(); 
const port = 9000;

app.use(
  cors({
    origin: "*", // allow all origins
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// Fallback CORS headers: some dev tunnels/proxies may strip CORS headers
// so we set them again here to ensure the browser receives them for all responses.
app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET,POST,PUT,DELETE,OPTIONS"
  );
  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );
  // respond to preflight fast
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});

app.use(bodyParser.json());
app.use("/", router)

// Try to connect to database but start the server regardless so dev requests
// (health checks, CORS, etc.) are served even if DB is down or misconfigured.
mconn()
  .then(() => {
    console.log("✅ Database connected");
  })
  .catch((err) => {
    console.error("❌ Failed to connect to database:", err);
  })
  .finally(() => {
    app.listen(port, () => {
      console.log(`✅ Server running on port ${port}`);
    });
  });
