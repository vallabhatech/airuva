"use client"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Camera, Upload, Sparkles, RotateCcw, Download, Share2, ArrowLeft } from "lucide-react"
import Link from "next/link"
import { FeatureNavigator } from "@/components/ui/feature-navigator"

// Define the outfit type for better type safety
type Outfit = {
  id: number
  name: string
  color: string
  occasion: string
  price: string
}

export default function VirtualTryOnPage() {
  const [selectedCategory, setSelectedCategory] = useState("sarees")
  const [selectedOutfit, setSelectedOutfit] = useState<Outfit | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [userImage, setUserImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const categories: {
    [key: string]: {
      name: string
      items: Outfit[]
    }
  } = {
    sarees: {
      name: "Sarees",
      items: [
        { id: 1, name: "Silk Saree - Royal Blue", color: "Blue", occasion: "Wedding", price: "₹15,000" },
        { id: 2, name: "Cotton Saree - Floral", color: "Pink", occasion: "Casual", price: "₹3,500" },
        { id: 3, name: "Georgette Saree - Golden", color: "Gold", occasion: "Party", price: "₹8,000" },
        { id: 4, name: "Handloom Saree - Traditional", color: "Red", occasion: "Festival", price: "₹12,000" },
      ],
    },
    lehengas: {
      name: "Lehengas",
      items: [
        { id: 5, name: "Bridal Lehenga - Heavy Work", color: "Red", occasion: "Wedding", price: "₹45,000" },
        { id: 6, name: "Party Lehenga - Sequin", color: "Navy", occasion: "Party", price: "₹18,000" },
        { id: 7, name: "Sangeet Lehenga - Floral", color: "Pink", occasion: "Sangeet", price: "₹25,000" },
        { id: 8, name: "Reception Lehenga - Elegant", color: "Maroon", occasion: "Reception", price: "₹35,000" },
      ],
    },
    kurtis: {
      name: "Kurtis & Suits",
      items: [
        { id: 9, name: "Anarkali Suit - Embroidered", color: "Green", occasion: "Festival", price: "₹5,500" },
        { id: 10, name: "Straight Kurti - Cotton", color: "White", occasion: "Office", price: "₹1,800" },
        { id: 11, name: "Palazzo Set - Printed", color: "Blue", occasion: "Casual", price: "₹2,500" },
        { id: 12, name: "Sharara Set - Party Wear", color: "Purple", occasion: "Party", price: "₹7,000" },
      ],
    },
    western: {
      name: "Western Wear",
      items: [
        { id: 13, name: "Cocktail Dress - Bodycon", color: "Black", occasion: "Party", price: "₹4,500" },
        { id: 14, name: "Maxi Dress - Floral", color: "Yellow", occasion: "Casual", price: "₹2,800" },
        { id: 15, name: "Blazer Set - Formal", color: "Grey", occasion: "Office", price: "₹6,500" },
        { id: 16, name: "Jumpsuit - Elegant", color: "Navy", occasion: "Party", price: "₹3,800" },
      ],
    },
  }

  // Type the event for file input
  const handleImageUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const result = e.target?.result
        if (typeof result === "string") {
          setUserImage(result)
        }
        setIsAnalyzing(true)
        // Simulate AI analysis
        setTimeout(() => {
          setIsAnalyzing(false)
        }, 3000)
      }
      reader.readAsDataURL(file)
    }
  }, [])

  // Type the outfit parameter
  const handleTryOn = (outfit: Outfit) => {
    setSelectedOutfit(outfit)
    if (!userImage) {
      fileInputRef.current?.click()
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-lavender-50 to-violet-50">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-md border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center space-x-2 text-gray-600 hover:text-orange-600">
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
            <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">🪷 Virtual Try-On Studio</Badge>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Virtual Try-On Studio</h1>
          <p className="text-gray-600">Experience AI-powered virtual fitting for your favorite outfits</p>
          {/* Add FeatureNavigator button */}
          <div className="mt-4">
            <FeatureNavigator />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Panel - Outfit Selection */}
          <div className="lg:col-span-1 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Sparkles className="w-5 h-5 text-purple-500" />
                  <span>Choose Your Style</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
                  <TabsList className="grid w-full grid-cols-2 gap-1">
                    <TabsTrigger value="sarees" className="text-xs">
                      Sarees
                    </TabsTrigger>
                    <TabsTrigger value="lehengas" className="text-xs">
                      Lehengas
                    </TabsTrigger>
                  </TabsList>
                  <TabsList className="grid w-full grid-cols-2 gap-1 mt-2">
                    <TabsTrigger value="kurtis" className="text-xs">
                      Kurtis
                    </TabsTrigger>
                    <TabsTrigger value="western" className="text-xs">
                      Western
                    </TabsTrigger>
                  </TabsList>

                  {Object.entries(categories).map(([key, category]) => (
                    <TabsContent key={key} value={key} className="mt-4">
                      <div className="space-y-3">
                        {category.items.map((item) => (
                          <div
                            key={item.id}
                            className={`p-3 border rounded-lg cursor-pointer transition-all ${
                              selectedOutfit?.id === item.id
                                ? "border-purple-500 bg-purple-50"
                                : "border-gray-200 hover:border-orange-300"
                            }`}
                            onClick={() => handleTryOn(item)}
                          >
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium text-sm">{item.name}</h4>
                                <p className="text-xs text-gray-600">
                                  {item.color} • {item.occasion}
                                </p>
                                <p className="text-sm font-semibold text-orange-600 mt-1">{item.price}</p>
                              </div>
                              <div className="w-12 h-12 bg-gradient-to-br from-purple-200 to-violet-200 rounded-lg flex items-center justify-center">
                                <span className="text-xs">👗</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </TabsContent>
                  ))}
                </Tabs>
              </CardContent>
            </Card>
          </div>

          {/* Center Panel - Virtual Try-On */}
          <div className="lg:col-span-2">
            <Card className="h-full">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center space-x-2">
                    <Camera className="w-5 h-5 text-purple-500" />
                    <span>Virtual Fitting Room</span>
                  </CardTitle>
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <RotateCcw className="w-4 h-4 mr-2" />
                      Reset
                    </Button>
                    <Button variant="outline" size="sm">
                      <Download className="w-4 h-4 mr-2" />
                      Save
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <div className="aspect-[3/4] bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl overflow-hidden relative">
                  {!userImage ? (
                    <div className="h-full flex flex-col items-center justify-center space-y-6 p-8">
                      <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-lg">
                        <Camera className="w-10 h-10 text-purple-500" />
                      </div>
                      <div className="text-center space-y-4">
                        <h3 className="text-xl font-semibold text-gray-900">Upload Your Photo</h3>
                        <p className="text-gray-600 max-w-md">
                          Take a photo or upload an existing one to see how outfits look on you with our AI-powered
                          virtual try-on
                        </p>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <Button
                          onClick={() => fileInputRef.current?.click()}
                          className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-orange-600 hover:to-pink-600"
                        >
                          <Upload className="w-4 h-4 mr-2" />
                          Upload Photo
                        </Button>
                        <Button
                          variant="outline"
                          className="border-purple-200 text-purple-600 hover:bg-orange-50 bg-transparent"
                        >
                          <Camera className="w-4 h-4 mr-2" />
                          Take Photo
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="h-full relative">
                      <img src={userImage || "/placeholder.svg"} alt="User" className="w-full h-full object-cover" />

                      {isAnalyzing && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <div className="bg-white rounded-lg p-6 text-center space-y-4">
                            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full flex items-center justify-center mx-auto animate-spin">
                              <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">AI Analysis in Progress</h4>
                              <p className="text-sm text-gray-600">Analyzing body shape and skin tone...</p>
                            </div>
                          </div>
                        </div>
                      )}

                      {selectedOutfit && !isAnalyzing && (
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm rounded-lg p-3">
                          <h4 className="font-medium text-sm">{selectedOutfit.name}</h4>
                          <p className="text-xs text-gray-600">{selectedOutfit.price}</p>
                        </div>
                      )}

                      {!isAnalyzing && (
                        <div className="absolute bottom-4 right-4 space-y-2">
                          <Badge className="bg-green-100 text-green-700">✨ AI Match: 94%</Badge>
                          <Badge className="bg-blue-100 text-blue-700">Perfect for your skin tone</Badge>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* AI Recommendations */}
        {userImage && !isAnalyzing && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-purple-500" />
                <span>AI Style Recommendations</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <h4 className="font-semibold text-green-800 mb-2">Perfect Match</h4>
                  <p className="text-sm text-green-700">
                    This outfit complements your skin tone beautifully and suits your body shape perfectly.
                  </p>
                </div>
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">Style Tip</h4>
                  <p className="text-sm text-blue-700">
                    Consider adding gold jewelry to enhance the traditional look. A statement necklace would be perfect.
                  </p>
                </div>
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-4">
                  <h4 className="font-semibold text-purple-800 mb-2">Occasion Perfect</h4>
                  <p className="text-sm text-purple-700">
                    This outfit is ideal for {selectedOutfit?.occasion.toLowerCase()} events and will make you stand
                    out.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
