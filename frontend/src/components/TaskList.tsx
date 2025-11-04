import React from "react";
import { useAppSelector } from "../hooks";
import TaskItem from "./TaskItem";

export default function TaskList() {
  const { items, loading } = useAppSelector(s => s.tasks);
  if (loading) return <div className="card">Загрузка...</div>;
  return (
    <div>
      {items.map(t => <TaskItem key={t.id} task={t} />)}
      {items.length === 0 && <div className="card">Нет задач</div>}
    </div>
  );
}
