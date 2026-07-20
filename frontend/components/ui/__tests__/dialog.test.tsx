import { describe, it, expect, vi } from "vitest"
import { render, screen } from "@testing-library/react"
import userEvent from "@testing-library/user-event"

// Mock @base-ui/react/dialog to render inline (no portal) for testing
vi.mock("@base-ui/react/dialog", () => {
  const Root = ({ children }: { children: React.ReactNode }) => <>{children}</>
  const Trigger = ({ children }: { children: React.ReactNode }) => <>{children}</>
  const Portal = ({ children }: { children: React.ReactNode }) => <>{children}</>
  const Popup = ({ children, className, ...props }: { children: React.ReactNode; className?: string; [key: string]: unknown }) => <div className={className} {...props}>{children}</div>
  const Backdrop = ({ className, ...props }: { className?: string; [key: string]: unknown }) => <div className={className} {...props} />
  const Close = ({ children, onClick, className, ...props }: { children?: React.ReactNode; onClick?: () => void; className?: string; [key: string]: unknown }) => (
    <button className={className} onClick={onClick} {...props}>{children}</button>
  )
  const Title = ({ children, className, ...props }: { children?: React.ReactNode; className?: string; [key: string]: unknown }) => <h2 className={className} {...props}>{children}</h2>
  const Description = ({ children, className, ...props }: { children?: React.ReactNode; className?: string; [key: string]: unknown }) => <p className={className} {...props}>{children}</p>

  return {
    Dialog: { Root, Trigger, Portal, Popup, Backdrop, Close, Title, Description },
    DialogTrigger: Trigger,
    DialogPortal: Portal,
    DialogOverlay: Backdrop,
    DialogContent: Popup,
    DialogTitle: Title,
    DialogDescription: Description,
    DialogClose: Close,
  }
})

import { Dialog, DeleteDialogContent } from "@/components/ui/dialog"

function renderDeleteDialog(props: Partial<React.ComponentProps<typeof DeleteDialogContent>> = {}) {
  return render(
    <Dialog>
      <DeleteDialogContent
        postTitle="Test Post"
        onConfirm={() => {}}
        {...props}
      />
    </Dialog>
  )
}

describe("DeleteDialogContent", () => {
  it("renders WARNING stamp", () => {
    renderDeleteDialog()
    expect(screen.getByText("WARNING")).toBeInTheDocument()
  })

  it("renders the post title", () => {
    renderDeleteDialog({ postTitle: "My Post Title" })
    expect(screen.getByText("My Post Title")).toBeInTheDocument()
  })

  it("renders the warning message", () => {
    renderDeleteDialog()
    expect(screen.getByText(/This action cannot be undone/)).toBeInTheDocument()
  })

  it("renders Cancel and Delete buttons", () => {
    renderDeleteDialog()
    expect(screen.getByText("Cancel")).toBeInTheDocument()
    expect(screen.getByText("Delete")).toBeInTheDocument()
  })

  it("calls onConfirm when Delete is clicked", async () => {
    const user = userEvent.setup()
    const onConfirm = vi.fn()
    renderDeleteDialog({ onConfirm })
    await user.click(screen.getByText("Delete"))
    expect(onConfirm).toHaveBeenCalledOnce()
  })

  it("calls onCancel when Cancel is clicked", async () => {
    const user = userEvent.setup()
    const onCancel = vi.fn()
    renderDeleteDialog({ onCancel })
    await user.click(screen.getByText("Cancel"))
    expect(onCancel).toHaveBeenCalledOnce()
  })

  it("renders Delete Post heading", () => {
    renderDeleteDialog()
    expect(screen.getByText("Delete Post")).toBeInTheDocument()
  })
})
