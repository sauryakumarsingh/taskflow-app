# TaskFlow — React Kanban Board

A mid-level React project built for interviews. Demonstrates every core React concept clearly.

## Run Locally

```bash
npm install
npm start
# → http://localhost:3000
```

## Project Structure

```
src/
├── context/
│   ├── AuthContext.jsx      # useContext + useState — auth state
│   └── TaskContext.jsx      # useContext + useReducer — board state
├── hooks/
│   ├── useLocalStorage.js   # Custom hook — persisted state
│   ├── useDebounce.js       # Custom hook — debounced search input
│   └── useModal.js          # Custom hook — modal open/close/data
├── components/
│   ├── Auth/
│   │   └── ProtectedRoute.jsx   # Route guard
│   └── Board/
│       ├── Column.jsx           # Column with tasks
│       ├── TaskCard.jsx         # Individual task card
│       ├── TaskModal.jsx        # Add / edit task modal
├── pages/
│   ├── AuthPage.jsx         # Login + Register
│   └── BoardPage.jsx        # Main Kanban board
└── App.jsx                  # Router + providers
```

## React Concepts Covered

| Concept | Where |
|---|---|
| useState | AuthPage (form), BoardPage (search, filters) |
| useEffect | AuthContext (restore session), TaskContext (persist) |
| useReducer | TaskContext (ADD/UPDATE/DELETE/MOVE/COLUMN actions) |
| useContext | useAuth(), useTasks() — consumed in any component |
| Custom hooks | useLocalStorage, useDebounce, useModal |
| React Router v6 | App.jsx — Routes, Navigate, useNavigate |
| Protected Routes | ProtectedRoute.jsx — redirect if not logged in |
| Lifting state up | Board passes callbacks down to Column → TaskCard |
| Conditional rendering | Auth error messages, empty states, search info |
| Controlled inputs | All forms — value + onChange on every input |
| Context + Provider pattern | AuthProvider wraps app, TaskProvider wraps board |
