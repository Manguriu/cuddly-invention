"use client"

import type React from "react"
import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/hooks/use-toast"
import { USER_PERMISSIONS, ADMIN_PERMISSIONS } from "@/lib/permissions"


export default function LoginPage() {
  const [credentials, setCredentials] = useState({ login: "", password: "" })
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      // Clear any existing sessions first
      localStorage.removeItem("user")
      localStorage.removeItem("admin")

      // Check if it's admin credentials
      if (credentials.login === "admin@wifibilling.com" && credentials.password === "admin123") {
        const adminData = {
          id: 1,
          username: "admin",
          name: "System Administrator",
          role: "admin",
          permissions: ADMIN_PERMISSIONS,
        }

        localStorage.setItem("admin", JSON.stringify(adminData))

        toast({
          title: "Admin login successful",
          description: "Welcome to the admin panel!",
        })

        router.push("/admin/dashboard")
      } else {
        // Regular user login
        const userData = {
          id: 1,
          email: credentials.login,
          name: "John Doe",
          role: "user",
          status: "active", // active, pending, suspended
          phone: "+254712345678",
          permissions: USER_PERMISSIONS,
        }

        localStorage.setItem("user", JSON.stringify(userData))

        toast({
          title: "Login successful",
          description: "Welcome to your dashboard!",
        })

        router.push("/user/dashboard")
      }
    } catch (error) {
      toast({
        title: "Login failed",
        description: "Please check your credentials and try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 flex items-center justify-center min-h-[80vh]">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Login to WiFi Billing System</CardTitle>
          <CardDescription>Enter your credentials to access the system</CardDescription>
        </CardHeader>

        <form onSubmit={handleLogin}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="login">Email / Username</Label>
              <Input
                id="login"
                type="text"
                placeholder="Enter your email or username"
                value={credentials.login}
                onChange={(e) => setCredentials((prev) => ({ ...prev, login: e.target.value }))}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={credentials.password}
                onChange={(e) => setCredentials((prev) => ({ ...prev, password: e.target.value }))}
                required
              />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col space-y-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Logging in..." : "Login"}
            </Button>
            <p className="text-sm text-center text-gray-600">
              Don't have an account?{" "}
              <Link href="/register" className="text-blue-600 hover:underline">
                Sign up
              </Link>
            </p>
            <div className="text-xs text-center text-gray-500 space-y-1">
              <p>Demo User: Any email/password</p>
              <p>Demo Admin: admin@wifibilling.com / admin123</p>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
