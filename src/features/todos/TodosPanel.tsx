import { useMemo, useState } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import { addTodo, deleteTodo, toggleTodo } from "./todosSlice";

export default function TodosPanel() {
  const todos = useAppSelector((s) => s.todos.items);
  const dispatch = useAppDispatch();

  const [task, setTask] = useState<string>("");

  const completedCount = useMemo(
    () => todos.filter((t) => t.isCompleted).length,
    [todos]
  );

  function onAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = task.trim();
    if (!cleaned) return;
    dispatch(addTodo(cleaned));
    setTask("");
  }

  return (
    <section style={panelStyle}>
      <header style={headerStyle}>
        <h2 style={{ margin: 0 }}>Todos</h2>
        <small>
          {completedCount}/{todos.length} completed
        </small>
      </header>

      <form onSubmit={onAdd} style={{ display: "flex", gap: 8 }}>
        <input
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="Add a task..."
          style={inputStyle}
        />
        <button type="submit" style={btnPrimary}>
          Add
        </button>
      </form>

      <ul style={listStyle}>
        {todos.map((t) => (
          <li key={t.id} style={rowStyle}>
            <label
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                flex: 1,
              }}
            >
              <button
                type="button"
                onClick={() => dispatch(toggleTodo(t.id))}
                style={t.isCompleted ? btnCompleted : btnComplete}
              >
                {t.isCompleted ? "Undo" : "Complete"}
              </button>

              <span
                style={{
                  textDecoration: t.isCompleted ? "line-through" : "none",
                }}
              >
                {t.task}
              </span>
            </label>

            <button
              onClick={() => dispatch(deleteTodo(t.id))}
              style={btnDangerOutline}
              type="button"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

const headerStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "baseline",
  justifyContent: "space-between",
  marginBottom: 12,
};

const inputStyle: React.CSSProperties = {
  flex: 1,
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid #ddd",
};

const listStyle: React.CSSProperties = {
  listStyle: "none",
  padding: 0,
  margin: "14px 0 0",
  display: "grid",
  gap: 10,
};

const panelStyle: React.CSSProperties = {
  border: "1px solid #e5e7eb",
  borderRadius: 14,
  padding: 16,
  background: "white",
  boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
  minHeight: 320,
};

const rowStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 10,
  padding: 12,
  border: "1px solid #eef2f7",
  borderRadius: 12,
  background: "#ffffff",
};

const btnPrimary: React.CSSProperties = {
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid #111827",
  background: "#111827",
  color: "#ffffff",
  cursor: "pointer",
  fontWeight: 600,
};

const btnDangerOutline: React.CSSProperties = {
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid #ef4444",
  background: "#ffffff",
  color: "#ef4444",
  cursor: "pointer",
  fontWeight: 700,
};

const btnComplete: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: 10,
  border: "1px solid #16a34a",
  background: "#16a34a",
  color: "#ffffff",
  cursor: "pointer",
  fontWeight: 600,
};

const btnCompleted: React.CSSProperties = {
  padding: "8px 12px",
  borderRadius: 10,
  border: "1px solid #9ca3af",
  background: "#ffffff",
  color: "#374151",
  cursor: "pointer",
  fontWeight: 600,
};
