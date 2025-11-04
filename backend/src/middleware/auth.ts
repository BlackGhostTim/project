import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

const SECRET = process.env.JWT_SECRET || "super-secret-key";

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "No token" });
  const parts = auth.split(" ");
  if (parts.length !== 2 || parts[0] !== "Bearer") return res.status(401).json({ message: "Bad token" });
  const token = parts[1];
  try {
    const payload = jwt.verify(token, SECRET) as any;
    if (payload.role === "admin") {
      next();
    } else {
      res.status(403).json({ message: "Not admin" });
    }
  } catch (e) {
    res.status(401).json({ message: "Invalid token" });
  }
}
