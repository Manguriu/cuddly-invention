"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Users, Wifi, AlertTriangle, Search, UserCheck, UserX, DollarSign } from "lucide-react"
import HypersonicLoader from "@/components/HypersonicLoader"

interface Admin {
  id: number
  username: string
  name: string
  role: string
  permissions: string[]
}

export default function AdminDashboard() {
  const [admin, setAdmin] = useState<Admin | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()

  useEffect(() => {
    const adminData = localStorage.getItem("admin")
    if (!adminData) {
      router.push("/login")
      return
    }

    const parsedAdmin = JSON.parse(adminData)
    if (parsedAdmin.role !== "admin") {
      router.push("/login")
      return
    }

    setAdmin(parsedAdmin)
  }, [router])

  const stats = [
    {
      title: "Total Users",
      value: "1,234",
      icon: Users,
      change: "+12%",
      changeType: "positive",
    },
    {
      title: "Active Subscriptions",
      value: "987",
      icon: Wifi,
      change: "+8%",
      changeType: "positive",
    },
    {
      title: "Monthly Revenue",
      value: "KSh 2.4M",
      icon: DollarSign,
      change: "+15%",
      changeType: "positive",
    },
    {
      title: "Pending Activations",
      value: "23",
      icon: AlertTriangle,
      change: "-5%",
      changeType: "negative",
    },
  ]

  const pendingUsers = [
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      phone: "+254712345678",
      registeredDate: "2024-01-20",
      requestedPackage: "Premium",
    },
    {
      id: 2,
      name: "Bob Wilson",
      email: "bob@example.com",
      phone: "+254723456789",
      registeredDate: "2024-01-19",
      requestedPackage: "Basic",
    },
    {
      id: 3,
      name: "Carol Davis",
      email: "carol@example.com",
      phone: "+254734567890",
      registeredDate: "2024-01-18",
      requestedPackage: "Enterprise",
    },
  ]

  const handleActivateUser = (userId: number) => {
    console.log("Activating user:", userId)
    // In real app, make API call to activate user
  }

  const handleRejectUser = (userId: number) => {
    console.log("Rejecting user:", userId)
    // In real app, make API call to reject user
  }

  if (!admin) {
    return <div><HypersonicLoader/></div>
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600">Welcome back, {admin.name}! Manage your WiFi billing system.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <Card key={index}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className={`text-xs ${stat.changeType === "positive" ? "text-green-600" : "text-red-600"}`}>
                {stat.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full" asChild>
              <a href="/admin/users">Manage Users</a>
            </Button>
            <Button variant="outline" className="w-full bg-transparent" asChild>
              <a href="/admin/billing">Billing Management</a>
            </Button>
            <Button variant="outline" className="w-full bg-transparent" asChild>
              <a href="/admin/reports">View Reports</a>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>System Status</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span>Server Status:</span>
              <Badge className="bg-green-500">Online</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Payment Gateway:</span>
              <Badge className="bg-green-500">Active</Badge>
            </div>
            <div className="flex justify-between items-center">
              <span>Database:</span>
              <Badge className="bg-green-500">Connected</Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2 text-sm">
            <p>• New user registration: Alice Johnson</p>
            <p>• Payment received: KSh 2,500</p>
            <p>• Support ticket created: #TK003</p>
            <p>• User activated: Bob Wilson</p>
          </CardContent>
        </Card>
      </div>

      {/* Pending User Activations */}
      <Card>
        <CardHeader>
          <CardTitle>Pending User Activations</CardTitle>
          <CardDescription>Users waiting for account activation</CardDescription>
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search pending users..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="max-w-sm"
            />
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User Details</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Requested Package</TableHead>
                <TableHead>Registration Date</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {pendingUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </TableCell>
                  <TableCell>{user.phone}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{user.requestedPackage}</Badge>
                  </TableCell>
                  <TableCell>{new Date(user.registeredDate).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        onClick={() => handleActivateUser(user.id)}
                        className="bg-green-600 hover:bg-green-700"
                      >
                        <UserCheck className="h-4 w-4 mr-1" />
                        Activate
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => handleRejectUser(user.id)}>
                        <UserX className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
