import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CreditCard, Smartphone, CheckCircle } from "lucide-react"

export function PaymentHistory() {
  const payments = [
    {
      id: 1,
      date: "2024-01-15",
      amount: 2500,
      method: "M-PESA",
      status: "completed",
      reference: "MP240115001",
    },
    {
      id: 2,
      date: "2023-12-15",
      amount: 2500,
      method: "M-PESA",
      status: "completed",
      reference: "MP231215001",
    },
    {
      id: 3,
      date: "2023-11-15",
      amount: 2500,
      method: "Card",
      status: "completed",
      reference: "CD231115001",
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Payments</CardTitle>
        <CardDescription>Your payment transaction history</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {payments.map((payment) => (
            <div key={payment.id} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                {payment.method === "M-PESA" ? (
                  <Smartphone className="h-5 w-5 text-green-600" />
                ) : (
                  <CreditCard className="h-5 w-5 text-blue-600" />
                )}
                <div>
                  <p className="font-medium">KSh {payment.amount.toLocaleString()}</p>
                  <p className="text-sm text-gray-600">{payment.method}</p>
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
  )
}
