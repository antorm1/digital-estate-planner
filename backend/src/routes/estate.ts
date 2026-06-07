import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();
const router = Router();

const authenticate = async (req: any, res: any, next: any) => {
  const auth = req.headers.authorization;
  if (!auth?.startsWith("Bearer ")) return res.status(401).json({ error: "Unauthorized" });
  const token = auth.slice(7);
  try {
    const jwt = await import("jsonwebtoken");
    const payload = jwt.verify(token, process.env.JWT_SECRET || "change-me") as { userId: string };
    req.userId = payload.userId;
    next();
  } catch { res.status(401).json({ error: "Invalid token" }); }
};

const assetSchema = z.object({
  type: z.string().min(2),
  provider: z.string().optional(),
  accountRef: z.string().optional(),
  balanceOrValue: z.number().optional(),
  currency: z.string().default("USD"),
  notes: z.string().optional(),
});

router.use(authenticate);

router.get("/overview", async (req, res) => {
  const user = await prisma.user.findUnique({ where: { id: req.userId }, include: { assets: true, beneficiaries: true, transfers: true } });
  if (!user) return res.status(404).json({ error: "User not found" });
  res.json({ estateStatus: user.estateStatus, assetCount: user.assets.length, beneficiaryCount: user.beneficiaries.length, transferCount: user.transfers.length });
});

router.post("/assets", async (req, res) => {
  try {
    const data = assetSchema.parse(req.body);
    const asset = await prisma.asset.create({ data: { userId: req.userId, ...data } });
    res.status(201).json(asset);
  } catch (err) { if (err instanceof z.ZodError) return res.status(400).json({ error: err.errors }); res.status(500).json({ error: "Failed to add asset" }); }
});

router.get("/assets", async (req, res) => {
  const assets = await prisma.asset.findMany({ where: { userId: req.userId } });
  res.json(assets);
});

export default router;
