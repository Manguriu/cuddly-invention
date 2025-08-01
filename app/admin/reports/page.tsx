"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { BarChart3, Users, DollarSign, Download, Filter, PieChart, Activity, CreditCard } from "lucide-react"
import HypersonicLoader from "@/components/HypersonicLoader"
export default function AdminReports() {
  const [admin, setAdmin] = useState(null)
  const [dateRange, setDateRange] = useState({ from: "2024-01-01", to: "2024-01-31" })
  const router = useRouter()

  useEffect(() => {
    const adminData = localStorage.getItem("admin")
    if (!adminData) {
      router.push("/login")
      return
    }
    setAdmin(JSON.parse(adminData))
  }, [router])

  // Sample data for reports
  const revenueData = [
    { month: "Jan 2024", revenue: 2467500, users: 987, growth: 15.2 },
    { month: "Dec 2023", revenue: 2145000, users: 858, growth: 12.8 },
    { month: "Nov 2023", revenue: 1890000, users: 756, growth: 8.5 },
    { month: "Oct 2023", revenue: 1742000, users: 697, growth: 6.2 },
    { month: "Sep 2023", revenue: 1640000, users: 656, growth: 4.1 },
    { month: "Aug 2023", revenue: 1575000, users: 630, growth: 2.8 },
  ]

  const packageDistribution = [
    { name: "Basic", users: 245, percentage: 24.8, revenue: 245000 },
    { name: "Premium", users: 592, percentage: 60.0, revenue: 1480000 },
    { name: "Enterprise", users: 150, percentage: 15.2, revenue: 750000 },
  ]

  const paymentMethods = [
    { method: "M-PESA", transactions: 1847, percentage: 74.2, amount: 1830750 },
    { method: "Card", transactions: 498, percentage: 20.0, amount: 497500 },
    { method: "Bank Transfer", transactions: 144, percentage: 5.8, amount: 144000 },
  ]

  const topUsers = [
    { name: "John Doe", email: "john@example.com", package: "Enterprise", payments: 12, total: 60000 },
    { name: "Jane Smith", email: "jane@example.com", package: "Premium", payments: 12, total: 30000 },
    { name: "Bob Johnson", email: "bob@example.com", package: "Enterprise", payments: 11, total: 55000 },
    { name: "Alice Wilson", email: "alice@example.com", package: "Premium", payments: 12, total: 30000 },
    { name: "Carol Davis", email: "carol@example.com", package: "Basic", payments: 12, total: 12000 },
  ]

  const systemMetrics = {
    uptime: 99.8,
    activeConnections: 1247,
    dataTransferred: "2.4TB",
    supportTickets: 23,
    resolvedTickets: 156,
    avgResolutionTime: "4.2 hours",
  }

  if (!admin) return <div><HypersonicLoader /></div>

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600">Comprehensive system reports and business intelligence</p>
      </div>

      {/* Date Range Filter */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="space-y-2">
              <Label htmlFor="from-date">From Date</Label>
              <Input
                id="from-date"
                type="date"
                value={dateRange.from}
                onChange={(e) => setDateRange((prev) => ({ ...prev, from: e.target.value }))}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="to-date">To Date</Label>
              <Input
                id="to-date"
                type="date"
                value={dateRange.to}
                onChange={(e) => setDateRange((prev) => ({ ...prev, to: e.target.value }))}
              />
            </div>
            <div className="flex items-end">
              <Button>Apply Filter</Button>
            </div>
            <div className="flex items-end ml-auto space-x-2">
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export PDF
              </Button>
              <Button variant="outline">
                <Download className="h-4 w-4 mr-2" />
                Export Excel
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="revenue">Revenue</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="payments">Payments</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          {/* Key Metrics */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">KSh 2.47M</div>
                <p className="text-xs text-green-600">+15.2% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Active Users</CardTitle>
                <Users className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">987</div>
                <p className="text-xs text-green-600">+129 new users</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Transactions</CardTitle>
                <CreditCard className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">2,489</div>
                <p className="text-xs text-green-600">+8.1% from last month</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">System Uptime</CardTitle>
                <Activity className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">99.8%</div>
                <p className="text-xs text-green-600">Excellent performance</p>
              </CardContent>
            </Card>
          </div>

          {/* Package Distribution */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <PieChart className="h-5 w-5" />
                Package Distribution
              </CardTitle>
              <CardDescription>User distribution across different packages</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {packageDistribution.map((pkg, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{pkg.name}</span>
                      <div className="text-right">
                        <span className="font-bold">{pkg.users} users</span>
                        <span className="text-sm text-gray-500 ml-2">({pkg.percentage}%)</span>
                      </div>
                    </div>
                    <Progress value={pkg.percentage} className="h-2" />
                    <div className="text-sm text-gray-600">Revenue: KSh {pkg.revenue.toLocaleString()}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Revenue Tab */}
        <TabsContent value="revenue" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Monthly Revenue Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {revenueData.map((data, index) => (
                    <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                      <div>
                        <p className="font-medium">{data.month}</p>
                        <p className="text-sm text-gray-600">{data.users} active users</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">KSh {(data.revenue / 1000000).toFixed(2)}M</p>
                        <p className={`text-sm ${data.growth > 0 ? "text-green-600" : "text-red-600"}`}>
                          {data.growth > 0 ? "+" : ""}
                          {data.growth}%
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Revenue by Package</CardTitle>
                <CardDescription>Revenue breakdown by subscription plans</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {packageDistribution.map((pkg, index) => (
                    <div key={index} className="flex justify-between items-center p-4 border rounded-lg">
                      <div>
                        <h4 className="font-medium">{pkg.name} Plan</h4>
                        <p className="text-sm text-gray-600">{pkg.users} subscribers</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">KSh {(pkg.revenue / 1000).toFixed(0)}K</p>
                        <Badge variant="outline">{pkg.percentage}% of total</Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Users Tab */}
        <TabsContent value="users" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Top Customers</CardTitle>
                <CardDescription>Highest value customers by total payments</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Customer</TableHead>
                      <TableHead>Package</TableHead>
                      <TableHead>Payments</TableHead>
                      <TableHead>Total</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topUsers.map((user, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <div>
                            <div className="font-medium">{user.name}</div>
                            <div className="text-sm text-gray-500">{user.email}</div>
                          </div>
                        </TableCell>
                        <TableCell>
                          <Badge variant="outline">{user.package}</Badge>
                        </TableCell>
                        <TableCell>{user.payments}</TableCell>
                        <TableCell className="font-bold">KSh {user.total.toLocaleString()}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>User Growth</CardTitle>
                <CardDescription>Monthly user acquisition and churn</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {[
                    { month: "January 2024", new: 129, churned: 15, net: 114 },
                    { month: "December 2023", new: 102, churned: 12, net: 90 },
                    { month: "November 2023", new: 89, churned: 8, net: 81 },
                    { month: "October 2023", new: 76, churned: 10, net: 66 },
                  ].map((data, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{data.month}</span>
                        <span className="font-bold text-green-600">+{data.net}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div>
                          <span className="text-gray-600">New: </span>
                          <span className="font-medium text-green-600">{data.new}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Churned: </span>
                          <span className="font-medium text-red-600">{data.churned}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Net: </span>
                          <span className="font-medium">{data.net}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Payments Tab */}
        <TabsContent value="payments" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods</CardTitle>
                <CardDescription>Transaction distribution by payment method</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentMethods.map((method, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{method.method}</span>
                        <div className="text-right">
                          <span className="font-bold">{method.transactions} transactions</span>
                          <span className="text-sm text-gray-500 ml-2">({method.percentage}%)</span>
                        </div>
                      </div>
                      <Progress value={method.percentage} className="h-2" />
                      <div className="text-sm text-gray-600">Total: KSh {method.amount.toLocaleString()}</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Payment Status</CardTitle>
                <CardDescription>Current payment status overview</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-700">2,344</div>
                    <div className="text-sm text-green-600">Successful Payments</div>
                    <div className="text-xs text-gray-500">94.2% success rate</div>
                  </div>
                  <div className="p-4 bg-yellow-50 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-700">89</div>
                    <div className="text-sm text-yellow-600">Pending Payments</div>
                    <div className="text-xs text-gray-500">3.6% pending</div>
                  </div>
                  <div className="p-4 bg-red-50 rounded-lg">
                    <div className="text-2xl font-bold text-red-700">56</div>
                    <div className="text-sm text-red-600">Failed Payments</div>
                    <div className="text-xs text-gray-500">2.2% failure rate</div>
                  </div>
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-700">KSh 2.47M</div>
                    <div className="text-sm text-blue-600">Total Processed</div>
                    <div className="text-xs text-gray-500">This month</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* System Tab */}
        <TabsContent value="system" className="space-y-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  System Performance
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-3 border rounded-lg">
                    <div className="text-lg font-bold">{systemMetrics.uptime}%</div>
                    <div className="text-sm text-gray-600">System Uptime</div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="text-lg font-bold">{systemMetrics.activeConnections}</div>
                    <div className="text-sm text-gray-600">Active Connections</div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="text-lg font-bold">{systemMetrics.dataTransferred}</div>
                    <div className="text-sm text-gray-600">Data Transferred</div>
                  </div>
                  <div className="p-3 border rounded-lg">
                    <div className="text-lg font-bold">{systemMetrics.avgResolutionTime}</div>
                    <div className="text-sm text-gray-600">Avg Resolution Time</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Support Metrics</CardTitle>
                <CardDescription>Customer support performance</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span>Open Tickets</span>
                  <Badge variant="destructive">{systemMetrics.supportTickets}</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span>Resolved This Month</span>
                  <Badge className="bg-green-500">{systemMetrics.resolvedTickets}</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <span>Average Resolution Time</span>
                  <span className="font-medium">{systemMetrics.avgResolutionTime}</span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Resolution Rate</span>
                    <span>87.1%</span>
                  </div>
                  <Progress value={87.1} className="h-2" />
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
