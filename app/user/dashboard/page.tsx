"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Progress } from "@/components/ui/progress"
import { Wifi, CreditCard, AlertCircle, CheckCircle, Clock } from "lucide-react"
import Link from "next/link"
import HypersonicLoader from "@/components/HypersonicLoader"

interface User {
  id: number
  name: string
  email: string
  role: string
  status: string
  phone: string
}

export default function UserDashboard() {
  const [user, setUser] = useState<User | null>(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }

    const parsedUser = JSON.parse(userData)
    if (parsedUser.role !== "user") {
      router.push("/login")
      return
    }

    setUser(parsedUser)
  }, [router])

  if (!user) {
    return <div><HypersonicLoader/></div>
  }

  // Show different content based on user status
  if (user.status === "pending") {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert className="max-w-2xl mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-center">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Account Pending Activation</h2>
              <p>Your account is currently under review. Please wait for admin approval to access all features.</p>
              <p className="text-sm text-gray-600">
                You will receive an email notification once your account is activated.
              </p>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  if (user.status === "suspended") {
    return (
      <div className="container mx-auto px-4 py-8">
        <Alert variant="destructive" className="max-w-2xl mx-auto">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-center">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold">Account Suspended</h2>
              <p>Your account has been suspended. Please contact support for assistance.</p>
              <Button variant="outline">Contact Support</Button>
            </div>
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Dashboard</h1>
        <p className="text-gray-600">Welcome back, {user.name}!</p>
      </div>

      {/* Account Status */}
      <div className="mb-6">
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertDescription className="text-green-800">Your account is active and in good standing.</AlertDescription>
        </Alert>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Current Plan</CardTitle>
            <Wifi className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Premium</div>
            <p className="text-xs text-muted-foreground">50 Mbps</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Status</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              <Badge variant="default" className="bg-green-500">
                Active
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">Expires in 15 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Next Payment</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">KSh 2,500</div>
            <p className="text-xs text-muted-foreground">Due in 5 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Data Usage</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">Unlimited</div>
            <p className="text-xs text-muted-foreground">No restrictions</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Subscription Details */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="h-5 w-5" />
              My Subscription
            </CardTitle>
            <CardDescription>Current internet package details</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="font-medium">Package:</span>
              <span className="font-bold">Premium Plan</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">Speed:</span>
              <span>50 Mbps Down / 25 Mbps Up</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">Monthly Cost:</span>
              <span className="font-bold text-blue-600">KSh 2,500</span>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Billing Cycle Progress</span>
                <span>50%</span>
              </div>
              <Progress value={50} />
              <p className="text-xs text-gray-500">15 days remaining in current cycle</p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Manage your account and services</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full">
              <Link href="/user/payments">Make Payment</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/user/subscription">View Subscription</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/packages">Upgrade Plan</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/user/support">Contact Support</Link>
            </Button>
          </CardContent>
        </Card>

        {/* Recent Payments */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CreditCard className="h-5 w-5" />
              Recent Payments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { date: "2024-01-15", amount: 2500, status: "completed" },
                { date: "2023-12-15", amount: 2500, status: "completed" },
                { date: "2023-11-15", amount: 2500, status: "completed" },
              ].map((payment, index) => (
                <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">KSh {payment.amount.toLocaleString()}</p>
                    <p className="text-sm text-gray-600">{new Date(payment.date).toLocaleDateString()}</p>
                  </div>
                  <Badge className="bg-green-500">Paid</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Account Information */}
        <Card>
          <CardHeader>
            <CardTitle>Account Information</CardTitle>
            <CardDescription>Your account details and permissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between">
              <span className="font-medium">Name:</span>
              <span>{user.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Email:</span>
              <span>{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Phone:</span>
              <span>{user.phone}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Account Type:</span>
              <Badge variant="outline" className="capitalize">
                {user.role}
              </Badge>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Account Status:</span>
              <Badge className="bg-green-500">Active</Badge>
            </div>

            {/* User Permissions */}
            <div className="pt-4 border-t">
              <h4 className="font-medium mb-2">Account Permissions:</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">View subscription details</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Make payments</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Upgrade/downgrade plans</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Contact support</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">View payment history</span>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full mt-4 bg-transparent">
              Update Profile
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
