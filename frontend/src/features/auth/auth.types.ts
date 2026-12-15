export interface User {
  id: string
  userName: string
  email: string
}

export interface LoginInput {
  email: string
  password: string
}

export interface RegisterInput extends LoginInput {
  userName: string
}

export interface AuthResponse {
  message: string
  user: User
}
