"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Stamp } from "@/components/ui/stamp"
import { registerUser } from "@/lib/auth"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function RegisterPage() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [passwordConfirmation, setPasswordConfirmation] = useState("")
  const [errors, setErrors] = useState<Record<string, string[]>>({})
  const [pending, setPending] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setPending(true)
    setErrors({})

    try {
      await registerUser(email, password, passwordConfirmation)
      router.push("/login")
    } catch (err: unknown) {
      if (err && typeof err === "object" && "errors" in err) {
        setErrors((err as { errors: Record<string, string[]> }).errors)
      } else {
        setErrors({ email: ["An unexpected error occurred."] })
      }
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="w-full max-w-md">
      <div className="border-2 border-rule bg-paper p-6 sm:p-8">
        <div className="text-center mb-6">
          <Stamp className="mb-3">New Account</Stamp>
          <h1 className="font-heading text-2xl font-black text-ink">Register</h1>
          <p className="text-caption text-ink-light mt-2">
            Create your editor account to access the press room.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="text-label-caps text-ink-light block mb-1.5"
            >
              Email <span className="text-vermillion">*</span>
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="editor@simplecms.com"
              autoComplete="email"
              required
              aria-describedby={errors.email ? "email-error" : undefined}
              className={errors.email ? "border-vermillion" : ""}
            />
            {errors.email && (
              <p id="email-error" className="text-caption text-vermillion mt-1">
                {errors.email[0]}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="text-label-caps text-ink-light block mb-1.5"
            >
              Password <span className="text-vermillion">*</span>
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              required
              aria-describedby={errors.password ? "password-error" : undefined}
              className={errors.password ? "border-vermillion" : ""}
            />
            {errors.password && (
              <p id="password-error" className="text-caption text-vermillion mt-1">
                {errors.password[0]}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="password_confirmation"
              className="text-label-caps text-ink-light block mb-1.5"
            >
              Confirm Password <span className="text-vermillion">*</span>
            </label>
            <Input
              id="password_confirmation"
              type="password"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              required
            />
          </div>

          <div className="bg-paper-dark border border-rule-light p-3">
            <p className="text-caption text-ink-light">
              <strong className="font-ui text-label-caps">Note:</strong> New accounts are assigned the{" "}
              <span className="font-bold">Viewer</span> role by default. An admin must upgrade your role to publish content.
            </p>
          </div>

          <Button type="submit" variant="primary" className="w-full" disabled={pending}>
            {pending ? "Creating account..." : "Create Account"}
          </Button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-rule-light" />
          <span className="text-label-caps text-ink-light">or</span>
          <div className="flex-1 h-px bg-rule-light" />
        </div>

        <p className="text-center text-body-md text-ink-light">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-vermillion font-bold hover:underline no-underline"
          >
            Login here
          </Link>
        </p>
      </div>

      <div className="text-center mt-4">
        <Link
          href="/"
          className="text-caption text-ink-light hover:text-vermillion transition-colors no-underline"
        >
          &larr; Back to Dispatches
        </Link>
      </div>
    </div>
  )
}
