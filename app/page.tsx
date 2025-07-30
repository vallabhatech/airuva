"use client"

import { useState } from "react"
import { motion } from "framer-motion" // Import framer-motion for animations
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Camera, Shirt, Heart, Globe, ArrowRight } from "lucide-react"
import Link from "next/link"
import { FeatureNavigator } from "@/components/ui/feature-navigator"
import { AnimatedBackgroundPattern } from "@/components/AnimatedBackgroundPattern"

export default function HomePage() {
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const features = [
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "AI-Powered Styling",
      description: "Get personalized recommendations based on your body shape, skin tone, and cultural preferences",
      href: "/",
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: "Virtual Try-On",
      description: "Experience AR-powered fitting for sarees, lehengas, kurtis, and western wear",
      href: "/virtual-tryOn",
    },
    {
      icon: <Shirt className="w-6 h-6" />,
      title: "Smart Wardrobe",
      description: "Organize your digital closet with AI-assisted outfit planning and analytics",
      href: "/wardrobe",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "India-First Design",
      description: "Multilingual support with regional trends and festive styling modes",
      href: "/",
    },
  ]

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "Mumbai",
      text: "RUVA helped me find the perfect saree for my sister's wedding. The AI understood exactly what I needed!",
      rating: 5,
      image: "/PriyaSharma.jpg",
    },
    {
      name: "Arjun Patel",
      location: "Bangalore",
      text: "Finally, an app that gets Indian fashion. The virtual try-on for kurtas is incredible!",
      rating: 5,
      image: "/Arjun Patel.png",
    },
    {
      name: "Meera Reddy",
      location: "Hyderabad",
      text: "Love how it suggests outfits for different festivals. It's like having a personal stylist!",
      rating: 5,
      image: "/Meera Reddy.jpeg",
    },
  ]

  const featureVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.3, // Delay based on index
        duration: 0.5,
      },
    }),
  }

  const textBoxes = [
    "Discover the latest trends in fashion.",
    "Personalized recommendations just for you.",
    "AI-powered insights for your wardrobe.",
    "Celebrate your unique style with RUVA.",
  ]

  const textBoxVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.3, // Delay based on index
        duration: 0.5,
      },
    }),
  }

  const zoomableImages = [
    { src: "/dis1.jpg", alt: "Image 1" },
    { src: "/dis2.jpeg", alt: "Image 2" },
    { src: "/dis3.jpeg", alt: "Image 3" },
    { src: "/dis4.jpeg", alt: "Image 4" },
  ]

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-purple-50 via-lavender-50 to-violet-50 overflow-hidden">
      <AnimatedBackgroundPattern pattern="dots" className="absolute inset-0 z-0" />
      <div className="relative z-10">
        {/* Navbar */}
        <nav className="bg-white/80 backdrop-blur-md border-b border-purple-100 sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">R</span>
                </div>
                <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                  RUVA
                </span>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <Link href="/" className="text-gray-700 hover:text-purple-600 transition-colors">
                  Home
                </Link>
                <Link href="/features" className="text-gray-700 hover:text-purple-600 transition-colors">
                  Features
                </Link>
                <Link href="/pricing" className="text-gray-700 hover:text-purple-600 transition-colors">
                  Pricing
                </Link>
                <Button variant="outline" className="border-purple-200 text-purple-600 hover:bg-purple-100 bg-transparent">
                  Sign In
                </Button>
                <Button
                  className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600"
                  onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        </nav>

        {/* Hero */}
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">
                    🪷 India's First AI Fashion Stylist
                  </Badge>
                  <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                    Style Your Soul with{" "}
                    <span className="bg-gradient-to-r from-purple-600 to-violet-600 bg-clip-text text-transparent">
                      AI Intelligence
                    </span>
                  </h1>
                  <p className="text-xl text-gray-600 leading-relaxed">
                    Discover personalized fashion recommendations rooted in Indian culture. From traditional sarees to modern fusion wear - let AI be your personal stylist.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="bg-gradient-to-r from-purple-500 to-violet-500 hover:from-purple-600 hover:to-violet-600 text-white px-8 py-3">
                    <Camera className="w-5 h-5 mr-2" />
                    Try Virtual Styling
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-purple-200 text-purple-600 hover:bg-purple-50 px-8 py-3 bg-transparent"
                    onClick={() => document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" })}
                  >
                    Get Started
                  </Button>
                </div>
              </div>

              {/* Replace upload box with zoomable image */}
              <div className="relative">
                <div className="relative bg-gradient-to-br from-orange-100 to-pink-100 rounded-3xl p-8 shadow-2xl">
                  <div className="aspect-[4/5] bg-white rounded-2xl shadow-lg overflow-hidden group">
                    <img
                      src="/homeimage.jpg?cache-bust=1" // Prevent caching
                      alt="Zoomable Preview"
                      loading="lazy" // Lazy load the image
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="absolute -top-4 -right-4 bg-white rounded-full p-3 shadow-lg">
                    <Camera className="w-6 h-6 text-orange-500" />
                  </div>
                  <div className="absolute -bottom-4 -left-4 bg-white rounded-full p-3 shadow-lg">
                    <Heart className="w-6 h-6 text-pink-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <Badge className="bg-purple-100 text-purple-700 hover:bg-purple-100">✨ Powered by AI</Badge>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Fashion Intelligence for Modern India</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Experience the perfect blend of traditional Indian fashion wisdom and cutting-edge AI technology
              </p>
              <div className="flex justify-center mt-4">
                <FeatureNavigator />
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  custom={index}
                  variants={featureVariants}
                >
                  <Card className="border-purple-100 hover:shadow-lg transition-shadow duration-300 cursor-pointer hover:border-purple-400">
                    <CardContent className="p-6 text-center space-y-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center mx-auto text-white">
                        {feature.icon}
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900">{feature.title}</h3>
                      <p className="text-gray-600">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose RUVA Section */}
        <section id="why-choose-ruva" className="py-20 bg-gradient-to-br from-violet-50 to-purple-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12">
            {/* Text Boxes */}
            <div>
              <div className="text-center space-y-4 mb-16">
                <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Why Choose RUVA?</h2>
                <p className="text-xl text-gray-600">Explore the benefits of using RUVA for your styling needs.</p>
              </div>
              <div className="space-y-8">
                {textBoxes.map((text, index) => (
                  <motion.div
                    key={index}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.5 }}
                    custom={index}
                    variants={textBoxVariants}
                    className="bg-white shadow-lg rounded-lg p-6 border border-purple-200"
                  >
                    <p className="text-lg text-gray-700">{text}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Styled Zoomable Image Boxes */}
            <div className="grid grid-cols-2 gap-4">
              {zoomableImages.map((image, index) => (
                <div
                  key={index}
                  className="relative bg-white rounded-lg shadow-lg overflow-hidden group border border-purple-200 hover:shadow-xl transition-shadow duration-300"
                  style={{ height: "150px" }} // Adjust height to fit beside text boxes
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-sm font-medium">{image.alt}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center space-y-4 mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">Loved by Fashion Enthusiasts</h2>
              <p className="text-xl text-gray-600">See what our users are saying about their RUVA experience</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="border-purple-100">
                  <CardContent className="p-6 space-y-4">
                    <div className="flex space-x-1">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Heart key={i} className="w-4 h-4 text-red-500 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-700 italic">"{testimonial.text}"</p>
                    <div className="flex items-center space-x-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">{testimonial.name}</p>
                        <p className="text-sm text-gray-600">{testimonial.location}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-r from-purple-500 to-violet-500">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <div className="space-y-8 text-white">
              <h2 className="text-3xl lg:text-4xl font-bold">Ready to Transform Your Style?</h2>
              <p className="text-xl opacity-90">
                Join thousands of fashion-forward Indians who trust RUVA for their styling needs
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" className="bg-white text-purple-600 hover:bg-gray-100 px-8 py-3">
                  <Camera className="w-5 h-5 mr-2" />
                  Start Styling Now
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-purple-600 px-8 py-3 bg-transparent"
                  onClick={() =>
                    window.open(
                      "https://docs.google.com/document/d/1NvW6FoWS1vhpxci84ORfIQk8fHGLAhkgQBZyBzAC0DA/edit?usp=drivesdk",
                      "_blank"
                    )
                  }
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-violet-500 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">R</span>
                  </div>
                  <span className="text-xl font-bold">RUVA</span>
                </div>
                <p className="text-gray-400">
                  India's AI-powered personal stylist platform. Rooted in culture, powered by intelligence.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Product</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="#" className="hover:text-white transition-colors">AI Styling</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Virtual Try-On</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Smart Wardrobe</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Style Analytics</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Company</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="#" className="hover:text-white transition-colors">About Us</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Press</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-4">Support</h3>
                <ul className="space-y-2 text-gray-400">
                  <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">Terms of Service</Link></li>
                  <li><Link href="#" className="hover:text-white transition-colors">API Docs</Link></li>
                </ul>
              </div>
            </div>
            <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
              <p>&copy; 2024 RUVA. Made with ❤️ in India. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
