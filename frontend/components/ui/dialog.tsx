"use client"

import * as React from "react"
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog"
import { cn } from "@/lib/utils"
import { Stamp } from "@/components/ui/stamp"

const Dialog = DialogPrimitive.Root

const DialogTrigger = DialogPrimitive.Trigger

const DialogPortal = DialogPrimitive.Portal

const DialogClose = DialogPrimitive.Close

const DialogOverlay = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Backdrop>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Backdrop>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Backdrop
    ref={ref}
    className={cn(
      "fixed inset-0 z-50 bg-ink/50",
      className
    )}
    {...props}
  />
))
DialogOverlay.displayName = "DialogOverlay"

const DialogContent = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Popup>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Popup>
>(({ className, children, ...props }, ref) => (
  <DialogPortal>
    <DialogOverlay />
    <DialogPrimitive.Popup
      ref={ref}
      className={cn(
        "fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 border-2 border-rule bg-paper p-6 shadow-lg sm:p-8",
        className
      )}
      {...props}
    >
      {children}
    </DialogPrimitive.Popup>
  </DialogPortal>
))
DialogContent.displayName = "DialogContent"

const DialogTitle = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Title
    ref={ref}
    className={cn("text-display-sm mb-3", className)}
    {...props}
  />
))
DialogTitle.displayName = "DialogTitle"

const DialogDescription = React.forwardRef<
  React.ComponentRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => (
  <DialogPrimitive.Description
    ref={ref}
    className={cn("text-body-md text-ink-light mb-6", className)}
    {...props}
  />
))
DialogDescription.displayName = "DialogDescription"

interface DeleteDialogContentProps {
  postTitle: string
  onConfirm: () => void
  onCancel?: () => void
}

const DeleteDialogContent = React.forwardRef<
  HTMLDivElement,
  DeleteDialogContentProps & React.HTMLAttributes<HTMLDivElement>
>(({ postTitle, onConfirm, onCancel, className, ...props }, ref) => (
  <DialogContent ref={ref} className={className} {...props}>
    <div className="mb-4">
      <Stamp>WARNING</Stamp>
    </div>
    <DialogTitle>Delete Post</DialogTitle>
    <p className="text-display-sm text-vermillion mb-4">{postTitle}</p>
    <DialogDescription>
      This action cannot be undone. The post and its featured image will be permanently removed.
    </DialogDescription>
    <div className="flex justify-end gap-3">
      <DialogClose
        className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-label-caps transition-[colors,background,border-color] duration-200 rounded-sm bg-transparent text-ink border border-rule-light hover:bg-paper-dark hover:border-ink h-10 px-6 py-2"
        onClick={onCancel}
      >
        Cancel
      </DialogClose>
      <button
        className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-label-caps transition-[colors,background,border-color] duration-200 rounded-sm bg-vermillion text-white border border-vermillion hover:bg-vermillion-dark hover:border-vermillion-dark h-10 px-6 py-2"
        onClick={onConfirm}
      >
        Delete
      </button>
    </div>
  </DialogContent>
))
DeleteDialogContent.displayName = "DeleteDialogContent"

export {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTrigger,
  DialogClose,
  DialogContent,
  DialogTitle,
  DialogDescription,
  DeleteDialogContent,
}
