import { useEffect, useState } from "react";
import type { Task } from "./types";
import { createTask, deleteTask, getAllTasks, toggleTask } from "./api";

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [label, setLabel] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 2) Charger au démarrage
  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await getAllTasks();
        setTasks(data);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Erreur inconnue");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  // 3) Ajouter
  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    const v = label.trim();
    if (!v) return;

    try {
      const created = await createTask(v);
      setTasks((prev) => [created, ...prev]); // affichage immédiat
      setLabel("");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
    }
  }

  // Toggle
  async function onToggle(id: number) {
    setError(null);
    try {
      const updated = await toggleTask(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
    }
  }

  // Delete
  async function onDelete(id: number) {
    setError(null);
    try {
      await deleteTask(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
    }
  }

  return (
    <div style={{ maxWidth: 560, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>Task Manager</h1>

      <form onSubmit={onSubmit} style={{ display: "flex", gap: 8 }}>
        <input
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="Ajouter une tâche..."
          style={{ flex: 1, padding: 10 }}
        />
        <button type="submit" style={{ padding: "10px 14px" }}>
          Ajouter
        </button>
      </form>

      {loading && <p>Chargement...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <ul style={{ listStyle: "none", padding: 0, marginTop: 16 }}>
        {tasks.map((t) => (
          <li
            key={t.id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: 10,
              border: "1px solid #ddd",
              borderRadius: 8,
              marginBottom: 8,
            }}
          >
            <span style={{ textDecoration: t.isDone ? "line-through" : "none" }}>
              {t.label}
            </span>

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => onToggle(t.id)}>
                {t.isDone ? "Uncheck" : "Check"}
              </button>
              <button onClick={() => onDelete(t.id)}>Supprimer</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

