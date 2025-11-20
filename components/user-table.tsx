interface User {
  id: number
  email: string
  first_name: string
  last_name: string
  avatar: string
}

interface UserTableProps {
  users: User[]
}

export default function UserTable({ users }: UserTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b-2 border-primary/20 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10">
            <th className="px-4 py-4 text-left font-bold text-primary">Avatar</th>
            <th className="px-4 py-4 text-left font-bold text-secondary">First Name</th>
            <th className="px-4 py-4 text-left font-bold text-accent">Last Name</th>
            <th className="px-4 py-4 text-left font-bold text-warning">Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user, idx) => (
            <tr
              key={user.id}
              className="border-b border-border hover:bg-gradient-to-r hover:from-primary/5 hover:via-secondary/5 hover:to-accent/5 transition-colors"
            >
              <td className="px-4 py-4">
                <img
                  src={user.avatar || "/placeholder.svg"}
                  alt={user.first_name}
                  className="w-12 h-12 rounded-full border-2 border-primary/20 shadow-md hover:shadow-lg transition-shadow"
                />
              </td>
              <td className="px-4 py-4 font-semibold text-foreground">{user.first_name}</td>
              <td className="px-4 py-4 text-foreground">{user.last_name}</td>
              <td className="px-4 py-4">
                <span className="px-3 py-1 rounded-full bg-gradient-to-r from-primary/20 to-secondary/20 text-primary font-medium text-xs">
                  {user.email}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
