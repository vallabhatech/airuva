import React from "react"
import { motion } from "framer-motion"

interface AnimatedBackgroundPatternProps {
  pattern?: "dots" | "geometric" | "waves" | "hexagons" | "circles"
  className?: string
}

export function AnimatedBackgroundPattern({
  pattern = "dots",
  className = "",
}: AnimatedBackgroundPatternProps) {
  const renderAnimatedPattern = () => {
    switch (pattern) {
      case "dots":
        return (
          <div className="absolute inset-0 overflow-hidden">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute rounded-full bg-purple-200"
                style={{
                  width: Math.random() * 8 + 2,
                  height: Math.random() * 8 + 2,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  opacity: Math.random() * 0.6 + 0.2,
                }}
                animate={{
                  y: [0, -20, 0],
                  opacity: [0.2, 0.8, 0.2],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: Math.random() * 4 + 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                  ease: "easeInOut",
                }}
              />
            ))}
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      {renderAnimatedPattern()}
    </div>
  )
}

