import { useEffect, useState } from "react";
import type { Task } from "./types";
import { createTask, deleteTask, getAllTasks, toggleTask } from "./api";
import TaskForm from "./components/taskform";
import TaskList from "./components/tasklist";

export default function App() {
  // 1) State tasks
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // 2) useEffect : charger au démarrage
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

  // Create
  async function handleCreate(label: string) {
    setError(null);
    try {
      const created = await createTask(label);
      setTasks((prev) => [created, ...prev]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
    }
  }

  // Toggle
  async function handleToggle(id: number) {
    setError(null);
    try {
      const updated = await toggleTask(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erreur inconnue");
    }
  }

  // Delete
  async function handleDelete(id: number) {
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

      <TaskForm onCreate={handleCreate} />

      {loading && <p>Chargement...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}

      <TaskList tasks={tasks} onToggle={handleToggle} onDelete={handleDelete} />
    </div>
  );
}