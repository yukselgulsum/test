import { pool } from "../config/db";

export interface CreateVehicleInput {
  userId: number;
  make: string;
  model: string;
  year?: number;
  plateNumber?: string;
  vin?: string;
  color?: string;
}

export async function createVehicle(data: CreateVehicleInput) {
  const { userId, make, model, year, plateNumber, vin, color } = data;
  const [res] = await pool.query(
    `INSERT INTO vehicles (user_id, make, model, year, plate_number, vin, color)
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [userId, make, model, year ?? null, plateNumber ?? null, vin ?? null, color ?? null]
  );
  const result = res as any;
  return { id: Number(result.insertId), userId, make, model, year, plateNumber, vin, color };
}

export async function listVehiclesByUser(userId: number) {
  const [rows] = await pool.query("SELECT * FROM vehicles WHERE user_id = ? ORDER BY created_at DESC", [userId]);
  return rows as any[];
}

export async function getVehicleById(id: number, userId: number) {
  const [rows] = await pool.query("SELECT * FROM vehicles WHERE id = ? AND user_id = ? LIMIT 1", [id, userId]);
  const arr = rows as any[];
  return arr[0] || null;
}
