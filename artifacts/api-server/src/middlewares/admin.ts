import type { Request, Response, NextFunction } from "express";

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const token = req.header("x-admin-token");
  const expected = process.env["ADMIN_TOKEN"];
  if (!expected) {
    return res.status(500).json({ error: "Admin token not configured" });
  }
  if (!token || token !== expected) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  return next();
}
