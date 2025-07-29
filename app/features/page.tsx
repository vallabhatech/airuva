"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function FeaturesPage() {
  const features = [
    {
      title: "AI Skin Tone Analysis",
      description: "Get personalized color recommendations based on your unique Indian skin tone.",
      badge: "BEST SELLER",
      href: "/features/skin-tone-analysis",
    },
    {
      title: "AI Color Palette Generator",
      description: "Discover the perfect colors that complement your skin tone for any occasion.",
      href: "/features/color-palette-generator",
    },
    {
      title: "Virtual Try-On (AR)",
      description: "See how clothes, jewelry, and hairstyles look on you before buying.",
      badge: "NEW",
      href: "/virtual-tryOn",
    },
    {
      title: "Smart Style Calendar",
      description: "Plan outfits based on weather, events, and your schedule with AI recommendations.",
      href: "/features/style-calendar",
    },
    {
      title: "AI Style Assistant",
      description: "Chat with our AI stylist in Telugu, Hindi, or English for personalized fashion advice.",
      href: "/features/style-assistant",
    },
    {
      title: "Private AI Wardrobe",
      description: "Catalog your clothes and get AI-generated outfit suggestions from items you own.",
      badge: "COMING SOON",
      href: "/features/private-wardrobe",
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
          <h1 className="text-4xl font-bold text-gray-900">Revolutionary AI-Powered Features</h1>
          <p className="text-xl text-gray-600">Designed specifically for Indian users</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Link key={index} href={feature.href} className="group">
              <Card className="border-purple-100 hover:shadow-lg transition-transform transform hover:-translate-y-2">
                <CardHeader>
                  <CardTitle>
                    {feature.badge && <Badge className="bg-purple-100 text-purple-700">{feature.badge}</Badge>}
                    <h2 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">
                      {feature.title}
                    </h2>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 group-hover:text-gray-800 transition-colors">{feature.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
