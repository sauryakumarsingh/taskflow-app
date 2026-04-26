import React, { useState, useEffect } from "react";
import { useTasks } from "../../context/TaskContext";
import "./TaskModal.css";

const PRIORITIES = ["low", "medium", "high"];
const TAG_OPTIONS = ["frontend", "backend", "go", "react", "db", "auth", "devops", "testing", "setup", "bug", "feature"];

export default function TaskModal({ isOpen, onClose, task, defaultColumn }) {
  const { dispatch, columns } = useTasks();

  const [form, setForm] = useState({
    title: "", description: "", priority: "medium",
    column: defaultColumn || "todo", tags: [],
  });
  const [error, setError] = useState("");

  // Populate form when editing existing task
  useEffect(() => {
    if (task) {
      setForm({ title: task.title, description: task.description,
                priority: task.priority, column: task.column, tags: task.tags });
    } else {
      setForm({ title: "", description: "", priority: "medium",
                column: defaultColumn || "todo", tags: [] });
    }
    setError("");
  }, [task, defaultColumn, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const toggleTag = (tag) =>
    setForm((p) => ({
      ...p,
      tags: p.tags.includes(tag) ? p.tags.filter((t) => t !== tag) : [...p.tags, tag],
    }));

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) { setError("Title is required"); return; }
    if (task) {
      dispatch({ type: "UPDATE_TASK", payload: { id: task.id, updates: form } });
    } else {
      dispatch({ type: "ADD_TASK", payload: form });
    }
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{task ? "Edit Task" : "New Task"}</h2>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <form onSubmit={handleSubmit} className="modal-form">
          <div className="mf-group">
            <label>Title *</label>
            <input name="title" value={form.title} onChange={handleChange}
                   placeholder="What needs to be done?" autoFocus />
            {error && <span className="mf-error">{error}</span>}
          </div>

          <div className="mf-group">
            <label>Description</label>
            <textarea name="description" value={form.description} onChange={handleChange}
                      placeholder="Add details..." rows={3} />
          </div>

          <div className="mf-row">
            <div className="mf-group">
              <label>Priority</label>
              <select name="priority" value={form.priority} onChange={handleChange}>
                {PRIORITIES.map((p) => (
                  <option key={p} value={p}>{p.charAt(0).toUpperCase() + p.slice(1)}</option>
                ))}
              </select>
            </div>

            <div className="mf-group">
              <label>Column</label>
              <select name="column" value={form.column} onChange={handleChange}>
                {columns.map((c) => (
                  <option key={c.id} value={c.id}>{c.title}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="mf-group">
            <label>Tags</label>
            <div className="tag-picker">
              {TAG_OPTIONS.map((tag) => (
                <button key={tag} type="button"
                  className={`tag-chip ${form.tags.includes(tag) ? "active" : ""}`}
                  onClick={() => toggleTag(tag)}>
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="modal-actions">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-save">
              {task ? "Save Changes" : "Create Task"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
