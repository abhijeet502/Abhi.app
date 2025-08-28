"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const FloatingShape = ({
  type,
  color,
  size,
  top,
  left,
  delay = 0,
}: {
  type: "circle" | "star" | "heart" | "diamond"
  color: string
  size: string
  top: string
  left: string
  delay?: number
}) => {
  const shapes = {
    circle: "●",
    star: "✦",
    heart: "♥",
    diamond: "♦",
  }

  return (
    <div
      className={`absolute ${color} ${size} animate-bounce opacity-60`}
      style={{
        top,
        left,
        animationDelay: `${delay}s`,
        animationDuration: "3s",
      }}
    >
      {shapes[type]}
    </div>
  )
}

export default function InteractiveStory() {
  const [currentScreen, setCurrentScreen] = useState(0)

  const screens = [
    {
      icon: "💫",
      title: "I have something to tell you...",
      subtitle: "Something that's been on my mind",
      buttonText: "Continue",
      buttonStyle: "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600",
    },
    {
      icon: "✨",
      title: "You make me smile",
      subtitle: "Even on my darkest days",
      buttonText: "Tell me more",
      buttonStyle: "bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600",
    },
    {
      icon: "🌟",
      title: "Every conversation we have",
      subtitle: "Brightens my entire week",
      buttonText: "Really?",
      buttonStyle: "bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600",
    },
    {
      icon: "💝",
      title: "I think you're amazing",
      subtitle: "And I wanted you to know",
      buttonText: "Start Over",
      buttonStyle: "bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600",
    },
  ]

  const handleNext = () => {
    if (currentScreen < screens.length - 1) {
      setCurrentScreen(currentScreen + 1)
    } else {
      setCurrentScreen(0)
    }
  }

  const currentScreenData = screens[currentScreen]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-pink-100 to-purple-100 relative overflow-hidden flex items-center justify-center p-4">
      {/* Floating decorative elements */}
      <FloatingShape type="circle" color="text-yellow-400" size="text-4xl" top="10%" left="15%" delay={0} />
      <FloatingShape type="star" color="text-purple-400" size="text-2xl" top="20%" left="80%" delay={1} />
      <FloatingShape type="heart" color="text-pink-400" size="text-3xl" top="70%" left="10%" delay={2} />
      <FloatingShape type="diamond" color="text-blue-400" size="text-2xl" top="15%" left="70%" delay={0.5} />
      <FloatingShape type="circle" color="text-cyan-400" size="text-xl" top="60%" left="85%" delay={1.5} />
      <FloatingShape type="star" color="text-yellow-300" size="text-lg" top="80%" left="60%" delay={2.5} />
      <FloatingShape type="circle" color="text-purple-300" size="text-2xl" top="40%" left="5%" delay={3} />
      <FloatingShape type="heart" color="text-pink-300" size="text-xl" top="30%" left="90%" delay={1.8} />
      <FloatingShape type="diamond" color="text-blue-300" size="text-3xl" top="85%" left="25%" delay={0.8} />
      <FloatingShape type="star" color="text-cyan-300" size="text-2xl" top="5%" left="45%" delay={2.2} />

      {/* Main content card */}
      <Card className="w-full max-w-md bg-white/90 backdrop-blur-sm shadow-2xl border-0 p-8 text-center space-y-6 animate-in fade-in-50 duration-500">
        <div className="text-6xl mb-4 animate-pulse">{currentScreenData.icon}</div>

        <div className="space-y-4">
          <h1 className="text-2xl font-semibold text-purple-600 leading-relaxed">{currentScreenData.title}</h1>

          <p className="text-lg text-purple-500 leading-relaxed">{currentScreenData.subtitle}</p>
        </div>

        <Button
          onClick={handleNext}
          className={`${currentScreenData.buttonStyle} text-white font-medium px-8 py-3 rounded-full text-lg shadow-lg transform transition-all duration-200 hover:scale-105 hover:shadow-xl border-0`}
        >
          {currentScreenData.buttonText}
        </Button>

        {/* Progress indicator */}
        <div className="flex justify-center space-x-2 pt-4">
          {screens.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentScreen ? "bg-purple-500 w-6" : "bg-purple-200"
              }`}
            />
          ))}
        </div>
      </Card>
    </div>
  )
}
