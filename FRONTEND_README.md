# Frontend Assignment: User Directory Table

## Overview

A React-based User Directory application that fetches and displays user data from the [reqres.in API](https://reqres.in/api/users). The application demonstrates advanced filtering, searching, sorting, and pagination capabilities with a modern, responsive UI.

## Features Implemented

### ✅ Core Requirements

| Requirement | Implementation | Status |
|-------------|-----------------|--------|
| Fetch user list from API | Uses reqres.in/api/users with pagination | ✅ Complete |
| Display in table format | Responsive HTML table with avatars | ✅ Complete |
| Search by name or email | Real-time search filtering | ✅ Complete |
| Sort functionality | Sort by first name or email | ✅ Complete |
| Pagination | API pagination (page=1, page=2, etc) | ✅ Complete |
| Filter capability | Filter by email domain and first letter | ✅ Complete |
| Loading spinner | Animated spinner with loading message | ✅ Complete |
| Mobile responsive | Mobile-first responsive design | ✅ Complete |

### ✅ Bonus Features

- Vibrant gradient UI design
- Error handling and display
- "No results found" message
- Results counter (filtered vs total)
- Avatar images displayed
- Clean component structure
- TypeScript type safety
- Smooth transitions and hover effects

## Data Source

**API Endpoint**: https://reqres.in/api/users

**Response Format**:
\`\`\`json
{
  "page": 1,
  "per_page": 6,
  "total": 12,
  "total_pages": 2,
  "data": [
    {
      "id": 1,
      "email": "george.bluth@reqres.in",
      "first_name": "George",
      "last_name": "Bluth",
      "avatar": "https://reqres.in/img/faces/1-image.jpg"
    }
  ]
}
\`\`\`

## Features Explanation

### 1. Search
- **Fields**: First name, last name, email
- **Behavior**: Real-time filtering as you type
- **Case**: Case-insensitive matching
- **Implementation**:
\`\`\`typescript
if (searchTerm) {
  result = result.filter(
    (user) =>
      user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )
}
\`\`\`

### 2. Sort
- **By First Name**: Alphabetical order (A-Z)
- **By Email**: Email alphabetical order
- **Implementation**: Uses JavaScript's `localeCompare()` for proper string sorting

\`\`\`typescript
result.sort((a, b) => {
  if (sortBy === "firstName") {
    return a.first_name.localeCompare(b.first_name)
  } else {
    return a.email.localeCompare(b.email)
  }
})
\`\`\`

### 3. Filter by Domain
- **Dynamic Options**: Extracts unique email domains from loaded users
- **Example**: "reqres.in", "example.com", etc.
- **Combined**: Works with search and sort filters

\`\`\`typescript
const uniqueDomains = Array.from(
  new Set(users.map((u) => u.email.split("@")[1]))
).sort()
\`\`\`

### 4. Filter by First Letter
- **Dynamic Options**: Extracts unique first letters from first names
- **Case**: Always uppercase for consistency
- **Combined**: Works with all other filters

\`\`\`typescript
const uniqueLetters = Array.from(
  new Set(users.map((u) => u.first_name[0].toUpperCase()))
).sort()
\`\`\`

### 5. Pagination
- **API-based**: Fetches different pages from API
- **Controls**: Previous/Next buttons
- **Display**: Shows current page and total pages
- **State**: Disabled buttons at boundaries

\`\`\`typescript
const [currentPage, setCurrentPage] = useState(1)
// Fetch new data when page changes
useEffect(() => {
  const response = await fetch(`https://reqres.in/api/users?page=${currentPage}`)
}, [currentPage])
\`\`\`

### 6. Loading State
- **Spinner**: Animated loading indicator
- **Timing**: Shows while fetching data
- **Message**: Helpful "Loading users..." text

### 7. Error Handling
- **Try-Catch**: Wraps API calls
- **Display**: Shows error message to user
- **Recovery**: Allows retry with next page

## Component Structure

\`\`\`
app/page.tsx (Home component)
├── State Management (useState)
├── API Fetching (useEffect)
├── Filtering Logic (useEffect)
├── Extract Unique Values
├── Header Section
├── Main Content
│   ├── Control Panel
│   │   ├── Search Input
│   │   ├── Sort Dropdown
│   │   ├── Filter Domain Dropdown
│   │   ├── Filter Letter Dropdown
│   │   └── Results Counter
│   ├── Loading/Error State
│   ├── UserTable Component
│   │   ├── Table Header
│   │   └── Table Rows
│   └── Pagination Controls
└── Footer Section

components/user-table.tsx (UserTable component)
├── Avatar Display
├── First Name Column
├── Last Name Column
└── Email Column
\`\`\`

## State Management

\`\`\`typescript
const [users, setUsers] = useState<User[]>([])              // All users from current page
const [filteredUsers, setFilteredUsers] = useState<User[]>([]) // After filters applied
const [loading, setLoading] = useState(true)                // Loading state
const [error, setError] = useState("")                      // Error message
const [currentPage, setCurrentPage] = useState(1)           // Current page
const [totalPages, setTotalPages] = useState(1)             // Total pages from API
const [searchTerm, setSearchTerm] = useState("")            // Search input
const [sortBy, setSortBy] = useState<"firstName" | "email">("firstName") // Sort field
const [filterDomain, setFilterDomain] = useState<string>("") // Selected domain
const [filterLetter, setFilterLetter] = useState<string>("") // Selected letter
\`\`\`

## User Interface

### Colors (Vibrant Tailwind)
- **Primary**: Indigo (Search box focus)
- **Secondary**: Violet (Sort dropdown focus)
- **Accent**: Pink/Rose (Filter dropdowns focus)
- **Success**: Green (Status indicators)
- **Warning**: Orange (Warning messages)

### Layout
- **Header**: Sticky gradient header with title
- **Controls**: Grid layout (1 col mobile, 4 cols desktop)
- **Table**: Responsive with horizontal scroll on mobile
- **Pagination**: Centered buttons with page counter
- **Footer**: Attribution and tech stack info

### Responsive Breakpoints
- **Mobile** (< 640px): 1-column controls, scrollable table
- **Tablet** (640-1024px): 2-column controls
- **Desktop** (> 1024px): 4-column controls, full width

## Installation & Setup

### Prerequisites
- Node.js 18+
- npm or yarn

### Steps

1. **Clone/Download the project**
   \`\`\`bash
   git clone <repository-url>
   cd project
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open in browser**
   \`\`\`
   http://localhost:3000
   \`\`\`

## How to Use

### Basic Search
1. Type a user's first name, last name, or email in the search box
2. Results update instantly as you type
3. Clear the search to see all users

### Sorting
1. Click the "Sort By" dropdown
2. Choose "First Name" or "Email"
3. Table immediately re-sorts

### Filter by Email Domain
1. Click the "Filter Domain" dropdown
2. Select a domain (e.g., "reqres.in")
3. Shows only users from that domain

### Filter by First Letter
1. Click the "First Letter" dropdown
2. Select a letter (e.g., "G")
3. Shows only users whose first name starts with that letter

### Pagination
1. Click "Next →" to go to next page
2. Click "← Previous" to go back
3. New page data loads from API
4. Buttons disable at boundaries

### Combining Multiple Filters
- All filters work together
- Example: Search "janet" + Filter domain "reqres.in" + Sort by "Email"
- Results counter shows filtered count

## Performance Considerations

- **Single-pass filtering**: O(n) time complexity
- **Efficient re-renders**: Only applies when dependencies change
- **API pagination**: Loads only 6 users per page
- **No unnecessary fetches**: Uses proper dependency arrays
- **Optimized selectors**: Extracts unique values only when data changes

## Error Handling

### Network Errors
- Catches and displays error message
- Shows alert banner
- Preserves previous data if available

### Empty States
- "No users found" message when filters return 0 results
- Suggestions to adjust filters
- Retry with different criteria

### API Failures
- Specific error messages
- User can navigate pages despite errors
- Graceful degradation

## Accessibility Features

- Semantic HTML elements (main, header, footer)
- Proper form labels for inputs
- Keyboard navigation support
- Screen reader friendly text
- Good color contrast ratios
- ARIA descriptions where needed

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- iOS Safari 14+
- Chrome Mobile

## Testing Guide

### Test Search
- Search: "george" → Shows George Bluth
- Search: "janet.weaver@reqres.in" → Shows Janet Weaver
- Search: "xyz" → Shows "No users found"

### Test Sort
- Sort by "First Name" → Shows alphabetical by first name
- Sort by "Email" → Shows alphabetical by email

### Test Filter Domain
- Select "reqres.in" → All users shown (all have this domain)
- Select different domains if available

### Test Filter Letter
- Select "G" → Shows users starting with G
- Select "J" → Shows users starting with J
- Select "E" → Shows users starting with E

### Test Pagination
- Page 1 loads with users
- Click "Next" → Page 2 loads different users
- Click "Previous" → Goes back to page 1
- Buttons disable when at boundaries

### Test Responsive
- Resize to 375px (mobile) → 1 column controls
- Resize to 768px (tablet) → 2 column controls
- Resize to 1440px (desktop) → 4 column controls

## Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project"
4. Select your repository
5. Click "Deploy"
6. Live at vercel.app URL

### Deploy to Netlify
1. Push code to GitHub
2. Go to [Netlify](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Set build: `npm run build`
6. Set publish: `.next`
7. Deploy!

## Technical Stack

| Tool | Purpose |
|------|---------|
| React 19+ | UI Framework |
| TypeScript | Type Safety |
| Next.js 16 | Framework |
| Tailwind CSS v4 | Styling |
| Fetch API | HTTP Requests |
| Lucide Icons | Icons/Spinner |

## Code Examples

### Filtering Example
\`\`\`typescript
// User types in search box
setSearchTerm("janet")

// Filter logic runs
const filtered = users.filter(user =>
  user.first_name.toLowerCase().includes("janet") ||
  user.last_name.toLowerCase().includes("janet") ||
  user.email.toLowerCase().includes("janet")
)
// Result: Shows Janet Weaver
\`\`\`

### Pagination Example
\`\`\`typescript
// User clicks Next
setCurrentPage(2)

// API is called with new page
const response = await fetch("https://reqres.in/api/users?page=2")

// New data loads
setUsers(data.data)
\`\`\`

## Troubleshooting

| Issue | Solution |
|-------|----------|
| No users showing | Check internet connection, verify API is accessible |
| Filters not working | Ensure users are loaded first, try refreshing |
| Slow performance | Clear browser cache, disable browser extensions |
| Mobile layout broken | Check browser zoom level, try incognito mode |
| Search not finding users | Search is case-insensitive, check exact names |

## Future Enhancements

- [ ] Add user detail modal
- [ ] Export data to CSV/JSON
- [ ] Save user preferences (sort, filters)
- [ ] Add real-time search debouncing
- [ ] Implement infinite scroll
- [ ] Add favorites/bookmarks
- [ ] User role filtering
- [ ] Advanced multi-filter combinations
- [ ] Dark mode toggle
- [ ] Keyboard shortcuts

## File Structure

\`\`\`
frontend/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Main app (User Directory)
│   └── globals.css          # Global styles
├── components/
│   └── user-table.tsx       # UserTable component
├── public/                  # Static assets
├── package.json             # Dependencies
└── tsconfig.json            # TypeScript config
\`\`\`

## Notes

- API returns 6 users per page, 12 total users across 2 pages
- Filters are applied client-side after fetching
- Pagination fetches new data from API
- All users in reqres API have "@reqres.in" email domain
- Avatar images are served from reqres.in

## Support & Resources

- [Reqres API Documentation](https://reqres.in)
- [React Docs](https://react.dev)
- [Next.js Docs](https://nextjs.org)
- [Tailwind CSS Docs](https://tailwindcss.com)

## Submission Checklist

- [x] React project with clean code
- [x] Fetches from reqres.in/api/users
- [x] Search functionality implemented
- [x] Sort functionality implemented
- [x] Filter functionality implemented
- [x] Pagination working
- [x] Loading spinner added
- [x] Mobile responsive
- [x] Error handling
- [x] README documentation
- [x] TypeScript types
- [x] Component structure
