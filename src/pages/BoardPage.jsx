import React, { useState, useMemo } from "react";
import { useAuth } from "../context/AuthContext";
import { useTasks } from "../context/TaskContext";
import { useModal } from "../hooks/useModal";
import { useDebounce } from "../hooks/useDebounce";
import Column from "../components/Board/Column";
import TaskModal from "../components/Board/TaskModal";
import "./BoardPage.css";

export default function BoardPage() {
  const { user, logout }               = useAuth();
  const { columns, dispatch, getTasksByColumn, getStats } = useTasks();
  const editModal                       = useModal();
  const [addColumn, setAddColumn]       = useState(false);
  const [newColName, setNewColName]     = useState("");
  const [newColColor, setNewColColor]   = useState("#6366f1");
  const [searchRaw, setSearchRaw]       = useState("");
  const [filterPriority, setFilterPriority] = useState("all");
  const [defaultCol, setDefaultCol]     = useState("todo");

  const search = useDebounce(searchRaw, 250);
  const stats  = getStats();

  // Filter tasks per column based on search + priority
  const getFilteredTasks = (colId) => {
    return getTasksByColumn(colId).filter((t) => {
      const matchSearch =
        !search ||
        t.title.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));
      const matchPriority = filterPriority === "all" || t.priority === filterPriority;
      return matchSearch && matchPriority;
    });
  };

  const handleAddTask = (colId) => {
    setDefaultCol(colId);
    editModal.open(null);
  };

  const handleAddColumn = (e) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    dispatch({ type: "ADD_COLUMN", payload: { title: newColName.trim(), color: newColColor } });
    setNewColName(""); setAddColumn(false);
  };

  return (
    <div className="board-page">
      {/* ── Sidebar ─────────────────────────────────────────────────────── */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <span className="sidebar-logo-icon">⬡</span>
          <span className="sidebar-logo-text">TaskFlow</span>
        </div>

        <div className="sidebar-user">
          <div className="user-avatar">{user?.name?.[0]?.toUpperCase()}</div>
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-email">{user?.email}</span>
          </div>
        </div>

        {/* Stats */}
        <div className="sidebar-stats">
          <div className="stat-card">
            <span className="stat-num">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-card">
            <span className="stat-num" style={{ color: "#6366f1" }}>{stats.todo}</span>
            <span className="stat-label">To Do</span>
          </div>
          <div className="stat-card">
            <span className="stat-num" style={{ color: "#f59e0b" }}>{stats.inprogress}</span>
            <span className="stat-label">Active</span>
          </div>
          <div className="stat-card">
            <span className="stat-num" style={{ color: "#10b981" }}>{stats.done}</span>
            <span className="stat-label">Done</span>
          </div>
        </div>

        {/* Filters */}
        <div className="sidebar-section">
          <span className="sidebar-section-label">Priority Filter</span>
          {["all", "high", "medium", "low"].map((p) => (
            <button key={p}
              className={`filter-btn ${filterPriority === p ? "active" : ""}`}
              onClick={() => setFilterPriority(p)}>
              {p === "all" ? "All priorities" : p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>

        <button className="sidebar-logout" onClick={logout}>Sign Out</button>
      </aside>

      {/* ── Main ────────────────────────────────────────────────────────── */}
      <main className="board-main">
        <div className="board-topbar">
          <div>
            <h1 className="board-heading">My Board</h1>
            <p className="board-subheading">{columns.length} columns · {stats.total} tasks</p>
          </div>

          <div className="board-actions">
            <div className="search-box">
              <span className="search-icon">⌕</span>
              <input
                placeholder="Search tasks..."
                value={searchRaw}
                onChange={(e) => setSearchRaw(e.target.value)}
              />
              {searchRaw && (
                <button className="search-clear" onClick={() => setSearchRaw("")}>✕</button>
              )}
            </div>
            <button className="btn-primary" onClick={() => handleAddTask("todo")}>
              + New Task
            </button>
          </div>
        </div>

        {/* Search result count */}
        {search && (
          <div className="search-info">
            Showing results for <strong>"{search}"</strong>
          </div>
        )}

        {/* Columns */}
        <div className="board-columns">
          {columns.map((col) => (
            <Column
              key={col.id}
              column={col}
              tasks={getFilteredTasks(col.id)}
              onAddTask={handleAddTask}
              onEditTask={editModal.open}
            />
          ))}

          {/* Add Column */}
          {!addColumn ? (
            <button className="add-col-btn" onClick={() => setAddColumn(true)}>
              <span>+</span> Add Column
            </button>
          ) : (
            <form className="new-col-form" onSubmit={handleAddColumn}>
              <input
                autoFocus
                placeholder="Column name"
                value={newColName}
                onChange={(e) => setNewColName(e.target.value)}
              />
              <div className="new-col-row">
                <input type="color" value={newColColor}
                  onChange={(e) => setNewColColor(e.target.value)} />
                <button type="submit" className="btn-primary small">Add</button>
                <button type="button" className="btn-cancel small"
                  onClick={() => { setAddColumn(false); setNewColName(""); }}>
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </main>

      {/* Task Modal */}
      <TaskModal
        isOpen={editModal.isOpen}
        onClose={editModal.close}
        task={editModal.data}
        defaultColumn={defaultCol}
      />
    </div>
  );
}
