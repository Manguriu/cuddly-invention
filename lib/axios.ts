import axios from "axios"

// Create axios instance with base configuration
export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // Get token from localStorage (in a real app, use more secure storage)
    const user = localStorage.getItem("user")
    if (user) {
      const userData = JSON.parse(user)
      config.headers.Authorization = `Bearer ${userData.token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  },
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem("user")
      window.location.href = "/login"
    }
    return Promise.reject(error)
  },
)

// API endpoints
export const endpoints = {
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
  },
  packages: {
    list: "/packages",
    subscribe: "/packages/subscribe",
  },
  subscription: {
    current: "/subscription/current",
    history: "/subscription/history",
    cancel: "/subscription/cancel",
  },
  payments: {
    create: "/payments/create",
    history: "/payments/history",
    mpesa: "/payments/mpesa",
  },
  admin: {
    users: "/admin/users",
    stats: "/admin/stats",
  },
}
