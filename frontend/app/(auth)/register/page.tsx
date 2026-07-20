"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
    <div className="w-full max-w-sm">
      <h1 className="font-heading text-display-sm font-bold text-ink mb-1">
        New Account
      </h1>
      <p className="font-serif text-body-md text-ink-light mb-8">
        Join the press room
      </p>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        <div>
          <label
            htmlFor="email"
            className="font-ui text-label-caps text-ink block mb-1.5"
          >
            Email <span className="text-vermillion">*</span>
          </label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            required
            aria-describedby={errors.email ? "email-error" : undefined}
            className={errors.email ? "border-vermillion" : ""}
          />
          {errors.email && (
            <p id="email-error" className="font-ui text-caption text-vermillion mt-1">
              {errors.email[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password"
            className="font-ui text-label-caps text-ink block mb-1.5"
          >
            Password <span className="text-vermillion">*</span>
          </label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Min. 8 characters"
            autoComplete="new-password"
            required
            aria-describedby={errors.password ? "password-error" : undefined}
            className={errors.password ? "border-vermillion" : ""}
          />
          {errors.password && (
            <p id="password-error" className="font-ui text-caption text-vermillion mt-1">
              {errors.password[0]}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="password_confirmation"
            className="font-ui text-label-caps text-ink block mb-1.5"
          >
            Confirm Password <span className="text-vermillion">*</span>
          </label>
          <Input
            id="password_confirmation"
            type="password"
            value={passwordConfirmation}
            onChange={(e) => setPasswordConfirmation(e.target.value)}
            placeholder="Re-enter password"
            autoComplete="new-password"
            required
          />
        </div>

        <Button type="submit" variant="primary" className="w-full" disabled={pending}>
          {pending ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <p className="font-serif text-body-md text-ink-light mt-6 text-center">
        Already registered?{" "}
        <Link
          href="/login"
          className="font-ui text-label-caps text-vermillion hover:text-vermillion-dark no-underline"
        >
          Sign In
        </Link>
      </p>
    </div>
  )
}
