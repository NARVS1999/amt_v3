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
        u.id === user.id ? { ...u, role: newRole as "admin" | "viewer" } : u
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
    return <div className="text-body-md text-ink-light">Loading users...</div>
  }

  if (error && users.length === 0) {
    return <div className="text-body-md text-vermillion">{error}</div>
  }

  const totalUsers = users.length
  const adminCount = users.filter((u) => u.role === "admin").length
  const viewerCount = users.filter((u) => u.role === "viewer").length

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-2xl font-black text-ink">User Management</h1>
        <p className="text-caption text-ink-light mt-1">Manage user accounts and assign roles.</p>
      </div>

      {error && (
        <div className="text-body-md text-vermillion mb-4">{error}</div>
      )}

      <div className="grid grid-cols-3 gap-4 mb-6">
        <StatCard label="Total Users" value={totalUsers} />
        <StatCard label="Admins" value={adminCount} />
        <StatCard label="Viewers" value={viewerCount} />
      </div>

      <div className="border border-rule-light bg-paper overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-paper-dark border-b-2 border-rule">
                <th className="text-label-caps text-ink-light text-left px-4 py-3">Email</th>
                <th className="text-label-caps text-ink-light text-left px-4 py-3">Role</th>
                <th className="text-label-caps text-ink-light text-left px-4 py-3">Joined</th>
                {currentUser?.role === "admin" && <th className="text-label-caps text-ink-light text-left px-4 py-3">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {users.map((user) => {
                const isCurrentUser = currentUser?.id === user.id
                return (
                  <tr key={user.id} className="border-b border-rule-light hover:bg-paper-dark transition-colors">
                    <td className="px-4 py-3 text-body-md text-ink font-semibold">
                      {user.email}
                      {isCurrentUser && (
                        <span className="text-caption text-ink-light italic ml-2">Current user</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      {isCurrentUser ? (
                        <RoleBadge role={user.role} />
                      ) : (
                        currentUser?.role === "admin" ? (
                          <select
                            value={user.role}
                            onChange={(e) => handleRoleChange(user, e.target.value)}
                            className="text-body-md bg-paper border border-rule-light rounded-sm px-2 py-1 text-ink cursor-pointer focus:outline-none focus:border-vermillion"
                          >
                            <option value="admin">Admin</option>
                            <option value="viewer">Viewer</option>
                          </select>
                        ) : (
                          <RoleBadge role={user.role} />
                        )
                      )}
                    </td>
                    <td className="px-4 py-3 text-caption text-ink-light">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>
                    {currentUser?.role === "admin" && (
                      <td className="px-4 py-3">
                        {isCurrentUser ? (
                          <span className="text-caption text-ink-light italic">Current user</span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleRoleChange(user, user.role === "admin" ? "viewer" : "admin")}
                            className="text-label-caps text-vermillion hover:underline"
                          >
                            Change Role
                          </button>
                        )}
                      </td>
                    )}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-6 border border-rule-light bg-paper-dark p-4">
        <div className="flex items-start gap-3">
          <svg className="h-5 w-5 text-vermillion flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 className="text-label-caps text-ink mb-1">About Roles</h3>
            <ul className="text-caption text-ink-light space-y-1">
              <li><strong className="font-ui">Admin:</strong> Can create, edit, delete, and publish posts. Can manage users.</li>
              <li><strong className="font-ui">Viewer:</strong> Can view the admin dashboard but cannot modify content or manage users.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="border border-rule-light rounded-sm p-4 bg-paper">
      <p className="text-label-caps text-ink-light mb-1">{label}</p>
      <p className="font-heading text-display-sm font-bold text-ink">{value}</p>
    </div>
  )
}

function RoleBadge({ role }: { role: "admin" | "viewer" }) {
  if (role === "admin") {
    return (
      <span className="inline-block text-label-caps text-paper bg-ink px-2 py-0.5 rounded-sm">
        Admin
      </span>
    )
  }

  return (
    <span className="inline-block text-label-caps text-ink-light bg-paper-dark border border-rule-light px-2 py-0.5 rounded-sm">
      Viewer
    </span>
  )
}
