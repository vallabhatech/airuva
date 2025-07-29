"use client"

// Wardrobe page for managing and analyzing wardrobe items
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Shirt, Search, Filter, Plus, TrendingUp, Heart, ArrowLeft, BarChart3, Sparkles } from "lucide-react"
import Link from "next/link"
import { FeatureNavigator } from "@/components/ui/feature-navigator"

export default function WardrobePage() {
  // State for search and category filter
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  // Sample wardrobe items data
  const wardrobeItems = [
    {
      id: 1,
      name: "Silk Saree - Royal Blue",
      category: "sarees",
      color: "Blue",
      brand: "Fabindia",
      price: "₹15,000",
      purchaseDate: "2024-01-15",
      wornCount: 3,
      lastWorn: "2024-01-20",
      occasion: "Wedding",
      season: "All",
      image: "/placeholder.svg?height=200&width=150",
    },
    {
      id: 2,
      name: "Cotton Kurti - Floral Print",
      category: "kurtis",
      color: "Pink",
      brand: "W",
      price: "₹2,500",
      purchaseDate: "2024-02-10",
      wornCount: 8,
      lastWorn: "2024-01-25",
      occasion: "Casual",
      season: "Summer",
      image: "/placeholder.svg?height=200&width=150",
    },
    {
      id: 3,
      name: "Party Lehenga - Sequin Work",
      category: "lehengas",
      color: "Gold",
      brand: "Kalki Fashion",
      price: "₹25,000",
      purchaseDate: "2023-12-05",
      wornCount: 2,
      lastWorn: "2024-01-01",
      occasion: "Party",
      season: "Winter",
      image: "/placeholder.svg?height=200&width=150",
    },
    {
      id: 4,
      name: "Formal Blazer Set",
      category: "western",
      color: "Black",
      brand: "Zara",
      price: "₹8,500",
      purchaseDate: "2024-01-20",
      wornCount: 5,
      lastWorn: "2024-01-28",
      occasion: "Office",
      season: "All",
      image: "/placeholder.svg?height=200&width=150",
    },
    {
      id: 5,
      name: "Anarkali Suit - Embroidered",
      category: "kurtis",
      color: "Green",
      brand: "Biba",
      price: "₹4,500",
      purchaseDate: "2023-11-15",
      wornCount: 4,
      lastWorn: "2024-01-15",
      occasion: "Festival",
      season: "Winter",
      image: "/placeholder.svg?height=200&width=150",
    },
    {
      id: 6,
      name: "Maxi Dress - Floral",
      category: "western",
      color: "Yellow",
      brand: "H&M",
      price: "₹3,200",
      purchaseDate: "2024-01-10",
      wornCount: 6,
      lastWorn: "2024-01-22",
      occasion: "Casual",
      season: "Summer",
      image: "/placeholder.svg?height=200&width=150",
    },
  ]

  // Analytics calculations
  const analytics = {
    totalItems: wardrobeItems.length,
    totalValue: wardrobeItems.reduce(
      (sum, item) => sum + Number.parseInt(item.price.replace("₹", "").replace(",", "")),
      0,
    ),
    mostWorn: wardrobeItems.reduce((prev, current) => (prev.wornCount > current.wornCount ? prev : current)),
    leastWorn: wardrobeItems.reduce((prev, current) => (prev.wornCount < current.wornCount ? prev : current)),
    avgCostPerWear: 0,
  }

  analytics.avgCostPerWear = Math.round(
    analytics.totalValue / wardrobeItems.reduce((sum, item) => sum + item.wornCount, 0),
  )

  // Filter items by search and category
  const filteredItems = wardrobeItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.color.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-lavender-50 to-violet-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-purple-600">
                <ArrowLeft className="w-5 h-5" />
                <span>Back to Home</span>
              </Link>
              <div className="h-6 w-px bg-gray-300" />
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">R</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  RUVA
                </span>
              </div>
            </div>
            <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">👗 Smart Wardrobe</Badge>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">My Smart Wardrobe</h1>
          <p className="text-gray-600">Organize, analyze, and optimize your fashion collection with AI insights</p>
          {/* Add FeatureNavigator button */}
          <div className="mt-4">
            <FeatureNavigator />
          </div>
        </div>

        {/* Analytics cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Items</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.totalItems}</p>
                </div>
                <Shirt className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Value</p>
                  <p className="text-2xl font-bold text-gray-900">₹{analytics.totalValue.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Most Worn</p>
                  <p className="text-lg font-bold text-gray-900">{analytics.mostWorn.name.split(" - ")[0]}</p>
                  <p className="text-sm text-gray-500">{analytics.mostWorn.wornCount} times</p>
                </div>
                <Heart className="w-8 h-8 text-red-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Avg Cost/Wear</p>
                  <p className="text-2xl font-bold text-gray-900">₹{analytics.avgCostPerWear}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Search and filter controls */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search by name, brand, or color..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  className="border-purple-200 text-purple-600 hover:bg-purple-50 bg-transparent"
                >
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
                <Button className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600">
                  <Plus className="w-4 h-4 mr-2" />
                  Add Item
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Category tabs and wardrobe item cards */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-8">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="all">All Items</TabsTrigger>
            <TabsTrigger value="sarees">Sarees</TabsTrigger>
            <TabsTrigger value="lehengas">Lehengas</TabsTrigger>
            <TabsTrigger value="kurtis">Kurtis</TabsTrigger>
            <TabsTrigger value="western">Western</TabsTrigger>
          </TabsList>

          <TabsContent value={selectedCategory} className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item) => (
                <Card key={item.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="aspect-[3/4] bg-gradient-to-br from-gray-100 to-gray-200 relative">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-white/90 text-gray-700">{item.wornCount}x worn</Badge>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="space-y-2">
                      <h3 className="font-semibold text-gray-900 line-clamp-2">{item.name}</h3>
                      <p className="text-sm text-gray-600">
                        {item.brand} • {item.color}
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="font-semibold text-purple-600">{item.price}</span>
                        <Badge variant="outline" className="text-xs">
                          {item.occasion}
                        </Badge>
                      </div>
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>Last worn: {item.lastWorn}</span>
                        <span>
                          Cost/wear: ₹
                          {Math.round(Number.parseInt(item.price.replace("₹", "").replace(",", "")) / item.wornCount)}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* AI Insights section */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              <span>AI Wardrobe Insights</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-blue-800 mb-2">Style Pattern</h4>
                <p className="text-sm text-blue-700">
                  You prefer traditional wear for special occasions and casual western wear for daily use. Consider
                  adding more fusion pieces to bridge the gap.
                </p>
              </div>
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-green-800 mb-2">Cost Optimization</h4>
                <p className="text-sm text-green-700">
                  Your {analytics.mostWorn.name.split(" - ")[0]} has the best cost-per-wear ratio. Consider similar
                  styles for better wardrobe ROI.
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                <h4 className="font-semibold text-purple-800 mb-2">Seasonal Gap</h4>
                <p className="text-sm text-purple-700">
                  You have limited summer options. Consider adding light cotton kurtis and breathable fabrics for the
                  upcoming season.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
