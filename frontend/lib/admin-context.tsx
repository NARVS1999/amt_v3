"use client"

import { createContext, useContext } from "react"
import type { User } from "@/lib/auth"

interface AdminContextValue {
  user: User | null
}

const AdminContext = createContext<AdminContextValue>({ user: null })

export function useAdminUser(): User | null {
  return useContext(AdminContext).user
}

export { AdminContext }
