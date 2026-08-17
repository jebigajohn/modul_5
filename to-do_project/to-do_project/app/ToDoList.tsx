'use client'
import React, { useState, useEffect } from 'react'
import { Todo, TodoStatus, TodoCategory } from './types'

function isUrgent(todo: Todo): boolean {
  if (todo.status === 'erledigt') return false
  return Date.now() - new Date(todo.createdAt).getTime() > 60_000
}

export default function ToDoList() {
  // Aufgabe als erledigt/wieder offen markieren
  function handleToggleStatus(id: string) {
    setTodos((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'offen' ? 'erledigt' : 'offen' }
          : t
      )
    )
  }

  // Aufgabe zum Bearbeiten auswählen
  function handleEdit(id: string, description: string) {
    setEditId(id)
    setEditValue(description)
  }

  // Bearbeitung speichern
  function handleEditSave(id: string) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, description: editValue } : t))
    )
    setEditId(null)
    setEditValue('')
  }

  // Aufgabe löschen
  function handleDelete(id: string) {
    setTodos((prev) => prev.filter((t) => t.id !== id))
    if (editId === id) {
      setEditId(null)
      setEditValue('')
    }
  }
  const [todos, setTodos] = useState<Todo[]>([])
  const [input, setInput] = useState('')
  const [category, setCategory] = useState<TodoCategory>('Arbeit')
  const [editId, setEditId] = useState<string | null>(null)
  const [editValue, setEditValue] = useState('')

  // Trigger re-render every 10s for urgent highlighting
  useEffect(() => {
    const interval = setInterval(() => {
      setTodos((t) => [...t])
    }, 10000)
    return () => clearInterval(interval)
  }, [])

  const openTodos = todos.filter((t) => t.status === 'offen')
  const doneTodos = todos.filter((t) => t.status === 'erledigt')

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim()) return
    setTodos([
      ...todos,
      {
        id: crypto.randomUUID(),
        description: input,
        createdAt: new Date(),
        status: 'offen',
        category,
      },
    ])
    setInput('')
  }

  // Kategorie einer Aufgabe ändern
  function handleCategoryChange(id: string, newCategory: TodoCategory) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, category: newCategory } : t))
    )
  }

  // ...existing code...
  return (
    <main className="max-w-xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">To-Do Liste</h1>
      <form
        onSubmit={handleAdd}
        className="flex flex-col sm:flex-row gap-2 mb-6 items-stretch"
      >
        <label htmlFor="new-todo" className="sr-only">
          Neue Aufgabe
        </label>
        <input
          id="new-todo"
          className="border rounded px-2 py-1 flex-1"
          placeholder="Neue Aufgabe..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          required
        />
        <label htmlFor="category" className="sr-only">
          Kategorie
        </label>
        <select
          id="category"
          className="border rounded px-2 py-1"
          value={category}
          onChange={(e) => setCategory(e.target.value as TodoCategory)}
          required
        >
          <option value="Arbeit">Arbeit</option>
          <option value="Privat">Privat</option>
          <option value="Einkaufen">Einkaufen</option>
          <option value="Bewerbung">Bewerbung</option>
        </select>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700"
        >
          Hinzufügen
        </button>
      </form>
      <section aria-labelledby="open-heading">
        <h2 id="open-heading" className="font-semibold mb-2">
          Offene Aufgaben ({openTodos.length})
        </h2>
        <ul>
          {openTodos.length === 0 && (
            <li className="text-gray-500">Keine offenen Aufgaben</li>
          )}
          {openTodos.map((todo) => (
            <li
              key={todo.id}
              className={`flex items-center gap-2 mb-2 p-2 rounded border ${
                isUrgent(todo) ? 'border-red-500 bg-red-50' : 'border-gray-200'
              }`}
            >
              <button
                aria-label="Als erledigt markieren"
                onClick={() => handleToggleStatus(todo.id)}
                className="w-5 h-5 border rounded bg-white focus:ring-2 focus:ring-blue-500"
              >
                <span aria-hidden="true">⬜️</span>
              </button>
              {editId === todo.id ? (
                <>
                  <input
                    className="border px-1 py-0.5 rounded flex-1"
                    value={editValue}
                    onChange={(e) => setEditValue(e.target.value)}
                    aria-label="Aufgabe bearbeiten"
                  />
                  <button
                    onClick={() => handleEditSave(todo.id)}
                    className="text-green-700 px-2"
                    aria-label="Speichern"
                  >
                    Speichern
                  </button>
                  <button
                    onClick={() => setEditId(null)}
                    className="text-gray-500 px-2"
                    aria-label="Abbrechen"
                  >
                    Abbrechen
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1">
                    <span className="font-semibold text-xs text-gray-500 mr-2">
                      [{todo.category}]
                    </span>
                    {todo.description}
                    {isUrgent(todo) && (
                      <span
                        className="ml-2 text-xs text-red-600 font-bold"
                        aria-label="Dringend"
                      >
                        DRINGEND
                      </span>
                    )}
                  </span>
                  <select
                    aria-label="Kategorie ändern"
                    className="border rounded px-1 py-0.5 text-xs"
                    value={todo.category}
                    onChange={(e) =>
                      handleCategoryChange(
                        todo.id,
                        e.target.value as TodoCategory
                      )
                    }
                  >
                    <option value="Arbeit">Arbeit</option>
                    <option value="Privat">Privat</option>
                    <option value="Einkaufen">Einkaufen</option>
                    <option value="Bewerbung">Bewerbung</option>
                  </select>
                  <span className="text-xs text-gray-500">
                    {new Date(todo.createdAt).toLocaleString()}
                  </span>
                  <button
                    onClick={() => handleEdit(todo.id, todo.description)}
                    className="text-blue-600 px-2"
                    aria-label="Bearbeiten"
                  >
                    Bearbeiten
                  </button>
                  <button
                    onClick={() => handleDelete(todo.id)}
                    className="text-red-600 px-2"
                    aria-label="Löschen"
                  >
                    Löschen
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="done-heading" className="mt-6">
        <h2 id="done-heading" className="font-semibold mb-2">
          Erledigte Aufgaben ({doneTodos.length})
        </h2>
        <ul>
          {doneTodos.length === 0 && (
            <li className="text-gray-500">Keine erledigten Aufgaben</li>
          )}
          {doneTodos.map((todo) => (
            <li
              key={todo.id}
              className="flex items-center gap-2 mb-2 p-2 rounded border border-gray-200 bg-gray-50"
            >
              <button
                aria-label="Wieder öffnen"
                onClick={() => handleToggleStatus(todo.id)}
                className="w-5 h-5 border rounded bg-white focus:ring-2 focus:ring-blue-500"
              >
                <span aria-hidden="true">✅</span>
              </button>
              <span className="flex-1 line-through text-gray-500">
                <span className="font-semibold text-xs text-gray-400 mr-2">
                  [{todo.category}]
                </span>
                {todo.description}
              </span>
              <select
                aria-label="Kategorie ändern"
                className="border rounded px-1 py-0.5 text-xs"
                value={todo.category}
                onChange={(e) =>
                  handleCategoryChange(todo.id, e.target.value as TodoCategory)
                }
              >
                <option value="Arbeit">Arbeit</option>
                <option value="Privat">Privat</option>
                <option value="Einkaufen">Einkaufen</option>
                <option value="Bewerbung">Bewerbung</option>
              </select>
              <span className="text-xs text-gray-400">
                {new Date(todo.createdAt).toLocaleString()}
              </span>
              <button
                onClick={() => handleDelete(todo.id)}
                className="text-red-600 px-2"
                aria-label="Löschen"
              >
                Löschen
              </button>
            </li>
          ))}
        </ul>
      </section>
      <footer className="mt-8 text-sm text-gray-600">
        Zusammenfassung: {openTodos.length} offen, {doneTodos.length} erledigt
      </footer>
    </main>
  )
}
