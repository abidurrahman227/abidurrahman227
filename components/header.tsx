"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/90 backdrop-blur-lg border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-lg bg-primary flex items-center justify-center glow-purple">
              <span className="text-primary-foreground font-bold text-lg lg:text-xl">B</span>
            </div>
            <span className="text-foreground font-bold text-lg lg:text-xl">BrandUp Creative</span>
          </div>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground glow-purple">
            <a href="#contact">Book a Call</a>
          </Button>
        </div>
      </div>
    </header>
  )
}
