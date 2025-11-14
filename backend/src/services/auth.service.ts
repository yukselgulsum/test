import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { env } from "../config/env";

export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 10;
  return bcrypt.hash(password, saltRounds);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

export function issueJwt(payload: { id: number; email: string }): string {
  return jwt.sign(payload, env.jwtSecret, { algorithm: "HS256", expiresIn: "7d" });
}
