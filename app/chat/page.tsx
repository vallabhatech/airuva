"use client"

import { useChat } from "ai/react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Send, Sparkles, ArrowLeft, Camera, Shirt, Heart } from "lucide-react"
import Link from "next/link"

export default function ChatPage() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    api: "/api/chat",
  })

  const [selectedSuggestion, setSelectedSuggestion] = useState("")

  const suggestions = [
    "What should I wear for a wedding in Mumbai?",
    "Suggest casual outfits for college",
    "Help me style a saree for Diwali",
    "What colors suit my skin tone?",
    "Recommend fusion wear for office",
    "How to style a lehenga for sangeet?",
  ]

  const handleSuggestionClick = (suggestion: string) => {
    setSelectedSuggestion(suggestion)
    handleInputChange({ target: { value: suggestion } } as any)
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
            <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">🤖 AI Style Assistant</Badge>
          </div>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Card className="h-[calc(100vh-12rem)] flex flex-col">
          <CardHeader className="border-b border-purple-100">
            <CardTitle className="flex items-center space-x-2">
              <Sparkles className="w-5 h-5 text-purple-500" />
              <span>Chat with RUVA</span>
            </CardTitle>
            <p className="text-sm text-gray-600">
              Your AI fashion stylist is here to help with personalized style advice
            </p>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {messages.length === 0 ? (
                <div className="text-center space-y-6 py-12">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-500 rounded-full flex items-center justify-center mx-auto">
                    <Sparkles className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Welcome to RUVA AI Stylist! 👋</h3>
                    <p className="text-gray-600 max-w-md mx-auto">
                      I'm here to help you with personalized fashion advice, styling tips, and outfit recommendations
                      tailored for Indian fashion and culture.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-gray-700">Try asking me:</p>
                    <div className="grid md:grid-cols-2 gap-2 max-w-2xl mx-auto">
                      {suggestions.map((suggestion, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          className="text-left justify-start h-auto p-3 border-purple-200 hover:bg-purple-50 hover:border-purple-300 bg-transparent"
                          onClick={() => handleSuggestionClick(suggestion)}
                        >
                          <span className="text-sm">{suggestion}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                messages.map((message) => (
                  <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`flex space-x-3 max-w-3xl ${message.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
                    >
                      <Avatar className="w-8 h-8">
                        <AvatarFallback
                          className={
                            message.role === "user"
                              ? "bg-blue-500 text-white"
                              : "bg-gradient-to-r from-purple-500 to-violet-500 text-white"
                          }
                        >
                          {message.role === "user" ? "U" : "R"}
                        </AvatarFallback>
                      </Avatar>
                      <div
                        className={`rounded-lg px-4 py-3 ${
                          message.role === "user"
                            ? "bg-blue-500 text-white"
                            : "bg-white border border-purple-100 text-gray-900"
                        }`}
                      >
                        <div className="prose prose-sm max-w-none">
                          {message.content.split("\n").map((line, index) => (
                            <p
                              key={index}
                              className={`${index === 0 ? "" : "mt-2"} ${message.role === "user" ? "text-white" : "text-gray-900"}`}
                            >
                              {line}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex space-x-3 max-w-3xl">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback className="bg-gradient-to-r from-purple-500 to-violet-500 text-white">
                        R
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-white border border-purple-100 rounded-lg px-4 py-3">
                      <div className="flex space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></div>
                        <div
                          className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        ></div>
                        <div
                          className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Input Area */}
            <div className="border-t border-purple-100 p-6">
              <form onSubmit={handleSubmit} className="flex space-x-4">
                <div className="flex-1 relative">
                  <Input
                    value={input}
                    onChange={handleInputChange}
                    placeholder="Ask me about fashion, styling, or outfit recommendations..."
                    className="pr-12 border-purple-200 focus:border-purple-400 focus:ring-purple-400"
                    disabled={isLoading}
                  />
                  <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex space-x-1">
                    <Button type="button" size="sm" variant="ghost" className="h-6 w-6 p-0 hover:bg-orange-100">
                      <Camera className="w-4 h-4 text-gray-400" />
                    </Button>
                  </div>
                </div>
                <Button
                  type="submit"
                  disabled={isLoading || !input.trim()}
                  className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-orange-600 hover:to-pink-600"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </form>

              <div className="flex items-center justify-center mt-4 space-x-6 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <Shirt className="w-3 h-3" />
                  <span>Fashion Expert</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Heart className="w-3 h-3" />
                  <span>Cultural Aware</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Powered</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
