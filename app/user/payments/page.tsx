"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { CreditCard, Smartphone, CheckCircle } from "lucide-react"
import HypersonicLoader from "@/components/HypersonicLoader"

export default function UserPayments() {
  const [user, setUser] = useState(null)
  const [paymentMethod, setPaymentMethod] = useState<"mpesa" | "card">("mpesa")
  const [phoneNumber, setPhoneNumber] = useState("")
  const [amount, setAmount] = useState("2500")
  const [selectedPackage, setSelectedPackage] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const { toast } = useToast()
  const router = useRouter()

  useEffect(() => {
    const userData = localStorage.getItem("user")
    if (!userData) {
      router.push("/login")
      return
    }
    setUser(JSON.parse(userData))

    // Load selected package if available
    const packageData = localStorage.getItem("selectedPackage")
    if (packageData) {
      const pkg = JSON.parse(packageData)
      setSelectedPackage(pkg)
      setAmount(pkg.price.toString())
    }
  }, [router])

  const handlePayment = async () => {
    setLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      toast({
        title: "Payment Successful",
        description: `Your payment of KSh ${amount} has been processed successfully.`,
      })

      // Clear selected package and reset form
      localStorage.removeItem("selectedPackage")
      setSelectedPackage(null)
      setAmount("2500")
      setPhoneNumber("")
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Please try again or contact support.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (!user) return <div><HypersonicLoader/></div>

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Make Payment</h1>
        <p className="text-gray-600">Pay for your internet subscription</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Payment Form */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Subscription Payment</CardTitle>
            <CardDescription>
              {selectedPackage
                ? `Pay KSh ${selectedPackage.price.toLocaleString()} for ${selectedPackage.name} plan`
                : "Pay KSh 2,500 for your Premium plan"}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* Payment Method Selection */}
            <div>
              <Label className="text-base font-medium">Payment Method</Label>
              <div className="grid grid-cols-2 gap-4 mt-2">
                <Button
                  variant={paymentMethod === "mpesa" ? "default" : "outline"}
                  onClick={() => setPaymentMethod("mpesa")}
                  className="flex items-center gap-2"
                >
                  <Smartphone className="h-4 w-4" />
                  M-PESA
                </Button>
                <Button
                  variant={paymentMethod === "card" ? "default" : "outline"}
                  onClick={() => setPaymentMethod("card")}
                  className="flex items-center gap-2"
                >
                  <CreditCard className="h-4 w-4" />
                  Card
                </Button>
              </div>
            </div>

            {/* Amount Display */}
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Amount Due:</span>
                <span className="text-2xl font-bold text-blue-600">KSh {amount}</span>
              </div>
              <p className="text-sm text-gray-600 mt-1">
                {selectedPackage
                  ? `${selectedPackage.name} Plan - ${selectedPackage.speed}`
                  : "Premium Plan - Monthly Subscription"}
              </p>
            </div>

            {/* Payment Details */}
            {paymentMethod === "mpesa" && (
              <div className="space-y-2">
                <Label htmlFor="phone">M-PESA Phone Number</Label>
                <Input
                  id="phone"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  placeholder="254XXXXXXXXX"
                />
                <p className="text-xs text-gray-500">
                  You will receive an M-PESA prompt on your phone to complete the payment
                </p>
              </div>
            )}

            {paymentMethod === "card" && (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" placeholder="1234 5678 9012 3456" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" placeholder="MM/YY" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" placeholder="123" />
                  </div>
                </div>
              </div>
            )}

            <Button
              onClick={handlePayment}
              className="w-full"
              size="lg"
              disabled={loading || (paymentMethod === "mpesa" && !phoneNumber)}
            >
              {loading ? "Processing Payment..." : `Pay KSh ${Number.parseInt(amount).toLocaleString()}`}
            </Button>
          </CardContent>
        </Card>

        {/* Payment History */}
        <Card>
          <CardHeader>
            <CardTitle>Payment History</CardTitle>
            <CardDescription>Your recent payment transactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { id: 1, date: "2024-01-15", amount: 2500, method: "M-PESA", status: "completed", ref: "MP240115001" },
                { id: 2, date: "2023-12-15", amount: 2500, method: "M-PESA", status: "completed", ref: "MP231215001" },
                { id: 3, date: "2023-11-15", amount: 2500, method: "Card", status: "completed", ref: "CD231115001" },
                { id: 4, date: "2023-10-15", amount: 2500, method: "M-PESA", status: "completed", ref: "MP231015001" },
              ].map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-3">
                    {payment.method === "M-PESA" ? (
                      <Smartphone className="h-5 w-5 text-green-600" />
                    ) : (
                      <CreditCard className="h-5 w-5 text-blue-600" />
                    )}
                    <div>
                      <p className="font-medium">KSh {payment.amount.toLocaleString()}</p>
                      <p className="text-sm text-gray-600">
                        {payment.method} • {payment.ref}
                      </p>
                      <p className="text-xs text-gray-500">{new Date(payment.date).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <Badge className="bg-green-500">
                    <CheckCircle className="h-3 w-3 mr-1" />
                    Paid
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
