"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import UserTable from "@/components/user-table"
import { Loader2 } from "lucide-react"

interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  avatar: string
}

const MOCK_USERS: User[] = [
  {
    id: 1,
    email: "george.bluth@reqres.in",
    first_name: "George",
    last_name: "Bluth",
    avatar: "https://reqres.in/img/faces/1-image.jpg",
  },
  {
    id: 2,
    email: "janet.weaver@reqres.in",
    first_name: "Janet",
    last_name: "Weaver",
    avatar: "https://reqres.in/img/faces/2-image.jpg",
  },
  {
    id: 3,
    email: "emma.wong@reqres.in",
    first_name: "Emma",
    last_name: "Wong",
    avatar: "https://reqres.in/img/faces/3-image.jpg",
  },
  {
    id: 4,
    email: "eve.holt@reqres.in",
    first_name: "Eve",
    last_name: "Holt",
    avatar: "https://reqres.in/img/faces/4-image.jpg",
  },
  {
    id: 5,
    email: "charles.morris@reqres.in",
    first_name: "Charles",
    last_name: "Morris",
    avatar: "https://reqres.in/img/faces/5-image.jpg",
  },
  {
    id: 6,
    email: "tracey.ramos@reqres.in",
    first_name: "Tracey",
    last_name: "Ramos",
    avatar: "https://reqres.in/img/faces/6-image.jpg",
  },
]

const ITEMS_PER_PAGE = 3

export default function Home() {
  const [filteredUsers, setFilteredUsers] = useState<User[]>(MOCK_USERS)
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [sortBy, setSortBy] = useState<"firstName" | "email">("firstName")
  const [filterDomain, setFilterDomain] = useState<string>("")
  const [filterLetter, setFilterLetter] = useState<string>("")

  useEffect(() => {
    setLoading(true)
    const timer = setTimeout(() => {
      setLoading(false)
      setCurrentPage(1)
    }, 300)
    return () => clearTimeout(timer)
  }, [searchTerm, filterDomain, filterLetter, sortBy])

  useEffect(() => {
    let result = [...MOCK_USERS]

    // Search filter
    if (searchTerm) {
      result = result.filter(
        (user) =>
          user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Domain filter
    if (filterDomain) {
      result = result.filter((user) => user.email.includes(`@${filterDomain}`))
    }

    // First letter filter
    if (filterLetter) {
      result = result.filter((user) => user.first_name.toLowerCase().startsWith(filterLetter.toLowerCase()))
    }

    // Sort
    result.sort((a, b) => {
      if (sortBy === "firstName") {
        return a.first_name.localeCompare(b.first_name)
      } else {
        return a.email.localeCompare(b.email)
      }
    })

    setFilteredUsers(result)
  }, [searchTerm, sortBy, filterDomain, filterLetter])

  // Extract unique domains and first letters
  const uniqueDomains = Array.from(new Set(MOCK_USERS.map((u) => u.email.split("@")[1]))).sort()
  const uniqueLetters = Array.from(new Set(MOCK_USERS.map((u) => u.first_name[0].toUpperCase()))).sort()

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / ITEMS_PER_PAGE)
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-slate-50 to-background dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent mb-2">
              User Directory
            </h1>
            <p className="text-muted-foreground">Browse, search, and filter through our user collection</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <Card className="border-2 border-primary/20 shadow-lg">
          <CardHeader className="bg-gradient-to-r from-primary/5 via-secondary/5 to-accent/5 border-b border-primary/10">
            <CardTitle className="text-2xl">User Directory Table</CardTitle>
            <CardDescription>
              Manage and filter users with advanced search, sort, and filter capabilities
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6 pt-6">
            {/* Controls Section */}
            <div className="bg-gradient-to-br from-muted/30 to-muted/10 rounded-lg p-6 border border-primary/10">
              <h3 className="font-semibold mb-4 flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-primary"></span>
                Controls
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Search */}
                <div>
                  <label className="text-sm font-semibold mb-2 block text-primary">Search by Name/Email</label>
                  <input
                    type="text"
                    placeholder="George, janet.weaver..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-primary/30 rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  />
                </div>

                {/* Sort */}
                <div>
                  <label className="text-sm font-semibold mb-2 block text-secondary">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as "firstName" | "email")}
                    className="w-full px-4 py-2 border-2 border-secondary/30 rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent transition-all"
                  >
                    <option value="firstName">First Name</option>
                    <option value="email">Email</option>
                  </select>
                </div>

                {/* Filter by Domain */}
                <div>
                  <label className="text-sm font-semibold mb-2 block text-accent">Email Domain</label>
                  <select
                    value={filterDomain}
                    onChange={(e) => setFilterDomain(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-accent/30 rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all"
                  >
                    <option value="">All Domains</option>
                    {uniqueDomains.map((domain) => (
                      <option key={domain} value={domain}>
                        {domain}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Filter by First Letter */}
                <div>
                  <label className="text-sm font-semibold mb-2 block text-warning">First Letter</label>
                  <select
                    value={filterLetter}
                    onChange={(e) => setFilterLetter(e.target.value)}
                    className="w-full px-4 py-2 border-2 border-warning/30 rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-warning focus:border-transparent transition-all"
                  >
                    <option value="">All Letters</option>
                    {uniqueLetters.map((letter) => (
                      <option key={letter} value={letter}>
                        {letter}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Results Counter */}
            <div className="flex items-center justify-between p-4 bg-gradient-to-r from-success/10 to-warning/10 rounded-lg border border-success/20">
              <span className="text-sm font-semibold text-foreground">
                Showing <span className="text-primary font-bold">{paginatedUsers.length}</span> of{" "}
                <span className="text-secondary font-bold">{filteredUsers.length}</span> users
                {searchTerm || filterDomain || filterLetter ? (
                  <span className="text-accent ml-2">(filtered from {MOCK_USERS.length} total)</span>
                ) : null}
              </span>
            </div>

            {/* Loading State */}
            {loading && (
              <div className="flex items-center justify-center py-12">
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="w-8 h-8 text-primary animate-spin" />
                  <p className="text-muted-foreground">Applying filters...</p>
                </div>
              </div>
            )}

            {/* Table */}
            {!loading && paginatedUsers.length > 0 && <UserTable users={paginatedUsers} />}

            {/* No Results */}
            {!loading && paginatedUsers.length === 0 && (
              <div className="text-center py-12 bg-muted/20 rounded-lg">
                <p className="text-muted-foreground mb-2 font-semibold">No users found</p>
                <p className="text-sm text-muted-foreground">Try adjusting your search or filter criteria</p>
              </div>
            )}

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <div className="flex items-center justify-between gap-4 pt-4 border-t border-primary/10">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-6 py-2 border-2 border-primary rounded-lg bg-gradient-to-r from-primary/10 to-primary/5 hover:from-primary/20 hover:to-primary/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold text-primary"
                >
                  ← Previous
                </button>
                <div className="flex items-center gap-2">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-10 h-10 rounded-lg font-semibold transition-all ${
                        currentPage === page
                          ? "bg-gradient-to-br from-primary to-secondary text-white"
                          : "border border-border hover:border-primary bg-muted/50"
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-6 py-2 border-2 border-secondary rounded-lg bg-gradient-to-r from-secondary/10 to-secondary/5 hover:from-secondary/20 hover:to-secondary/10 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-semibold text-secondary"
                >
                  Next →
                </button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Total Users</p>
                <p className="text-3xl font-bold text-primary">{MOCK_USERS.length}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-secondary/20 bg-gradient-to-br from-secondary/5 to-transparent">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Visible Users</p>
                <p className="text-3xl font-bold text-secondary">{filteredUsers.length}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-accent/20 bg-gradient-to-br from-accent/5 to-transparent">
            <CardContent className="pt-6">
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-2">Current Page</p>
                <p className="text-3xl font-bold text-accent">{currentPage}</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-primary/10 bg-card/50 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-sm font-semibold text-primary">Frontend Assignment</p>
            <p className="text-xs text-muted-foreground mt-1">User Directory with Search, Sort, Filter & Pagination</p>
            <p className="text-xs text-muted-foreground mt-2">Built with React, TypeScript, and Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
