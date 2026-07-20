import { describe, it, expect, vi, beforeEach } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"
import { ImageUpload } from "@/components/image-upload"

describe("ImageUpload", () => {
  beforeEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllEnvs()
  })

  it("renders the Featured Image label", () => {
    render(<ImageUpload onFileChange={() => {}} />)
    expect(screen.getByText("Featured Image")).toBeInTheDocument()
  })

  it("renders the drop zone placeholder", () => {
    render(<ImageUpload onFileChange={() => {}} />)
    expect(screen.getByText("Click to browse or drag and drop an image")).toBeInTheDocument()
  })

  it("renders a hidden file input with correct accept types", () => {
    render(<ImageUpload onFileChange={() => {}} />)
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    expect(input).toBeInTheDocument()
    expect(input.className).toContain("hidden")
    expect(input.accept).toContain("image/jpeg")
    expect(input.accept).toContain("image/png")
    expect(input.accept).toContain("image/webp")
  })

  it("shows error message when error prop is set", () => {
    render(<ImageUpload onFileChange={() => {}} error="File is too large" />)
    const error = screen.getByText("File is too large")
    expect(error).toBeInTheDocument()
    expect(error.className).toContain("vermillion")
  })

  it("shows no error message when error prop is not set", () => {
    render(<ImageUpload onFileChange={() => {}} />)
    expect(screen.queryByText("File is too large")).not.toBeInTheDocument()
  })

  it("triggers file input click when drop zone is clicked", async () => {
    const user = userEvent.setup()
    render(<ImageUpload onFileChange={() => {}} />)
    const input = document.querySelector('input[type="file"]') as HTMLInputElement
    const clickSpy = vi.spyOn(input, "click")
    await user.click(screen.getByText("Click to browse or drag and drop an image"))
    expect(clickSpy).toHaveBeenCalled()
  })

  it("renders Remove button only after file selection", () => {
    render(<ImageUpload onFileChange={() => {}} />)
    expect(screen.queryByText("Remove")).not.toBeInTheDocument()
  })
})
