"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface Todo {
  id: string
  title: string
  completed: boolean
  createdAt: string
}

interface APIEndpoint {
  method: string
  path: string
  description: string
  color: string
}

export default function BackendSection() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: "1", title: "Complete DSA Problem", completed: true, createdAt: "2024-11-20" },
    { id: "2", title: "Build Frontend Component", completed: true, createdAt: "2024-11-20" },
    { id: "3", title: "Design Backend API", completed: false, createdAt: "2024-11-20" },
  ])
  const [newTodo, setNewTodo] = useState("")
  const [loading, setLoading] = useState(false)

  const endpoints: APIEndpoint[] = [
    { method: "GET", path: "/todos", description: "Fetch all todos", color: "primary" },
    { method: "POST", path: "/todos", description: "Create a new todo", color: "success" },
    { method: "PUT", path: "/todos/:id", description: "Update a todo", color: "warning" },
    { method: "DELETE", path: "/todos/:id", description: "Delete a todo", color: "destructive" },
  ]

  const addTodo = () => {
    if (!newTodo.trim()) return
    setLoading(true)
    setTimeout(() => {
      const todo: Todo = {
        id: Date.now().toString(),
        title: newTodo,
        completed: false,
        createdAt: new Date().toISOString().split("T")[0],
      }
      setTodos([...todos, todo])
      setNewTodo("")
      setLoading(false)
    }, 300)
  }

  const toggleTodo = (id: string) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)))
  }

  const deleteTodo = (id: string) => {
    setTodos(todos.filter((t) => t.id !== id))
  }

  const getMethodColor = (method: string) => {
    switch (method) {
      case "GET":
        return "bg-primary/10 text-primary"
      case "POST":
        return "bg-success/10 text-success"
      case "PUT":
        return "bg-warning/10 text-warning"
      case "DELETE":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-primary/10 text-primary"
    }
  }

  return (
    <div className="space-y-6">
      <Card className="border-warning/20 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-warning to-accent"></div>
        <CardHeader>
          <CardTitle>Part 3: Backend Task</CardTitle>
          <CardDescription>REST API with CRUD Operations for To-Do Management</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* API Endpoints */}
          <div>
            <h3 className="font-semibold mb-4">API Endpoints</h3>
            <div className="grid grid-cols-1 gap-2">
              {endpoints.map((endpoint, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-4 p-3 bg-card border border-border rounded-lg hover:border-warning/30 transition-colors"
                >
                  <Badge className={getMethodColor(endpoint.method)}>{endpoint.method}</Badge>
                  <code className="font-mono text-sm text-foreground flex-1">{endpoint.path}</code>
                  <p className="text-sm text-muted-foreground max-w-xs">{endpoint.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Response Format */}
          <div className="bg-warning/5 border border-warning/20 rounded-lg p-4">
            <h4 className="font-semibold text-warning mb-3">Response Format</h4>
            <pre className="bg-slate-900 text-slate-100 p-3 rounded text-xs overflow-x-auto">
              {`{
  "id": "string",
  "title": "string",
  "completed": boolean,
  "createdAt": "string"
}`}
            </pre>
          </div>

          {/* Todo Demo */}
          <div className="border border-warning/20 rounded-lg p-4 bg-warning/5">
            <h3 className="font-semibold mb-4">Interactive Demo</h3>
            <div className="space-y-3">
              <div className="flex gap-2">
                <Input
                  placeholder="Add a new todo..."
                  value={newTodo}
                  onChange={(e) => setNewTodo(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && addTodo()}
                  className="bg-input/50 border-warning/30 focus:border-warning"
                />
                <Button
                  onClick={addTodo}
                  disabled={loading || !newTodo.trim()}
                  className="bg-success hover:bg-success/90 text-success-foreground min-w-fit"
                >
                  {loading ? "Adding..." : "Add"}
                </Button>
              </div>

              <div className="space-y-2 max-h-96 overflow-y-auto">
                {todos.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">No todos yet. Add one to get started!</div>
                ) : (
                  todos.map((todo) => (
                    <div
                      key={todo.id}
                      className="flex items-center gap-3 p-3 bg-card border border-border rounded-lg hover:border-warning/30 transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={todo.completed}
                        onChange={() => toggleTodo(todo.id)}
                        className="w-5 h-5 rounded border-warning/30 cursor-pointer accent-warning"
                      />
                      <div className="flex-1">
                        <p
                          className={`text-sm ${todo.completed ? "line-through text-muted-foreground" : "text-foreground"}`}
                        >
                          {todo.title}
                        </p>
                        <p className="text-xs text-muted-foreground">{todo.createdAt}</p>
                      </div>
                      <Button
                        onClick={() => deleteTodo(todo.id)}
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:bg-destructive/10 h-8 w-8 p-0"
                      >
                        ✕
                      </Button>
                    </div>
                  ))
                )}
              </div>

              <div className="text-xs text-muted-foreground p-3 bg-card rounded-lg">
                <strong>Stats:</strong> Total: {todos.length} | Completed: {todos.filter((t) => t.completed).length} |
                Pending: {todos.filter((t) => !t.completed).length}
              </div>
            </div>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-success/5 border border-success/20 rounded-lg p-4">
              <h4 className="font-semibold text-success mb-2">Features</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>✓ Create todos</li>
                <li>✓ Read todos</li>
                <li>✓ Update status</li>
                <li>✓ Delete todos</li>
              </ul>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <h4 className="font-semibold text-primary mb-2">Status Codes</h4>
              <ul className="text-xs text-muted-foreground space-y-1">
                <li>✓ 200 OK - Success</li>
                <li>✓ 201 Created - Resource created</li>
                <li>✓ 400 Bad Request - Invalid data</li>
                <li>✓ 404 Not Found - Resource not found</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
