import { Router } from "express";
import { requireAuth } from "../middleware/auth.js";
import { createVehicle, getVehicleById, listVehiclesByUser } from "../services/vehicle.service.js";

const router = Router();

router.get("/", requireAuth, async (req, res) => {
  const user = (req as any).user as { id: number };
  const vehicles = await listVehiclesByUser(user.id);
  return res.json({ vehicles });
});

router.get("/:id", requireAuth, async (req, res) => {
  const user = (req as any).user as { id: number };
  const id = Number(req.params.id);
  const v = await getVehicleById(id, user.id);
  if (!v) return res.status(404).json({ error: "not found" });
  return res.json({ vehicle: v });
});

router.post("/", requireAuth, async (req, res) => {
  const user = (req as any).user as { id: number };
  const { make, model, year, plateNumber, vin, color } = req.body || {};
  if (!make || !model) return res.status(400).json({ error: "make and model are required" });
  const created = await createVehicle({ userId: user.id, make, model, year, plateNumber, vin, color });
  return res.status(201).json({ vehicle: created });
});

export default router;
