"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PackageCard } from "@/components/PackageCard"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface Package {
  id: number
  name: string
  speed: string
  price: number
  features: string[]
  popular?: boolean
}

const packages: Package[] = [
  {
    id: 1,
    name: "Basic",
    speed: "10 Mbps",
    price: 1000,
    features: ["10 Mbps download speed", "5 Mbps upload speed", "Unlimited data", "24/7 support", "Basic security"],
  },
  {
    id: 2,
    name: "Premium",
    speed: "50 Mbps",
    price: 2500,
    popular: true,
    features: [
      "50 Mbps download speed",
      "25 Mbps upload speed",
      "Unlimited data",
      "Priority support",
      "Advanced security",
      "Free router",
    ],
  },
  {
    id: 3,
    name: "Enterprise",
    speed: "100 Mbps",
    price: 5000,
    features: [
      "100 Mbps download speed",
      "50 Mbps upload speed",
      "Unlimited data",
      "Dedicated support",
      "Enterprise security",
      "Free installation",
      "Static IP address",
    ],
  },
]

export default function PackagesPage() {
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null)
  const router = useRouter()

  const handleSubscribe = (pkg: Package) => {
    setSelectedPackage(pkg)
    // Store selected package for payment
    localStorage.setItem("selectedPackage", JSON.stringify(pkg))
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Internet Package</h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Select the perfect internet plan for your needs. All packages include unlimited data and 24/7 support.
        </p>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        {packages.map((pkg) => (
          <PackageCard key={pkg.id} package={pkg} onSubscribe={() => handleSubscribe(pkg)} />
        ))}
      </div>

      {selectedPackage && (
        <Card className="max-w-md mx-auto">
          <CardHeader>
            <CardTitle>Package Selected</CardTitle>
            <CardDescription>You have selected the {selectedPackage.name} package</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center">
              <h3 className="text-2xl font-bold">{selectedPackage.name}</h3>
              <p className="text-gray-600">{selectedPackage.speed}</p>
              <p className="text-3xl font-bold text-blue-600">KSh {selectedPackage.price.toLocaleString()}/month</p>
            </div>
            <Button className="w-full" size="lg" onClick={() => router.push("/user/payments")}>
              Proceed to Payment
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
