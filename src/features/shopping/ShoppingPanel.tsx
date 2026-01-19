import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/app/hooks";
import {
  addItem,
  deleteItem,
  decrementQty,
  incrementQty,
} from "./shoppingSlice";

export default function ShoppingPanel() {
  const items = useAppSelector((s) => s.shopping.items);
  const dispatch = useAppDispatch();

  const [name, setName] = useState<string>("");
  const [qty, setQty] = useState<number>(1);

  function onAdd(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return;

    dispatch(addItem(cleaned, Number(qty)));
    setName("");
    setQty(1);
  }

  return (
    <section style={panelStyle}>
      <header style={headerStyle}>
        <h2 style={{ margin: 0 }}>Shopping</h2>
        <small>{items.length} items</small>
      </header>

      <form onSubmit={onAdd} style={{ display: "flex", gap: 8 }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add an item..."
          style={inputStyle}
        />
        <input
          value={qty}
          onChange={(e) => setQty(Number(e.target.value))}
          type="number"
          min={0}
          style={{ ...inputStyle, width: 90 }}
        />
        <button type="submit" style={btnPrimary}>
          Add
        </button>
      </form>

      <ul style={listStyle}>
        {items.map((it) => (
          <li key={it.id} style={rowStyle}>
            <div style={{ flex: 1 }}>
              <div style={{ fontWeight: 600 }}>{it.item}</div>
              <small>Quantity: {it.quantity}</small>
            </div>

            <div style={{ display: "flex", gap: 6 }}>
              <button
                type="button"
                onClick={() => dispatch(decrementQty(it.id))}
                style={btnGhost}
                aria-label="Decrease quantity"
              >
                -
              </button>
              <button
                type="button"
                onClick={() => dispatch(incrementQty(it.id))}
                style={btnGhost}
                aria-label="Increase quantity"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => dispatch(deleteItem(it.id))}
                style={btnDangerOutline}
              >
                Delete
              </button>
            </div>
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

const btnGhost: React.CSSProperties = {
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid #d1d5db",
  background: "#ffffff",
  color: "#111827",
  cursor: "pointer",
  fontWeight: 600,
  minWidth: 44,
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
