import { pool } from "../config/db";

export interface CreateUserInput {
  email: string;
  passwordHash: string;
  firstName?: string;
  lastName?: string;
}

export async function findUserByEmail(email: string) {
  const [rows] = await pool.query("SELECT * FROM users WHERE email = ? LIMIT 1", [email]);
  const arr = rows as any[];
  return arr[0] || null;
}

export async function createUser(data: CreateUserInput) {
  const { email, passwordHash, firstName, lastName } = data;
  const [res] = await pool.query(
    "INSERT INTO users (email, password_hash, first_name, last_name) VALUES (?, ?, ?, ?)",
    [email, passwordHash, firstName ?? null, lastName ?? null]
  );
  const result = res as any;
  return { id: Number(result.insertId), email, firstName, lastName };
}
