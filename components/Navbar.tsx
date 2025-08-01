"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Wifi, Menu, LogOut, User, Shield } from "lucide-react"

interface UserInterface {
  id: number
  name: string
  email: string
  role: string
}

interface AdminInterface {
  id: number
  username: string
  name: string
  role: string
}

export function Navbar() {
  const [user, setUser] = useState<UserInterface | null>(null)
  const [admin, setAdmin] = useState<AdminInterface | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    const adminData = localStorage.getItem("admin")

    if (userData) {
      setUser(JSON.parse(userData))
      setAdmin(null) // Clear admin when user is logged in
    } else if (adminData) {
      setAdmin(JSON.parse(adminData))
      setUser(null) // Clear user when admin is logged in
    }
  }, [pathname]) // Add pathname as dependency to update on route changes

  const handleLogout = () => {
    localStorage.removeItem("user")
    localStorage.removeItem("admin")
    setUser(null)
    setAdmin(null)
    router.push("/")
  }

  const isActive = (path: string) => pathname === path

  const currentUser = user || admin

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <Wifi className="h-8 w-8 text-blue-600" />
            <span className="text-xl font-bold text-gray-900">WiFi Billing</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className={`text-gray-600 hover:text-gray-900 ${isActive("/") ? "text-blue-600 font-medium" : ""}`}
            >
              Home
            </Link>
            <Link
              href="/packages"
              className={`text-gray-600 hover:text-gray-900 ${isActive("/packages") ? "text-blue-600 font-medium" : ""}`}
            >
              Packages
            </Link>

            {/* User Navigation */}
            {user && (
              <>
                <Link
                  href="/user/dashboard"
                  className={`text-gray-600 hover:text-gray-900 ${isActive("/user/dashboard") ? "text-blue-600 font-medium" : ""}`}
                >
                  Dashboard
                </Link>
                <Link
                  href="/user/subscription"
                  className={`text-gray-600 hover:text-gray-900 ${isActive("/user/subscription") ? "text-blue-600 font-medium" : ""}`}
                >
                  Subscription
                </Link>
                <Link
                  href="/user/payments"
                  className={`text-gray-600 hover:text-gray-900 ${isActive("/user/payments") ? "text-blue-600 font-medium" : ""}`}
                >
                  Payments
                </Link>
              </>
            )}

            {/* Admin Navigation */}
            {admin && (
              <>
                <Link
                  href="/admin/dashboard"
                  className={`text-gray-600 hover:text-gray-900 ${isActive("/admin/dashboard") ? "text-blue-600 font-medium" : ""}`}
                >
                  Dashboard
                </Link>
                <Link
                  href="/admin/users"
                  className={`text-gray-600 hover:text-gray-900 ${isActive("/admin/users") ? "text-blue-600 font-medium" : ""}`}
                >
                  Users
                </Link>
                <Link
                  href="/admin/billing"
                  className={`text-gray-600 hover:text-gray-900 ${isActive("/admin/billing") ? "text-blue-600 font-medium" : ""}`}
                >
                  Billing
                </Link>
              </>
            )}
          </div>

          {/* User Menu / Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {currentUser ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-2">
                    {admin ? <Shield className="h-4 w-4" /> : <User className="h-4 w-4" />}
                    <span>{currentUser.name}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  {user && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link href="/user/dashboard">Dashboard</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/user/subscription">Subscription</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/user/support">Support</Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  {admin && (
                    <>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/dashboard">Admin Dashboard</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/users">Manage Users</Link>
                      </DropdownMenuItem>
                      <DropdownMenuItem asChild>
                        <Link href="/admin/billing">Billing</Link>
                      </DropdownMenuItem>
                    </>
                  )}
                  <DropdownMenuItem onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="space-x-2">
                <Button asChild variant="ghost">
                  <Link href="/login">Login</Link>
                </Button>
                <Button asChild>
                  <Link href="/register">Sign Up</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-6 w-6" />
          </Button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Home
              </Link>
              <Link href="/packages" className="text-gray-600 hover:text-gray-900">
                Packages
              </Link>

              {user && (
                <>
                  <Link href="/user/dashboard" className="text-gray-600 hover:text-gray-900">
                    Dashboard
                  </Link>
                  <Link href="/user/subscription" className="text-gray-600 hover:text-gray-900">
                    Subscription
                  </Link>
                  <Link href="/user/payments" className="text-gray-600 hover:text-gray-900">
                    Payments
                  </Link>
                  <Link href="/user/support" className="text-gray-600 hover:text-gray-900">
                    Support
                  </Link>
                </>
              )}

              {admin && (
                <>
                  <Link href="/admin/dashboard" className="text-gray-600 hover:text-gray-900">
                    Admin Dashboard
                  </Link>
                  <Link href="/admin/users" className="text-gray-600 hover:text-gray-900">
                    Manage Users
                  </Link>
                  <Link href="/admin/billing" className="text-gray-600 hover:text-gray-900">
                    Billing
                  </Link>
                </>
              )}

              {currentUser ? (
                <Button onClick={handleLogout} variant="ghost" className="justify-start">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              ) : (
                <div className="space-y-2">
                  <Button asChild variant="ghost" className="w-full justify-start">
                    <Link href="/login">Login</Link>
                  </Button>
                  <Button asChild className="w-full justify-start">
                    <Link href="/register">Sign Up</Link>
                  </Button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
