import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./hooks";
import { fetchTasks, setPage, setSort } from "./tasksSlice";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import AdminLogin from "./components/AdminLogin";

function App() {
  const dispatch = useAppDispatch();
  const { page, sortBy, order, totalPages } = useAppSelector(s => s.tasks);

  useEffect(() => {
    dispatch(fetchTasks({ page, sortBy, order }));
  }, [dispatch, page, sortBy, order]);

  return (
    <div className="container">
      <header>
        <h1>ToDo List</h1>
        <div className="controls">
          <AdminLogin />
        </div>
      </header>

      <div className="card">
        <TaskForm />
      </div>

      <TaskList />

      <div className="pagination">
        <button className="secondary" onClick={() => dispatch(setPage(Math.max(1, page - 1)))}>Prev</button>
        <div className="small">Page {page} / {totalPages || 1}</div>
        <button onClick={() => dispatch(setPage(Math.min((totalPages || 1), page + 1)))}>Next</button>
        <div style={{marginLeft: 'auto'}} className="controls">
          <label className="small" style={{marginRight:8}}>Sort:</label>
          <div className="btn-row">
            <button className="secondary" onClick={() => dispatch(setSort({ sortBy: "username", order: "asc" }))}>Username ↑</button>
            <button className="secondary" onClick={() => dispatch(setSort({ sortBy: "username", order: "desc" }))}>Username ↓</button>
            <button className="secondary" onClick={() => dispatch(setSort({ sortBy: "email", order: "asc" }))}>Email ↑</button>
            <button className="secondary" onClick={() => dispatch(setSort({ sortBy: "status", order: "asc" }))}>Status ↑</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
