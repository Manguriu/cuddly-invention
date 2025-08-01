"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Calendar, Wifi, AlertCircle, CheckCircle } from "lucide-react"
import Link from "next/link"
import HypersonicLoader from "@/components/HypersonicLoader"

export default function UserSubscription() {
  const [user, setUser] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))
  }, [router])

  const subscription = {
    id: 1,
    packageName: "Premium",
    speed: "50 Mbps",
    price: 2500,
    status: "active",
    startDate: "2024-01-01",
    endDate: "2024-02-01",
    daysRemaining: 15,
    autoRenew: true,
    features: [
      "50 Mbps download speed",
      "25 Mbps upload speed",
      "Unlimited data",
      "Priority support",
      "Advanced security",
      "Free router",
    ],
  }

  if (!user) return <div><HypersonicLoader/></div>

  const progressPercentage = ((30 - subscription.daysRemaining) / 30) * 100

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Subscription</h1>
        <p className="text-gray-600">Manage your internet subscription</p>
      </div>

      {/* Payment Due Alert */}
      {subscription.daysRemaining <= 5 && (
        <Alert className="mb-6 border-yellow-200 bg-yellow-50">
          <AlertCircle className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-800">
            <strong>Payment Due Soon!</strong> Your subscription expires in {subscription.daysRemaining} days.
            <Link href="/user/payments" className="ml-2 underline font-medium">
              Make payment now
            </Link>
          </AlertDescription>
        </Alert>
      )}

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Current Subscription */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="h-5 w-5" />
              Current Plan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center p-6 bg-blue-50 rounded-lg">
              <h3 className="text-2xl font-bold text-blue-900">{subscription.packageName}</h3>
              <p className="text-blue-700">{subscription.speed}</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                KSh {subscription.price.toLocaleString()}
                <span className="text-lg">/month</span>
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-medium">Status:</span>
                <Badge className="bg-green-500">
                  <CheckCircle className="h-3 w-3 mr-1" />
                  {subscription.status.toUpperCase()}
                </Badge>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium">Auto-Renewal:</span>
                <Badge variant={subscription.autoRenew ? "default" : "secondary"}>
                  {subscription.autoRenew ? "Enabled" : "Disabled"}
                </Badge>
              </div>

              <div className="flex justify-between items-center">
                <span className="font-medium">Next Billing:</span>
                <span>{new Date(subscription.endDate).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Billing Cycle Progress</span>
                <span>{Math.round(progressPercentage)}%</span>
              </div>
              <Progress value={progressPercentage} />
              <p className="text-xs text-gray-500">{subscription.daysRemaining} days remaining</p>
            </div>
          </CardContent>
        </Card>

        {/* Plan Features */}
        <Card>
          <CardHeader>
            <CardTitle>Plan Features</CardTitle>
            <CardDescription>What's included in your {subscription.packageName} plan</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3">
              {subscription.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        {/* Subscription Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Manage Subscription</CardTitle>
            <CardDescription>Actions you can take with your subscription</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button asChild className="w-full">
              <Link href="/user/payments">Make Payment</Link>
            </Button>
            <Button asChild variant="outline" className="w-full bg-transparent">
              <Link href="/packages">Upgrade Plan</Link>
            </Button>
            <Button variant="outline" className="w-full bg-transparent">
              Toggle Auto-Renewal
            </Button>
            <Button variant="outline" className="w-full bg-transparent">
              Download Invoice
            </Button>
          </CardContent>
        </Card>

        {/* Billing History */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Billing History
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { period: "Jan 2024", amount: 2500, status: "paid", date: "2024-01-15" },
                { period: "Dec 2023", amount: 2500, status: "paid", date: "2023-12-15" },
                { period: "Nov 2023", amount: 2500, status: "paid", date: "2023-11-15" },
                { period: "Oct 2023", amount: 2500, status: "paid", date: "2023-10-15" },
              ].map((bill, index) => (
                <div key={index} className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">{bill.period}</p>
                    <p className="text-sm text-gray-600">KSh {bill.amount.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Paid on {new Date(bill.date).toLocaleDateString()}</p>
                  </div>
                  <Badge className="bg-green-500">Paid</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
