import type { Task } from "./types"

export async function getAllTasks(): Promise<Task[]> {
  const res = await fetch("/api/tasks")
  return res.json()
}

export async function createTask(label: string): Promise<Task> {
  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ label }),
  })
  return res.json()
}

export async function toggleTask(id: number): Promise<Task> {
  const res = await fetch(`/api/tasks/${id}`, {
    method: "PUT",
  })
  return res.json()
}

export async function deleteTask(id: number): Promise<void> {
  await fetch(`/api/tasks/${id}`, {
    method: "DELETE",
  })
}
