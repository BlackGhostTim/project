import React, { useState } from "react";
import { useAppDispatch, useAppSelector } from "../hooks";
import { login, logout } from "../authSlice";
import { fetchTasks } from "../tasksSlice";

export default function AdminLogin() {
  const dispatch = useAppDispatch();
  const auth = useAppSelector(s => s.auth);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("123");

  async function doLogin(e: React.FormEvent) {
    e.preventDefault();
    await dispatch(login({ username, password }));
    dispatch(fetchTasks({}));
  }

  return (
    <div>
      {!auth.isAdmin ? (
        <form className="login-inline" onSubmit={doLogin} style={{display:'flex',alignItems:'center',gap:8}}>
          <input value={username} onChange={e => setUsername(e.target.value)} />
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <button type="submit">Войти</button>
        </form>
      ) : (
        <div style={{display:'flex',alignItems:'center',gap:8}}>
          <span className="small">Вошли как admin</span>
          <button className="secondary" onClick={() => { dispatch(logout()); dispatch(fetchTasks({})); }}>Выйти</button>
        </div>
      )}
    </div>
  );
}
