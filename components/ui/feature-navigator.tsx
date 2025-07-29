import { useState } from "react"
import Link from "next/link"
import { ChevronDown } from "lucide-react"

const features = [
  { label: "Virtual Try-On", href: "/virtual-tryOn" },
  { label: "Smart Wardrobe", href: "/wardrobe" },
  // Add more features/pages as needed
]

export function FeatureNavigator() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative inline-block">
      <button
        className="flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-purple-500 to-violet-500 text-white font-semibold shadow hover:from-purple-600 hover:to-violet-600 focus:outline-none"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="true"
        aria-expanded={open}
      >
        Navigate Features
        <ChevronDown className="ml-2 w-4 h-4" />
      </button>
      {open && (
        <div className="absolute z-10 mt-2 w-48 bg-white border border-purple-100 rounded-lg shadow-lg">
          {features.map((feature) => (
            <Link
              key={feature.href}
              href={feature.href}
              className="block px-4 py-2 text-gray-700 hover:bg-purple-50 hover:text-purple-700 rounded transition-colors"
              onClick={() => setOpen(false)}
            >
              {feature.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
