// TypeScript-Typ für eine Aufgabe
export type TodoStatus = 'offen' | 'erledigt'

export interface Todo {
  id: string
  description: string
  createdAt: Date
  status: TodoStatus
}
