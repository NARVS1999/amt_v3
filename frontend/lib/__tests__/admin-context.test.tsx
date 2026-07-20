import { describe, it, expect } from "vitest"
import { render, screen } from "@testing-library/react"
import { AdminContext, useAdminUser } from "@/lib/admin-context"

function TestConsumer() {
  const user = useAdminUser()
  return <div>{user ? user.email : "no user"}</div>
}

describe("AdminContext", () => {
  it("provides user to children", () => {
    render(
      <AdminContext value={{ user: { id: 1, email: "admin@test.com", role: "admin", created_at: "2026-01-01" } }}>
        <TestConsumer />
      </AdminContext>
    )
    expect(screen.getByText("admin@test.com")).toBeInTheDocument()
  })

  it("provides null user when context value has null user", () => {
    render(
      <AdminContext value={{ user: null }}>
        <TestConsumer />
      </AdminContext>
    )
    expect(screen.getByText("no user")).toBeInTheDocument()
  })

  it("returns null when used outside provider", () => {
    render(<TestConsumer />)
    expect(screen.getByText("no user")).toBeInTheDocument()
  })

  it("provides viewer user correctly", () => {
    render(
      <AdminContext value={{ user: { id: 2, email: "viewer@test.com", role: "viewer", created_at: "2026-01-01" } }}>
        <TestConsumer />
      </AdminContext>
    )
    expect(screen.getByText("viewer@test.com")).toBeInTheDocument()
  })
})
