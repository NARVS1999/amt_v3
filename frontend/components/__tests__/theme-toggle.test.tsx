import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { useTheme } from "next-themes"
import { ThemeToggle } from "@/components/theme-toggle"

vi.mock("next-themes", () => ({
  useTheme: vi.fn(() => ({
    theme: "light",
    setTheme: vi.fn(),
    resolvedTheme: "light",
    themes: ["light", "dark"],
    systemTheme: "light",
  })),
}))

describe("ThemeToggle", () => {
  it("renders the toggle button", () => {
    render(<ThemeToggle />)
    const button = screen.getByRole("button")
    expect(button).toBeInTheDocument()
  })

  it("toggles theme on click", async () => {
    const setTheme = vi.fn()
    vi.mocked(useTheme).mockReturnValue({
      theme: "light",
      setTheme,
      resolvedTheme: "light",
      themes: ["light", "dark"],
      systemTheme: "light",
    })

    const user = userEvent.setup()
    render(<ThemeToggle />)
    const button = screen.getByRole("button")
    await user.click(button)
    expect(setTheme).toHaveBeenCalledWith("dark")
  })
})
