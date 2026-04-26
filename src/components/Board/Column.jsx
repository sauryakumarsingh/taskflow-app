import React from "react";
import TaskCard from "./TaskCard";
import { useTasks } from "../../context/TaskContext";
import "./Column.css";

export default function Column({ column, tasks, onAddTask, onEditTask }) {
  const { dispatch } = useTasks();

  const handleDeleteColumn = () => {
    if (window.confirm(`Delete column "${column.title}" and all its tasks?`)) {
      dispatch({ type: "DELETE_COLUMN", payload: column.id });
    }
  };

  return (
    <div className="column">
      <div className="column-header">
        <div className="column-header-left">
          <span className="column-dot" style={{ background: column.color }} />
          <h3 className="column-title">{column.title}</h3>
          <span className="column-count">{tasks.length}</span>
        </div>
        <div className="column-header-actions">
          <button className="col-add-btn" onClick={() => onAddTask(column.id)} title="Add task">+</button>
          <button className="col-del-btn" onClick={handleDeleteColumn} title="Delete column">⋯</button>
        </div>
      </div>

      <div className="column-body">
        {tasks.length === 0 ? (
          <div className="column-empty">
            <span>No tasks yet</span>
            <button className="empty-add-btn" onClick={() => onAddTask(column.id)}>
              + Add task
            </button>
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={onEditTask} />
          ))
        )}
      </div>
    </div>
  );
}
