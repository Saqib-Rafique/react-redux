import TodosPanel from "@/features/todos/TodosPanel";
import ShoppingPanel from "@/features/shopping/ShoppingPanel";

export default function ListsPage() {
  return (
    <main style={pageStyle}>
      <div style={gridStyle}>
        <TodosPanel />
        <ShoppingPanel />
      </div>
    </main>
  );
}

const pageStyle: React.CSSProperties = {
  minHeight: "100vh",
  padding: 18,
  background: "#fafafa",
};

const gridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
  gap: 14,
  maxWidth: 1100,
  margin: "0 auto",
};
