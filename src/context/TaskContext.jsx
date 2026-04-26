import React, { createContext, useContext, useReducer, useEffect } from "react";
import { v4 as uuid } from "uuid";
import { useAuth } from "./AuthContext";

const TaskContext = createContext(null);

// ── Initial seed data ────────────────────────────────────────────────────────
const SEED = {
  columns: [
    { id: "todo",        title: "To Do",       color: "#6366f1" },
    { id: "inprogress",  title: "In Progress",  color: "#f59e0b" },
    { id: "review",      title: "In Review",    color: "#8b5cf6" },
    { id: "done",        title: "Done",         color: "#10b981" },
  ],
  tasks: [
    { id: uuid(), title: "Set up project repo",       description: "Init Git, add .gitignore and README",   column: "done",       priority: "low",    tags: ["setup"],          createdAt: Date.now() - 5*86400000 },
    { id: uuid(), title: "Design database schema",    description: "Products, users, orders tables",        column: "done",       priority: "high",   tags: ["backend","db"],   createdAt: Date.now() - 4*86400000 },
    { id: uuid(), title: "Build REST API endpoints",  description: "CRUD for products with MySQL",          column: "inprogress", priority: "high",   tags: ["backend","go"],   createdAt: Date.now() - 2*86400000 },
    { id: uuid(), title: "JWT authentication",        description: "Register, login, protected routes",     column: "review",     priority: "high",   tags: ["backend","auth"], createdAt: Date.now() - 1*86400000 },
    { id: uuid(), title: "React dashboard UI",        description: "Kanban board with drag-and-drop",       column: "todo",       priority: "medium", tags: ["frontend"],       createdAt: Date.now() },
    { id: uuid(), title: "Write unit tests",          description: "Cover handlers and repository layer",   column: "todo",       priority: "medium", tags: ["testing"],        createdAt: Date.now() },
    { id: uuid(), title: "Docker deployment",         description: "Dockerfile + docker-compose for prod",  column: "todo",       priority: "low",    tags: ["devops"],         createdAt: Date.now() },
  ],
};

// ── Reducer ──────────────────────────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case "LOAD":
      return action.payload;

    case "ADD_TASK": {
      const task = {
        id: uuid(),
        title: action.payload.title,
        description: action.payload.description || "",
        column: action.payload.column || "todo",
        priority: action.payload.priority || "medium",
        tags: action.payload.tags || [],
        createdAt: Date.now(),
      };
      return { ...state, tasks: [...state.tasks, task] };
    }

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
        ),
      };

    case "DELETE_TASK":
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };

    case "MOVE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.taskId ? { ...t, column: action.payload.column } : t
        ),
      };

    case "ADD_COLUMN": {
      const col = { id: uuid(), title: action.payload.title, color: action.payload.color };
      return { ...state, columns: [...state.columns, col] };
    }

    case "DELETE_COLUMN":
      return {
        ...state,
        columns: state.columns.filter((c) => c.id !== action.payload),
        tasks: state.tasks.filter((t) => t.column !== action.payload),
      };

    default:
      return state;
  }
}

// ── Provider ─────────────────────────────────────────────────────────────────
export function TaskProvider({ children }) {
  const { user } = useAuth();
  const storageKey = user ? `taskflow_board_${user.id}` : null;

  const [state, dispatch] = useReducer(reducer, { columns: [], tasks: [] });

  // Load from localStorage when user logs in
  useEffect(() => {
    if (!storageKey) return;
    const saved = localStorage.getItem(storageKey);
    dispatch({ type: "LOAD", payload: saved ? JSON.parse(saved) : SEED });
  }, [storageKey]);

  // Persist every state change
  useEffect(() => {
    if (!storageKey || !state.columns.length) return;
    localStorage.setItem(storageKey, JSON.stringify(state));
  }, [state, storageKey]);

  // Derived helpers
  const getTasksByColumn = (colId) => state.tasks.filter((t) => t.column === colId);

  const getStats = () => ({
    total:      state.tasks.length,
    todo:       state.tasks.filter((t) => t.column === "todo").length,
    inprogress: state.tasks.filter((t) => t.column === "inprogress").length,
    done:       state.tasks.filter((t) => t.column === "done").length,
    high:       state.tasks.filter((t) => t.priority === "high").length,
  });

  return (
    <TaskContext.Provider value={{ ...state, dispatch, getTasksByColumn, getStats }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);
