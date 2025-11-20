import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for todos
const todos: Array<{
  id: string
  title: string
  completed: boolean
  createdAt: string
}> = [
  { id: "1", title: "Complete DSA Problem", completed: true, createdAt: "2024-11-20" },
  { id: "2", title: "Build Frontend Component", completed: true, createdAt: "2024-11-20" },
  { id: "3", title: "Design Backend API", completed: false, createdAt: "2024-11-20" },
]

// GET /api/todos - Retrieve all todos
export async function GET() {
  return NextResponse.json({
    success: true,
    data: todos,
    count: todos.length,
  })
}

// POST /api/todos - Create a new todo
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validation
    if (!body.title || typeof body.title !== "string" || body.title.trim() === "") {
      return NextResponse.json(
        { success: false, error: "Title is required and must be a non-empty string" },
        { status: 400 },
      )
    }

    const newTodo = {
      id: Date.now().toString(),
      title: body.title.trim(),
      completed: body.completed ?? false,
      createdAt: new Date().toISOString().split("T")[0],
    }

    todos.push(newTodo)

    return NextResponse.json(
      {
        success: true,
        message: "Todo created successfully",
        data: newTodo,
      },
      { status: 201 },
    )
  } catch (error) {
    return NextResponse.json({ success: false, error: "Invalid request body" }, { status: 400 })
  }
}
