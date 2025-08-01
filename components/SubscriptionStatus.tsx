import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Calendar, Wifi, Clock } from "lucide-react"

export function SubscriptionStatus() {
  const subscription = {
    packageName: "Premium",
    speed: "50 Mbps",
    status: "active",
    daysRemaining: 15,
    totalDays: 30,
    nextBilling: "2024-02-01",
  }

  const progressPercentage = ((subscription.totalDays - subscription.daysRemaining) / subscription.totalDays) * 100

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wifi className="h-5 w-5" />
          Subscription Status
        </CardTitle>
        <CardDescription>Your current internet subscription details</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
          <span className="font-medium">Package:</span>
          <span className="font-bold">{subscription.packageName}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-medium">Speed:</span>
          <span>{subscription.speed}</span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-medium">Status:</span>
          <Badge className="bg-green-500">{subscription.status.toUpperCase()}</Badge>
        </div>

        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <span className="font-medium flex items-center gap-2">
              <Clock className="h-4 w-4" />
              Days Remaining:
            </span>
            <span className="font-bold text-blue-600">{subscription.daysRemaining} days</span>
          </div>
          <Progress value={progressPercentage} className="h-2" />
        </div>

        <div className="flex justify-between items-center">
          <span className="font-medium flex items-center gap-2">
            <Calendar className="h-4 w-4" />
            Next Billing:
          </span>
          <span>{new Date(subscription.nextBilling).toLocaleDateString()}</span>
        </div>
      </CardContent>
    </Card>
  )
}
