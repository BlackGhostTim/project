import { Router } from "express";
import jwt from "jsonwebtoken";

const router = Router();
const SECRET = process.env.JWT_SECRET || "super-secret-key";

router.post("/login", (req, res) => {
  const { username, password } = req.body;
  if (username === "admin" && password === "123") {
    const token = jwt.sign({ role: "admin", user: "admin" }, SECRET, { expiresIn: "8h" });
    return res.json({ token });
  }
  return res.status(401).json({ message: "Invalid credentials" });
});

export default router;
