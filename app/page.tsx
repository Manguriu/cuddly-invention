import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wifi, Shield, Zap, Users } from "lucide-react"

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-20">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">Fast & Reliable Internet</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Choose from our flexible internet packages and enjoy seamless connectivity with easy payment options.
        </p>
        <div className="space-x-4">
          <Button asChild size="lg">
            <Link href="/packages">View Packages</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link href="/register">Get Started</Link>
          </Button>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Card>
            <CardHeader className="text-center">
              <Wifi className="h-12 w-12 mx-auto text-blue-600 mb-4" />
              <CardTitle>High Speed</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Lightning-fast internet speeds up to 100 Mbps for all your needs.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Shield className="h-12 w-12 mx-auto text-green-600 mb-4" />
              <CardTitle>Secure</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Advanced security features to keep your connection safe and private.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Zap className="h-12 w-12 mx-auto text-yellow-600 mb-4" />
              <CardTitle>Reliable</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                99.9% uptime guarantee with 24/7 technical support.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="text-center">
              <Users className="h-12 w-12 mx-auto text-purple-600 mb-4" />
              <CardTitle>Support</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-center">
                Dedicated customer support team ready to help you anytime.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  )
}
