export interface User {
  id: number
  name: string
  email: string
  phone: string
  role: "user" | "admin"
  createdAt: string
  updatedAt: string
}

export interface Package {
  id: number
  name: string
  speed: string
  price: number
  features: string[]
  popular?: boolean
  description?: string
}

export interface Subscription {
  id: number
  userId: number
  packageId: number
  package: Package
  status: "active" | "expired" | "suspended" | "cancelled"
  startDate: string
  endDate: string
  autoRenew: boolean
  createdAt: string
  updatedAt: string
}

export interface Payment {
  id: number
  userId: number
  subscriptionId: number
  amount: number
  method: "mpesa" | "card" | "bank"
  status: "pending" | "completed" | "failed" | "cancelled"
  reference: string
  transactionId?: string
  createdAt: string
  updatedAt: string
}

export interface AdminStats {
  totalUsers: number
  activeSubscriptions: number
  monthlyRevenue: number
  pendingIssues: number
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  error?: string
}
