"use client"

import { useState, useEffect, useMemo } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  avatar: string
}

export default function FrontendSection() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterDomain, setFilterDomain] = useState<string>("")
  const [sortBy, setSortBy] = useState<"name" | "email">("name")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 5

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true)
        const response = await fetch("https://reqres.in/api/users?page=1&per_page=12")
        const data = await response.json()
        setUsers(data.data || [])
      } catch (error) {
        console.error("Error fetching users:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchUsers()
  }, [])

  // Filter and sort users
  const filteredUsers = useMemo(() => {
    let filtered = users

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(
        (user) =>
          user.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          user.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    // Domain filter
    if (filterDomain) {
      filtered = filtered.filter((user) => user.email.endsWith(`@${filterDomain}`))
    }

    // Sort
    if (sortBy === "name") {
      filtered.sort((a, b) => `${a.first_name} ${a.last_name}`.localeCompare(`${b.first_name} ${b.last_name}`))
    } else {
      filtered.sort((a, b) => a.email.localeCompare(b.email))
    }

    return filtered
  }, [users, searchTerm, filterDomain, sortBy])

  // Pagination
  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)
  const paginatedUsers = filteredUsers.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage)

  const domains = [...new Set(users.map((u) => u.email.split("@")[1]))].sort()

  return (
    <div className="space-y-6">
      <Card className="border-accent/20 overflow-hidden">
        <div className="h-1 bg-gradient-to-r from-accent to-secondary"></div>
        <CardHeader>
          <CardTitle>Part 2: Frontend Task</CardTitle>
          <CardDescription>User Directory Table with Advanced Features</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-accent/5 border border-accent/20 rounded-lg p-4">
              <h4 className="font-semibold text-accent mb-2">Search</h4>
              <p className="text-xs text-muted-foreground">Filter by name or email</p>
            </div>
            <div className="bg-secondary/5 border border-secondary/20 rounded-lg p-4">
              <h4 className="font-semibold text-secondary mb-2">Sort</h4>
              <p className="text-xs text-muted-foreground">By first name or email</p>
            </div>
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
              <h4 className="font-semibold text-primary mb-2">Filter</h4>
              <p className="text-xs text-muted-foreground">By email domain</p>
            </div>
            <div className="bg-success/5 border border-success/20 rounded-lg p-4">
              <h4 className="font-semibold text-success mb-2">Pagination</h4>
              <p className="text-xs text-muted-foreground">5 users per page</p>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            <Input
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value)
                setCurrentPage(1)
              }}
              className="bg-input/50 border-accent/30 focus:border-accent"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-muted-foreground mb-2 block">Sort By</label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as "name" | "email")}
                  className="w-full px-3 py-2 rounded-md border border-accent/30 bg-input/50 text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="name">First Name</option>
                  <option value="email">Email</option>
                </select>
              </div>

              <div>
                <label className="text-xs text-muted-foreground mb-2 block">Filter Domain</label>
                <select
                  value={filterDomain}
                  onChange={(e) => {
                    setFilterDomain(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="w-full px-3 py-2 rounded-md border border-accent/30 bg-input/50 text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="">All Domains</option>
                  {domains.map((domain) => (
                    <option key={domain} value={domain}>
                      {domain}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Table */}
          {loading ? (
            <div className="flex justify-center items-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-accent"></div>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-card/50">
                      <th className="text-left py-3 px-4 font-semibold text-sm text-accent">Name</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-accent">Email</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-accent">Domain</th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-accent">Avatar</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedUsers.map((user) => (
                      <tr key={user.id} className="border-b border-border hover:bg-card/50 transition-colors">
                        <td className="py-3 px-4 text-sm">
                          {user.first_name} {user.last_name}
                        </td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{user.email}</td>
                        <td className="py-3 px-4 text-sm">
                          <Badge variant="outline" className="bg-secondary/10 border-secondary/30 text-secondary">
                            {user.email.split("@")[1]}
                          </Badge>
                        </td>
                        <td className="py-3 px-4 text-sm">
                          <img
                            src={user.avatar || "/placeholder.svg"}
                            alt={`${user.first_name} ${user.last_name}`}
                            className="h-8 w-8 rounded-full"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Pagination */}
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">
                  Showing {paginatedUsers.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0} to{" "}
                  {Math.min(currentPage * itemsPerPage, filteredUsers.length)} of {filteredUsers.length}
                </div>
                <div className="flex gap-2">
                  <Button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    variant="outline"
                    size="sm"
                    className="border-accent/30 hover:bg-accent/10"
                  >
                    Previous
                  </Button>
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                      <Button
                        key={page}
                        onClick={() => setCurrentPage(page)}
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        className={
                          currentPage === page ? "bg-accent hover:bg-accent/90" : "border-accent/30 hover:bg-accent/10"
                        }
                      >
                        {page}
                      </Button>
                    ))}
                  </div>
                  <Button
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    variant="outline"
                    size="sm"
                    className="border-accent/30 hover:bg-accent/10"
                  >
                    Next
                  </Button>
                </div>
              </div>

              <div className="text-xs text-muted-foreground text-center py-3">Data fetched from reqres.in API</div>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
