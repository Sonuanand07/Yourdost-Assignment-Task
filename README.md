# YourDOST SDE Internship Assignment Submission

This is a complete submission for the YourDOST SDE Internship position, showcasing all three assignment parts in a single interactive web application.

## 🎯 Overview

This project demonstrates full-stack development skills with:
- **DSA Problem**: Algorithm implementation with O(n) time complexity
- **Frontend Task**: Interactive user directory table with advanced features
- **Backend Task**: REST API with CRUD operations for todo management

## 📋 Project Structure

\`\`\`
.
├── app/
│   ├── api/
│   │   └── todos/
│   │       ├── route.ts          # GET and POST endpoints
│   │       └── [id]/route.ts     # PUT and DELETE endpoints
│   ├── layout.tsx                 # Root layout
│   ├── page.tsx                   # Main dashboard
│   └── globals.css                # Global styles
├── components/
│   ├── dsa-section.tsx           # DSA Problem component
│   ├── frontend-section.tsx      # Frontend Task component
│   ├── backend-section.tsx       # Backend Task component
│   └── ui/                       # shadcn/ui components
├── hooks/                        # Custom React hooks
├── lib/                          # Utility functions
├── public/                       # Static assets
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
└── next.config.mjs              # Next.js config
\`\`\`

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
\`\`\`bash
git clone <repository-url>
cd <project-directory>
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
# or
yarn install
\`\`\`

3. Run the development server:
\`\`\`bash
npm run dev
# or
yarn dev
\`\`\`

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📝 Part 1: DSA Problem

### Problem
Find the second largest unique number in an array. Return -1 if it doesn't exist.

### Solution
- **Algorithm**: Single-pass approach using a Set to track unique numbers
- **Time Complexity**: O(n) - Single iteration through array
- **Space Complexity**: O(n) - Set storage for unique numbers
- **Approach**: Track largest and second largest simultaneously while ensuring uniqueness

### Examples
\`\`\`
Input: [3, 5, 2, 5, 6, 6, 1]
Output: 5

Input: [7, 7, 7]
Output: -1

Input: [1, 2, 3]
Output: 2
\`\`\`

### Code
\`\`\`typescript
function findSecondLargest(arr: number[]): number {
  if (arr.length < 2) return -1

  let largest = -Infinity
  let secondLargest = -Infinity
  const seen = new Set<number>()

  for (const num of arr) {
    if (seen.has(num)) continue
    seen.add(num)

    if (num > largest) {
      secondLargest = largest
      largest = num
    } else if (num > secondLargest) {
      secondLargest = num
    }
  }

  return secondLargest === -Infinity ? -1 : secondLargest
}
\`\`\`

## 💻 Part 2: Frontend Task

### Requirements Fulfilled

✅ **Data Fetching**: Fetches user data from reqres.in API  
✅ **Search**: Filter by first name, last name, or email  
✅ **Sort**: Sort by first name or email  
✅ **Filter**: Filter by email domain  
✅ **Pagination**: 5 users per page with navigation  
✅ **Loading State**: Animated spinner during data fetch  
✅ **Responsive Design**: Mobile-friendly table layout  

### Features
- Real-time search with instant filtering
- Multiple sort options
- Dynamic domain filtering from fetched data
- Smooth pagination with page indicators
- User avatars displayed in table
- Responsive grid-based design
- Beautiful UI with Tailwind CSS

### Technologies
- React 19 with TypeScript
- Tailwind CSS for styling
- shadcn/ui for components
- Fetch API for data retrieval

## ⚙️ Part 3: Backend Task

### API Endpoints

#### GET /api/todos
Retrieve all todos

**Response (200 OK):**
\`\`\`json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "Complete DSA Problem",
      "completed": true,
      "createdAt": "2024-11-20"
    }
  ],
  "count": 1
}
\`\`\`

#### POST /api/todos
Create a new todo

**Request Body:**
\`\`\`json
{
  "title": "New Todo",
  "completed": false
}
\`\`\`

**Response (201 Created):**
\`\`\`json
{
  "success": true,
  "message": "Todo created successfully",
  "data": {
    "id": "1732086400000",
    "title": "New Todo",
    "completed": false,
    "createdAt": "2024-11-20"
  }
}
\`\`\`

#### PUT /api/todos/:id
Update a todo

**Request Body:**
\`\`\`json
{
  "title": "Updated Title",
  "completed": true
}
\`\`\`

**Response (200 OK):**
\`\`\`json
{
  "success": true,
  "message": "Todo updated successfully",
  "data": { ... }
}
\`\`\`

#### DELETE /api/todos/:id
Delete a todo

**Response (200 OK):**
\`\`\`json
{
  "success": true,
  "message": "Todo deleted successfully",
  "data": { ... }
}
\`\`\`

### Error Handling
- **400 Bad Request**: Invalid input data
- **404 Not Found**: Todo not found
- Proper validation on all inputs
- Clear error messages

### Features
- ✅ Full CRUD operations
- ✅ Input validation
- ✅ Proper HTTP status codes
- ✅ Consistent JSON responses
- ✅ Completed field support
- ✅ In-memory storage with initial data

## 🎨 Design & UI

### Color Palette
- **Primary**: Indigo (264.4°)
- **Secondary**: Violet (280°)
- **Accent**: Pink (5°)
- **Success**: Green (132°)
- **Warning**: Orange (41°)

### Features
- Gradient accents and borders
- Light and dark mode support
- Responsive mobile-first design
- Smooth animations and transitions
- Accessible component design

## 📊 Evaluation Criteria Coverage

| Criteria | Implementation |
|----------|-----------------|
| **Functionality (35%)** | All three parts fully working with all required features |
| **Code Quality (30%)** | Clean, readable code with TypeScript, proper error handling |
| **Completeness (20%)** | All requirements implemented, comprehensive documentation |
| **Bonus Features (15%)** | Loading spinners, responsive design, beautiful UI, colorful theme |

## 🚀 Bonus Features Implemented

✅ Loading spinner for async operations  
✅ Mobile responsive design  
✅ Colorful, modern UI design  
✅ Dark mode support  
✅ Smooth animations and transitions  
✅ Input validation on all forms  
✅ Interactive demo for all features  
✅ Comprehensive code comments  

## 🛠 Technologies Used

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **UI Framework**: React 19
- **Styling**: Tailwind CSS v4
- **Components**: shadcn/ui
- **API Calls**: Fetch API
- **Icons & Badges**: Custom styled components

## 📖 Setup Instructions

### Development
\`\`\`bash
npm run dev
\`\`\`
Server runs at http://localhost:3000

### Build
\`\`\`bash
npm run build
\`\`\`

### Production
\`\`\`bash
npm start
\`\`\`

## 🌐 Deployment

### Vercel (Recommended)
\`\`\`bash
npm install -g vercel
vercel
\`\`\`

### Other Platforms
The project can be deployed to:
- Vercel
- Netlify
- Railway
- Render
- Any Node.js hosting

## 📝 Notes

### Data Storage
- **DSA Problem**: Algorithm runs in-memory, no persistent storage needed
- **Frontend**: Fetches live data from reqres.in API
- **Backend**: Uses in-memory storage with initial seed data

### API Routes
- All API routes are in `/app/api/todos/`
- Uses Next.js Route Handlers (TypeScript)
- Proper request/response handling with NextResponse

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile responsive (iOS, Android)

## 👤 Author
[Your Name]

## 📅 Submission Date
November 20, 2024

## 📞 Contact
[Your Contact Information]

---

**This assignment submission includes all three parts (DSA, Frontend, Backend) with complete implementation, proper documentation, and bonus features.**
