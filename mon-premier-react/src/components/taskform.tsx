import { useState } from "react";

type Props = {
  onCreate: (label: string) => Promise<void>;
};

export default function TaskForm({ onCreate }: Props) {
  const [label, setLabel] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const v = label.trim();
    if (!v) return;

    await onCreate(v);     // serveur PUIS écran (géré par App)
    setLabel("");
  }

  return (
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
  );
}