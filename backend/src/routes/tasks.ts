import { Router } from "express";
import { AppDataSource } from "../data-source";
import { Task } from "../entity/Task";
import { requireAdmin } from "../middleware/auth";

const router = Router();
const repo = () => AppDataSource.getRepository(Task);

// GET /tasks?page=1&sort_by=username|email|status&order=asc|desc
router.get("/", async (req, res) => {
  const page = Math.max(1, parseInt((req.query.page as string) || "1"));
  const perPage = 3;
  const sortBy = (req.query.sort_by as string) || "createdAt";
  const order = ((req.query.order as string) || "asc").toUpperCase() === "DESC" ? "DESC" : "ASC";

  const sortColumn = sortBy === "username" ? "username" : sortBy === "email" ? "email" : sortBy === "status" ? "done" : "createdAt";

  const [items, total] = await repo().findAndCount({
    skip: (page - 1) * perPage,
    take: perPage,
    order: { [sortColumn]: order as any }
  });

  res.json({
    page,
    perPage,
    total,
    totalPages: Math.ceil(total / perPage),
    items
  });
});

// POST /tasks
router.post("/", async (req, res) => {
  const { username, email, text } = req.body;
  if (!username || !email || !text) return res.status(400).json({ message: "Missing fields" });
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRe.test(email)) return res.status(400).json({ message: "Bad email" });

  const task = repo().create({ username, email, text });
  await repo().save(task);
  res.status(201).json(task);
});

// PUT /tasks/:id (admin only)
router.put("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const { text, done } = req.body;
  const task = await repo().findOneBy({ id });
  if (!task) return res.status(404).json({ message: "Not found" });

  if (typeof text === "string" && text !== task.text) {
    task.text = text;
    task.editedByAdmin = true;
  }
  if (typeof done === "boolean") {
    task.done = done;
  }
  await repo().save(task);
  res.json(task);
});

export default router;
