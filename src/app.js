import express from "express";
import { checkPassword } from "./users.js";

export function createApp() {
  const app = express();
  app.use(express.json());

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.post("/login", (req, res) => {
    const { username, password } = req.body ?? {};
    if (typeof username !== "string" || typeof password !== "string") {
      return res.status(400).json({ error: "username and password are required" });
    }
    if (!checkPassword(username, password)) {
      return res.status(401).json({ error: "invalid credentials" });
    }
    return res.json({ ok: true, user: username });
  });

  return app;
}
