import { Router } from "express";
import { findUserByEmail, createUser } from "../services/user.service.js";
import { hashPassword, verifyPassword, issueJwt } from "../services/auth.service.js";

const router = Router();

router.post("/register", async (req, res) => {
  try {
    const { email, password, firstName, lastName } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "email and password are required" });

    const existing = await findUserByEmail(email);
    if (existing) return res.status(409).json({ error: "email already registered" });

    const passwordHash = await hashPassword(password);
    const user = await createUser({ email, passwordHash, firstName, lastName });

    const token = issueJwt({ id: user.id, email: user.email });
    res.cookie("auth", token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 7 * 24 * 3600 * 1000 });
    return res.status(201).json({ user: { id: user.id, email: user.email, firstName, lastName } });
  } catch (e: any) {
    return res.status(500).json({ error: e.message || "internal error" });
  }
});

router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "email and password are required" });

    const user = await findUserByEmail(email);
    if (!user) return res.status(401).json({ error: "invalid credentials" });

    const ok = await verifyPassword(password, user.password_hash);
    if (!ok) return res.status(401).json({ error: "invalid credentials" });

    const token = issueJwt({ id: user.id, email: user.email });
    res.cookie("auth", token, { httpOnly: true, sameSite: "lax", secure: process.env.NODE_ENV === "production", maxAge: 7 * 24 * 3600 * 1000 });
    return res.json({ user: { id: user.id, email: user.email, firstName: user.first_name, lastName: user.last_name } });
  } catch (e: any) {
    return res.status(500).json({ error: e.message || "internal error" });
  }
});

export default router;
