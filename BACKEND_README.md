# Part 3: Backend Task - To-Do REST API

## Overview

A fully functional REST API for managing to-do items with complete CRUD operations. Built with Next.js Route Handlers for easy deployment.

## Requirements Implementation

### ✅ Core Requirements

| Requirement | Implementation | Status |
|-------------|-----------------|--------|
| GET endpoint | /api/todos | ✅ Complete |
| POST endpoint | /api/todos | ✅ Complete |
| PUT endpoint | /api/todos/:id | ✅ Complete |
| DELETE endpoint | /api/todos/:id | ✅ Complete |
| Data storage | In-memory with seed data | ✅ Complete |
| JSON responses | Consistent format | ✅ Complete |
| Status codes | Proper HTTP codes | ✅ Complete |

### ✅ Bonus Features

| Feature | Implementation | Status |
|---------|-----------------|--------|
| Input validation | All fields validated | ✅ Complete |
| Completed field | Boolean field support | ✅ Complete |
| Error handling | Proper error responses | ✅ Complete |
| Documentation | Comprehensive API docs | ✅ Complete |

## API Endpoints

### GET /api/todos
Retrieve all to-do items.

**Method**: `GET`  
**URL**: `/api/todos`

**Response (200 OK)**:
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Complete DSA Problem",
      "completed": true,
      "createdAt": "2024-11-20"
    },
    {
      "id": "2",
      "title": "Build Frontend Component",
      "completed": true,
      "createdAt": "2024-11-20"
    },
    {
      "id": "3",
      "title": "Design Backend API",
      "completed": false,
      "createdAt": "2024-11-20"
    }
  ],
  "count": 3
}
\`\`\`

**cURL Example**:
\`\`\`bash
curl -X GET http://localhost:3000/api/todos
\`\`\`

---

### POST /api/todos
Create a new to-do item.

**Method**: `POST`  
**URL**: `/api/todos`  
**Content-Type**: `application/json`

**Request Body**:
\`\`\`json
{
  "title": "Learn TypeScript",
  "completed": false
}
\`\`\`

**Response (201 Created)**:
\`\`\`json
{
  "success": true,
  "message": "Todo created successfully",
  "data": {
    "id": "1732086400000",
    "title": "Learn TypeScript",
    "completed": false,
    "createdAt": "2024-11-20"
  }
}
\`\`\`

**Validation Rules**:
- `title` is required
- `title` must be a non-empty string
- `title` is trimmed before storage
- `completed` is optional (defaults to false)

**Error Responses**:

**400 Bad Request** (Invalid/missing title):
\`\`\`json
{
  "success": false,
  "error": "Title is required and must be a non-empty string"
}
\`\`\`

**400 Bad Request** (Invalid JSON):
\`\`\`json
{
  "success": false,
  "error": "Invalid request body"
}
\`\`\`

**cURL Example**:
\`\`\`bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn TypeScript", "completed": false}'
\`\`\`

---

### PUT /api/todos/:id
Update an existing to-do item.

**Method**: `PUT`  
**URL**: `/api/todos/:id`  
**Content-Type**: `application/json`

**URL Parameters**:
- `id` (required): The ID of the todo to update

**Request Body**:
\`\`\`json
{
  "title": "Learn Next.js",
  "completed": true
}
\`\`\`

**Response (200 OK)**:
\`\`\`json
{
  "success": true,
  "message": "Todo updated successfully",
  "data": {
    "id": "1",
    "title": "Learn Next.js",
    "completed": true,
    "createdAt": "2024-11-20"
  }
}
\`\`\`

**Validation Rules**:
- If `title` is provided, it must be non-empty string
- `completed` can be any boolean value
- At least one field should be provided for update

**Error Responses**:

**404 Not Found** (Todo doesn't exist):
\`\`\`json
{
  "success": false,
  "error": "Todo not found"
}
\`\`\`

**400 Bad Request** (Invalid title):
\`\`\`json
{
  "success": false,
  "error": "Title must be a non-empty string"
}
\`\`\`

**cURL Example**:
\`\`\`bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"title": "Learn Next.js", "completed": true}'
\`\`\`

---

### DELETE /api/todos/:id
Delete a to-do item.

**Method**: `DELETE`  
**URL**: `/api/todos/:id`

**URL Parameters**:
- `id` (required): The ID of the todo to delete

**Response (200 OK)**:
\`\`\`json
{
  "success": true,
  "message": "Todo deleted successfully",
  "data": {
    "id": "1",
    "title": "Complete DSA Problem",
    "completed": true,
    "createdAt": "2024-11-20"
  }
}
\`\`\`

**Error Responses**:

**404 Not Found** (Todo doesn't exist):
\`\`\`json
{
  "success": false,
  "error": "Todo not found"
}
\`\`\`

**cURL Example**:
\`\`\`bash
curl -X DELETE http://localhost:3000/api/todos/1
\`\`\`

## Data Model

### Todo Object
\`\`\`typescript
interface Todo {
  id: string              // Unique identifier (timestamp-based)
  title: string           // Todo title/description
  completed: boolean      // Completion status
  createdAt: string       // Creation date (YYYY-MM-DD format)
}
\`\`\`

### Response Format
All responses follow a consistent JSON structure:

**Success Response**:
\`\`\`json
{
  "success": true,
  "message": "Operation description",
  "data": { /* response data */ }
}
\`\`\`

**Error Response**:
\`\`\`json
{
  "success": false,
  "error": "Error message describing what went wrong"
}
\`\`\`

## HTTP Status Codes

| Code | Meaning | Usage |
|------|---------|-------|
| 200 | OK | Successful GET, PUT, DELETE |
| 201 | Created | Successful POST |
| 400 | Bad Request | Invalid input data |
| 404 | Not Found | Resource doesn't exist |

## Implementation Details

### File Structure
\`\`\`
app/api/todos/
├── route.ts          # GET and POST handlers
└── [id]/route.ts     # PUT and DELETE handlers
\`\`\`

### Data Storage
- **Type**: In-memory (JavaScript array)
- **Persistence**: Lost on server restart
- **Scalability**: Suitable for demo/prototyping
- **Upgrade Path**: Replace array with database

### Request Handling
\`\`\`typescript
// GET - Retrieve all todos
export async function GET() { }

// POST - Create new todo
export async function POST(request: NextRequest) { }

// PUT - Update todo
export async function PUT(request: NextRequest, { params }) { }

// DELETE - Delete todo
export async function DELETE(request: NextRequest, { params }) { }
\`\`\`

### Error Handling
- Try-catch blocks for request parsing
- Validation before processing
- Proper HTTP status codes
- Descriptive error messages

## Testing with cURL

### Create a Todo
\`\`\`bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries",
    "completed": false
  }'
\`\`\`

### Get All Todos
\`\`\`bash
curl http://localhost:3000/api/todos
\`\`\`

### Update a Todo
\`\`\`bash
curl -X PUT http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Buy groceries and cook dinner",
    "completed": true
  }'
\`\`\`

### Delete a Todo
\`\`\`bash
curl -X DELETE http://localhost:3000/api/todos/1
\`\`\`

## Testing with JavaScript/Fetch

\`\`\`javascript
// Create
const create = async () => {
  const response = await fetch('/api/todos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Learn APIs',
      completed: false
    })
  })
  const data = await response.json()
  console.log(data)
}

// Get All
const getAll = async () => {
  const response = await fetch('/api/todos')
  const data = await response.json()
  console.log(data.data)
}

// Update
const update = async (id) => {
  const response = await fetch(`/api/todos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title: 'Updated title',
      completed: true
    })
  })
  const data = await response.json()
  console.log(data)
}

// Delete
const deleteItem = async (id) => {
  const response = await fetch(`/api/todos/${id}`, {
    method: 'DELETE'
  })
  const data = await response.json()
  console.log(data)
}
\`\`\`

## Interactive Demo

The application includes an interactive frontend demo at `/` that allows you to:
- ✅ Add new todos via the UI
- ✅ Mark todos as completed
- ✅ Delete todos
- ✅ See real-time updates
- ✅ View API statistics

No installation required - just open the browser and interact!

## Production Considerations

### Data Persistence
For production, upgrade to a real database:

**Options**:
- PostgreSQL (Supabase, Neon)
- MongoDB (MongoDB Atlas)
- Firebase (Google)
- MySQL
- SQLite

### Authentication
Consider adding:
- User authentication
- Token-based authorization
- Rate limiting
- API key management

### Validation
Enhance with:
- Schema validation (Zod, Joi)
- Input sanitization
- Type checking

### Monitoring
Add:
- Error logging (Sentry)
- Performance monitoring
- Usage analytics

### Deployment
Ready for deployment to:
- Vercel
- Railway
- Render
- AWS
- Google Cloud
- Azure

## Code Quality

✅ TypeScript for type safety  
✅ Input validation on all endpoints  
✅ Proper error handling  
✅ Consistent response format  
✅ Clear, readable code  
✅ Comprehensive documentation  

## Performance

- **GET**: O(1) - Return all todos
- **POST**: O(1) - Add new todo
- **PUT**: O(n) - Find and update todo
- **DELETE**: O(n) - Find and delete todo

For large datasets, consider using a database with indexing.

## Security Notes

⚠️ **Current Implementation**:
- No authentication (for demo purposes)
- No input sanitization
- In-memory storage (no persistence)
- No rate limiting

✅ **For Production**:
- Add user authentication
- Implement CORS properly
- Add rate limiting
- Use environment variables for sensitive data
- Validate and sanitize all inputs
- Add HTTPS only
- Use secure headers

## Changelog

### v1.0.0 (2024-11-20)
- Initial release
- All CRUD endpoints implemented
- Input validation
- Error handling
- Interactive demo
- Complete documentation
