import React, { useState } from "react";
import { Task } from "../types";
import { useAppSelector, useAppDispatch } from "../hooks";
import { editTask, fetchTasks } from "../tasksSlice";

export default function TaskItem({ task }: { task: Task }) {
  const isAdmin = useAppSelector(s => s.auth.isAdmin);
  const dispatch = useAppDispatch();
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(task.text);
  const [done, setDone] = useState(task.done);

  async function save() {
    await dispatch(editTask({ id: task.id, text, done }));
    setEditing(false);
    dispatch(fetchTasks({}));
  }

  return (
    <div className="card" style={{display:'flex',flexDirection:'column'}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          <strong>{task.username}</strong>
          <div className="task-meta">{task.email} • {new Date(task.createdAt).toLocaleString()}</div>
        </div>
        <div className="task-done">{task.done ? "✔ Выполнено" : "✖ Не выполнено"}</div>
      </div>

      <div style={{marginTop:10}}>
        {editing ? <textarea value={text} onChange={e => setText(e.target.value)} /> : <div>{task.text}</div>}
      </div>

      <div style={{marginTop:10,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <div>
          {task.editedByAdmin && <div className="small">Отредактировано администратором</div>}
        </div>
        {isAdmin && (
          <div className="btn-row">
            <label className="small"><input type="checkbox" checked={done} onChange={e => setDone(e.target.checked)} /> Выполнено</label>
            {!editing ? <button className="secondary" onClick={() => setEditing(true)}>Редактировать</button>
                      : <><button onClick={save}>Сохранить</button><button className="secondary" onClick={() => setEditing(false)}>Отмена</button></>}
          </div>
        )}
      </div>
    </div>
  );
}
