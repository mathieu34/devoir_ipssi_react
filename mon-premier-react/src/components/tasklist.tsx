import type { Task } from "../types";
import TaskItem from "./taskitem";

type Props = {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TaskList({ tasks, onToggle, onDelete }: Props) {
  return (
    <ul style={{ listStyle: "none", padding: 0, marginTop: 16 }}>
      {tasks.map((t) => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  );
}