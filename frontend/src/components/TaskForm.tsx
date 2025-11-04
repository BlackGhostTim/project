import React, { useState } from "react";
import { useAppDispatch } from "../hooks";
import { createTask, fetchTasks } from "../tasksSlice";

export default function TaskForm() {
  const dispatch = useAppDispatch();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [text, setText] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    try {
      await dispatch(createTask({ username, email, text }));
      setUsername(""); setEmail(""); setText("");
      dispatch(fetchTasks({}));
    } catch (err) {
      console.error(err);
    }
  }

  return (
    <form onSubmit={submit}>
      <h3>Создать задачу</h3>
      <div><input required placeholder="Имя" value={username} onChange={e => setUsername(e.target.value)} /></div>
      <div><input required placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} /></div>
      <div><textarea required placeholder="Текст задачи" value={text} onChange={e => setText(e.target.value)} /></div>
      <div style={{marginTop:8}}>
        <button type="submit">Добавить задачу</button>
      </div>
    </form>
  );
}
