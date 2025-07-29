"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PricingPage() {
  type ButtonVariant = "link" | "default" | "secondary" | "destructive" | "outline" | "ghost";

  const plans: {
    name: string;
    price: string;
    features: string[];
    buttonText: string;
    buttonVariant: ButtonVariant;
    badge?: string;
  }[] = [
    {
      name: "Basic",
      price: "₹0/month",
      features: [
        "5 outfit analyses per month",
        "Basic color recommendations",
        "Style journal",
        "1 Indian language support",
      ],
      buttonText: "Get Started",
      buttonVariant: "outline",
    },
    {
      name: "Premium",
      price: "₹299/month",
      features: [
        "Unlimited outfit analyses",
        "Advanced skin tone matching",
        "Virtual try-on (AR)",
        "Smart wardrobe organizer",
        "3 Indian language support",
        "Priority support",
      ],
      buttonText: "Choose Premium",
      buttonVariant: "default",
      badge: "MOST POPULAR",
    },
    {
      name: "Professional",
      price: "₹799/month",
      features: [
        "Everything in Premium",
        "1-on-1 style consultation",
        "Personal shopping assistant",
        "Exclusive trend reports",
        "All Indian languages",
        "Business expense tracking",
      ],
      buttonText: "Go Professional",
      buttonVariant: "default",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-lavender-50 to-violet-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Return to Home Button */}
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="border-purple-200 text-purple-600 hover:bg-purple-50">
              ← Return to Home
            </Button>
          </Link>
        </div>

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900">Simple, Transparent Pricing</h1>
          <p className="text-xl text-gray-600">Affordable plans designed for Indian users</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card key={index} className="border-purple-100 hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-center">
                  {plan.badge && <Badge className="bg-purple-100 text-purple-700">{plan.badge}</Badge>}
                  <h2 className="text-2xl font-bold text-gray-900">{plan.name}</h2>
                  <p className="text-xl text-purple-600">{plan.price}</p>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-gray-600">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <span className="w-4 h-4 bg-purple-500 rounded-full mr-2"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="mt-6 text-center">
                  <Button variant={plan.buttonVariant}>{plan.buttonText}</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
