"use client"

import { fetchUser } from "@/lib/auth"
import { fetchUsers, updateUserRole, type User } from "@/lib/api"
import { useEffect, useState } from "react"

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  useEffect(() => {
    let cancelled = false

    async function load() {
      try {
        const user = await fetchUser()
        if (!cancelled) setCurrentUser(user)
      } catch {
        if (!cancelled) {
          setError("Not authenticated.")
          setLoading(false)
        }
        return
      }

      try {
        const res = await fetchUsers()
        if (!cancelled) setUsers(res.data)
      } catch {
        if (!cancelled) setError("Failed to load users.")
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    load()
    return () => { cancelled = true }
  }, [])

  async function handleRoleChange(user: User, newRole: string) {
    if (newRole !== "admin" && newRole !== "viewer") return

    const previous = users
    setUsers((prev) =>
      prev.map((u) =>
        u.id === user.id ? { ...u, role: newRole } : u
      )
    )
    setError(null)

    try {
      await updateUserRole(user.id, newRole)
    } catch (err: unknown) {
      setUsers(previous)
      if (err && typeof err === "object" && "errors" in err) {
        const apiErr = err as { errors: Record<string, string[]> }
        const msg = apiErr.errors?.role?.[0] || "Failed to update role."
        setError(msg)
      } else {
        setError("Failed to update role.")
      }
    }
  }

  if (loading) {
    return <div className="font-serif text-body-md text-ink-light">Loading press corps...</div>
  }

  if (error && users.length === 0) {
    return <div className="font-serif text-body-md text-vermillion">{error}</div>
  }

  const totalUsers = users.length
  const adminCount = users.filter((u) => u.role === "admin").length
  const viewerCount = users.filter((u) => u.role === "viewer").length

  return (
    <div>
      <h1 className="font-heading text-display-md font-bold text-ink mb-8">Press Corps</h1>

      {error && (
        <div className="font-serif text-body-md text-vermillion mb-4">{error}</div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-8">
        <StatCard label="Total" value={totalUsers} />
        <StatCard label="Admins" value={adminCount} />
        <StatCard label="Viewers" value={viewerCount} />
      </div>

      <div className="hidden md:block">
        <table className="w-full border-collapse font-serif text-body-md">
          <thead>
            <tr className="bg-paper-dark border-b-2 border-rule">
              <th className="font-ui text-label-caps text-ink-light text-left px-4 py-3">Email</th>
              <th className="font-ui text-label-caps text-ink-light text-left px-4 py-3">Role</th>
              <th className="font-ui text-label-caps text-ink-light text-left px-4 py-3">Joined</th>
              {currentUser?.role === "admin" && <th className="font-ui text-label-caps text-ink-light text-left px-4 py-3">Change Role</th>}
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="border-b border-rule-light hover:bg-paper-dark transition-colors">
                <td className="px-4 py-3 text-ink">{user.email}</td>
                <td className="px-4 py-3"><RoleBadge role={user.role} /></td>
                <td className="px-4 py-3 text-ink-light">
                  {new Date(user.created_at).toLocaleDateString()}
                </td>
                {currentUser?.role === "admin" && (
                  <td className="px-4 py-3">
                    <select
                      value={user.role}
                      onChange={(e) => handleRoleChange(user, e.target.value)}
                      className="font-serif text-body-md bg-paper border border-rule-light rounded-sm px-2 py-1 text-ink cursor-pointer focus:outline-none focus:border-vermillion"
                    >
                      <option value="admin">Admin</option>
                      <option value="viewer">Viewer</option>
                    </select>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="md:hidden space-y-3">
        {users.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            currentUser={currentUser}
            onRoleChange={handleRoleChange}
          />
        ))}
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-rule-light rounded-sm p-4 bg-paper">
      <p className="font-ui text-label-caps text-ink-light mb-1">{label}</p>
      <p className="font-heading text-display-sm font-bold text-ink">{value}</p>
    </div>
  )
}

function RoleBadge({ role }: { role: "admin" | "viewer" }) {
  if (role === "admin") {
    return (
      <span className="inline-block font-ui text-label-caps text-paper bg-ink px-2 py-0.5 rounded-sm">
        Admin
      </span>
    )
  }

  return (
    <span className="inline-block font-ui text-label-caps text-ink-light bg-paper-dark border border-rule-light px-2 py-0.5 rounded-sm">
      Viewer
    </span>
  )
}

function UserCard({
  user,
  currentUser,
  onRoleChange,
}: {
  user: User
  currentUser: User | null
  onRoleChange: (user: User, role: string) => void
}) {
  const isAdmin = currentUser?.role === "admin"

  return (
    <div className="border border-rule-light rounded-sm p-4 bg-paper space-y-2">
      <p className="font-serif text-body-md text-ink font-bold">{user.email}</p>
      <div className="flex items-center gap-2">
        <RoleBadge role={user.role} />
        <span className="font-ui text-caption text-ink-light">
          {new Date(user.created_at).toLocaleDateString()}
        </span>
      </div>
      {isAdmin && (
        <div className="flex gap-2">
          <select
            value={user.role}
            onChange={(e) => onRoleChange(user, e.target.value)}
            className="font-serif text-body-md bg-paper border border-rule-light rounded-sm px-2 py-1 text-ink cursor-pointer focus:outline-none focus:border-vermillion"
          >
            <option value="admin">Admin</option>
            <option value="viewer">Viewer</option>
          </select>
        </div>
      )}
    </div>
  )
}
