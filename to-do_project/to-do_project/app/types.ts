// TypeScript-Typ für eine Aufgabe
export type TodoStatus = 'offen' | 'erledigt'

export type TodoCategory = 'Arbeit' | 'Privat' | 'Einkaufen' | 'Bewerbung'

export interface Todo {
  id: string
  description: string
  createdAt: Date
  status: TodoStatus
  category: TodoCategory
}
