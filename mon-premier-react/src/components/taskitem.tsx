import type { Task } from "../types";

type Props = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <li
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
      <span style={{ textDecoration: task.isDone ? "line-through" : "none" }}>
        {task.label}
      </span>

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={() => onToggle(task.id)}>
          {task.isDone ? "Uncheck" : "Check"}
        </button>
        <button onClick={() => onDelete(task.id)}>Supprimer</button>
      </div>
    </li>
  );
}