import { type NextRequest, NextResponse } from "next/server"

// Mock todos store (shared with parent route)
let todos: Array<{
  id: string
  title: string
  completed: boolean
  createdAt: string
}> = [
  { id: "1", title: "Complete DSA Problem", completed: true, createdAt: "2024-11-20" },
  { id: "2", title: "Build Frontend Component", completed: true, createdAt: "2024-11-20" },
  { id: "3", title: "Design Backend API", completed: false, createdAt: "2024-11-20" },
]

// PUT /api/todos/:id - Update a todo
export async function PUT(request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const { id } = params
    const body = await request.json()

    const todoIndex = todos.findIndex((t) => t.id === id)

    if (todoIndex === -1) {
      return NextResponse.json({ success: false, error: "Todo not found" }, { status: 404 })
    }

    // Update fields
    if (body.title !== undefined) {
      if (typeof body.title !== "string" || body.title.trim() === "") {
        return NextResponse.json({ success: false, error: "Title must be a non-empty string" }, { status: 400 })
      }
      todos[todoIndex].title = body.title.trim()
    }

    if (body.completed !== undefined) {
      todos[todoIndex].completed = Boolean(body.completed)
    }

    return NextResponse.json({
      success: true,
      message: "Todo updated successfully",
      data: todos[todoIndex],
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 })
  }
}

// DELETE /api/todos/:id - Delete a todo
export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const { id } = params

  const todoIndex = todos.findIndex((t) => t.id === id)

  if (todoIndex === -1) {
    return NextResponse.json({ success: false, error: "Todo not found" }, { status: 404 })
  }

  const deletedTodo = todos[todoIndex]
  todos = todos.filter((t) => t.id !== id)

  return NextResponse.json({
    success: true,
    message: "Todo deleted successfully",
    data: deletedTodo,
  })
}
