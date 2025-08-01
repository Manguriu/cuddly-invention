"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Check } from "lucide-react"

interface Package {
  id: number
  name: string
  speed: string
  price: number
  features: string[]
  popular?: boolean
}

interface PackageCardProps {
  package: Package
  onSubscribe: () => void
}

export function PackageCard({ package: pkg, onSubscribe }: PackageCardProps) {
  return (
    <Card className={`relative ${pkg.popular ? "border-blue-500 shadow-lg" : ""}`}>
      {pkg.popular && (
        <Badge className="absolute -top-2 left-1/2 transform -translate-x-1/2 bg-blue-500">Most Popular</Badge>
      )}

      <CardHeader className="text-center">
        <CardTitle className="text-2xl">{pkg.name}</CardTitle>
        <CardDescription className="text-lg font-medium">{pkg.speed}</CardDescription>
        <div className="mt-4">
          <span className="text-4xl font-bold text-blue-600">KSh {pkg.price.toLocaleString()}</span>
          <span className="text-gray-600">/month</span>
        </div>
      </CardHeader>

      <CardContent>
        <ul className="space-y-3">
          {pkg.features.map((feature, index) => (
            <li key={index} className="flex items-center gap-2">
              <Check className="h-4 w-4 text-green-500" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>

      <CardFooter>
        <Button onClick={onSubscribe} className="w-full" variant={pkg.popular ? "default" : "outline"}>
          Subscribe Now
        </Button>
      </CardFooter>
    </Card>
  )
}
