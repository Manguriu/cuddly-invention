"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { Phone, Mail, MessageCircle, Clock, CheckCircle } from "lucide-react"
import HypersonicLoader from "@/components/HypersonicLoader"

export default function UserSupport() {
  const [user, setUser] = useState(null)
  const [ticketForm, setTicketForm] = useState({
    subject: "",
    category: "technical",
    message: "",
  })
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
  }, [router])

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000))

      toast({
        title: "Support ticket created",
        description: "We'll get back to you within 24 hours.",
      })

      setTicketForm({ subject: "", category: "technical", message: "" })
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to create support ticket. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  if (!user) return <div><HypersonicLoader/></div>

  const supportTickets = [
    {
      id: "TK001",
      subject: "Internet connection issues",
      status: "resolved",
      created: "2024-01-10",
      category: "Technical",
    },
    {
      id: "TK002",
      subject: "Billing inquiry",
      status: "open",
      created: "2024-01-15",
      category: "Billing",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Support Center</h1>
        <p className="text-gray-600">Get help with your internet service</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Contact Information */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Us</CardTitle>
            <CardDescription>Multiple ways to reach our support team</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <Phone className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium">Phone Support</p>
                <p className="text-sm text-gray-600">+254 700 123 456</p>
                <p className="text-xs text-gray-500">Available 24/7</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <Mail className="h-5 w-5 text-green-600" />
              <div>
                <p className="font-medium">Email Support</p>
                <p className="text-sm text-gray-600">support@wifibilling.com</p>
                <p className="text-xs text-gray-500">Response within 24 hours</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 border rounded-lg">
              <MessageCircle className="h-5 w-5 text-purple-600" />
              <div>
                <p className="font-medium">Live Chat</p>
                <p className="text-sm text-gray-600">Chat with our agents</p>
                <p className="text-xs text-gray-500">Available 9 AM - 6 PM</p>
              </div>
            </div>

            <Button className="w-full">Start Live Chat</Button>
          </CardContent>
        </Card>

        {/* Create Support Ticket */}
        <Card>
          <CardHeader>
            <CardTitle>Create Support Ticket</CardTitle>
            <CardDescription>Submit a detailed support request</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitTicket} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject">Subject</Label>
                <Input
                  id="subject"
                  value={ticketForm.subject}
                  onChange={(e) => setTicketForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Brief description of your issue"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  value={ticketForm.category}
                  onChange={(e) => setTicketForm((prev) => ({ ...prev, category: e.target.value }))}
                  className="w-full p-2 border rounded-md"
                >
                  <option value="technical">Technical Issue</option>
                  <option value="billing">Billing Question</option>
                  <option value="account">Account Management</option>
                  <option value="general">General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  value={ticketForm.message}
                  onChange={(e) => setTicketForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Describe your issue in detail..."
                  rows={4}
                  required
                />
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? "Creating Ticket..." : "Submit Ticket"}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* My Support Tickets */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>My Support Tickets</CardTitle>
            <CardDescription>Track your support requests</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {supportTickets.map((ticket) => (
                <div key={ticket.id} className="flex items-center justify-between p-4 border rounded-lg">
                  <div className="flex items-center gap-4">
                    {ticket.status === "resolved" ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <Clock className="h-5 w-5 text-yellow-600" />
                    )}
                    <div>
                      <p className="font-medium">{ticket.subject}</p>
                      <p className="text-sm text-gray-600">
                        #{ticket.id} • {ticket.category}
                      </p>
                      <p className="text-xs text-gray-500">Created: {new Date(ticket.created).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <Badge
                    variant={ticket.status === "resolved" ? "default" : "secondary"}
                    className={ticket.status === "resolved" ? "bg-green-500" : "bg-yellow-500"}
                  >
                    {ticket.status.toUpperCase()}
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
