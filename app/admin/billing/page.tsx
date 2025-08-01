"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DollarSign, TrendingUp, Calendar, CreditCard, Search, Download } from "lucide-react"
import HypersonicLoader from "@/components/HypersonicLoader"

export default function AdminBilling() {
  const [admin, setAdmin] = useState(null)
  const [searchTerm, setSearchTerm] = useState("")
  const router = useRouter()

  useEffect(() => {
    const adminData = localStorage.getItem("admin")
    if (!adminData) {
      router.push("/login")
      return
    }
    setAdmin(JSON.parse(adminData))
  }, [router])

  const billingStats = [
    {
      title: "Monthly Revenue",
      value: "KSh 2,467,500",
      icon: DollarSign,
      change: "+15.2%",
      changeType: "positive",
    },
    {
      title: "Total Payments",
      value: "1,247",
      icon: CreditCard,
      change: "+8.1%",
      changeType: "positive",
    },
    {
      title: "Pending Payments",
      value: "45",
      icon: Calendar,
      change: "-12.3%",
      changeType: "negative",
    },
    {
      title: "Revenue Growth",
      value: "23.5%",
      icon: TrendingUp,
      change: "+5.2%",
      changeType: "positive",
    },
  ]

  const recentTransactions = [
    {
      id: "TXN001",
      user: "John Doe",
      email: "john@example.com",
      amount: 2500,
      method: "M-PESA",
      status: "completed",
      date: "2024-01-20",
      reference: "MP240120001",
    },
    {
      id: "TXN002",
      user: "Jane Smith",
      email: "jane@example.com",
      amount: 1000,
      method: "Card",
      status: "completed",
      date: "2024-01-20",
      reference: "CD240120001",
    },
    {
      id: "TXN003",
      user: "Bob Johnson",
      email: "bob@example.com",
      amount: 5000,
      method: "M-PESA",
      status: "pending",
      date: "2024-01-19",
      reference: "MP240119001",
    },
    {
      id: "TXN004",
      user: "Alice Wilson",
      email: "alice@example.com",
      amount: 2500,
      method: "M-PESA",
      status: "failed",
      date: "2024-01-19",
      reference: "MP240119002",
    },
  ]

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "completed":
        return <Badge className="bg-green-500">Completed</Badge>
      case "pending":
        return <Badge className="bg-yellow-500">Pending</Badge>
      case "failed":
        return <Badge variant="destructive">Failed</Badge>
      default:
        return <Badge variant="secondary">Unknown</Badge>
    }
  }

  const filteredTransactions = recentTransactions.filter(
    (transaction) =>
      transaction.user.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transaction.reference.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  if (!admin) return <div>< HypersonicLoader /></div>

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Billing Management</h1>
        <p className="text-gray-600">Monitor payments, revenue, and billing operations</p>
      </div>

      {/* Billing Stats */}
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {billingStats.map((stat, index) => (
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
            <CardTitle>Revenue Reports</CardTitle>
            <CardDescription>Generate and download revenue reports</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button className="w-full">
              <Download className="h-4 w-4 mr-2" />
              Monthly Report
            </Button>
            <Button variant="outline" className="w-full bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Quarterly Report
            </Button>
            <Button variant="outline" className="w-full bg-transparent">
              <Download className="h-4 w-4 mr-2" />
              Annual Report
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Methods</CardTitle>
            <CardDescription>Payment method distribution</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span>M-PESA:</span>
              <span className="font-bold">75%</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Card:</span>
              <span className="font-bold">20%</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Bank Transfer:</span>
              <span className="font-bold">5%</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Outstanding Payments</CardTitle>
            <CardDescription>Payments requiring attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between items-center">
              <span>Overdue:</span>
              <span className="font-bold text-red-600">12</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Due Today:</span>
              <span className="font-bold text-yellow-600">8</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Failed:</span>
              <span className="font-bold text-red-600">5</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Transactions */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Transactions</CardTitle>
          <CardDescription>Latest payment transactions across all users</CardDescription>
          <div className="flex items-center space-x-2">
            <Search className="h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search transactions..."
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
                <TableHead>Transaction ID</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Method</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Reference</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredTransactions.map((transaction) => (
                <TableRow key={transaction.id}>
                  <TableCell className="font-medium">{transaction.id}</TableCell>
                  <TableCell>
                    <div>
                      <div className="font-medium">{transaction.user}</div>
                      <div className="text-sm text-gray-500">{transaction.email}</div>
                    </div>
                  </TableCell>
                  <TableCell className="font-bold">KSh {transaction.amount.toLocaleString()}</TableCell>
                  <TableCell>{transaction.method}</TableCell>
                  <TableCell>{getStatusBadge(transaction.status)}</TableCell>
                  <TableCell>{new Date(transaction.date).toLocaleDateString()}</TableCell>
                  <TableCell className="font-mono text-sm">{transaction.reference}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
