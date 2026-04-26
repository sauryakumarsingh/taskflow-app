import React from "react";
import { useTasks } from "../../context/TaskContext";
import "./TaskCard.css";

const PRIORITY_CONFIG = {
  high:   { label: "High",   color: "#ef4444", bg: "rgba(239,68,68,0.12)"   },
  medium: { label: "Med",    color: "#f59e0b", bg: "rgba(245,158,11,0.12)"  },
  low:    { label: "Low",    color: "#10b981", bg: "rgba(16,185,129,0.12)"  },
};

export default function TaskCard({ task, onEdit }) {
  const { dispatch, columns } = useTasks();
  const p = PRIORITY_CONFIG[task.priority] || PRIORITY_CONFIG.medium;

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm(`Delete "${task.title}"?`)) {
      dispatch({ type: "DELETE_TASK", payload: task.id });
    }
  };

  // Quick move to next column
  const handleMove = (e) => {
    e.stopPropagation();
    const idx  = columns.findIndex((c) => c.id === task.column);
    const next = columns[idx + 1];
    if (next) dispatch({ type: "MOVE_TASK", payload: { taskId: task.id, column: next.id } });
  };

  const canMove = columns.findIndex((c) => c.id === task.column) < columns.length - 1;
  const timeAgo = getTimeAgo(task.createdAt);

  return (
    <div className="task-card" onClick={() => onEdit(task)}>
      <div className="task-card-top">
        <span className="priority-badge" style={{ color: p.color, background: p.bg }}>
          {p.label}
        </span>
        <button className="task-del-btn" onClick={handleDelete} title="Delete">✕</button>
      </div>

      <h4 className="task-title">{task.title}</h4>

      {task.description && (
        <p className="task-desc">{task.description}</p>
      )}

      {task.tags.length > 0 && (
        <div className="task-tags">
          {task.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="task-tag">{tag}</span>
          ))}
          {task.tags.length > 3 && (
            <span className="task-tag muted">+{task.tags.length - 3}</span>
          )}
        </div>
      )}

      <div className="task-footer">
        <span className="task-time">{timeAgo}</span>
        {canMove && (
          <button className="task-move-btn" onClick={handleMove} title="Move to next column">
            Move →
          </button>
        )}
      </div>
    </div>
  );
}

function getTimeAgo(ts) {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1)  return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24)  return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}
