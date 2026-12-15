import { createContext, type Dispatch, type SetStateAction } from "react"
import type { User } from "../features/auth/auth.types"

interface AuthContextValue {
  user: User | null
  setUser: Dispatch<SetStateAction<User | null>>
  loading: boolean
  setLoading: Dispatch<SetStateAction<boolean>>
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)
