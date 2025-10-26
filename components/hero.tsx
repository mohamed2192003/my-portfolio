"use client"

import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Hero() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="about" className="relative overflow-hidden py-20 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <div
            className={`space-y-6 transition-all duration-700 ${isVisible ? "animate-slide-in-3d-left" : "opacity-0"}`}
          >
            <div className="space-y-2">
              <p className="text-sm font-medium text-primary animate-pop-in-3d stagger-3d-1">Welcome to my portfolio</p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground animate-pop-in-3d stagger-3d-2">
                Mohamed Shawky
              </h1>
              <p className="text-xl text-foreground/70 animate-pop-in-3d stagger-3d-3">
                Data Analyst & Front-End Developer
              </p>
            </div>

            <p className="text-lg text-foreground/60 leading-relaxed max-w-lg animate-pop-in-3d stagger-3d-4">
              I transform data into actionable insights and build responsive, user-friendly web applications. With
              expertise in Python, SQL, Power BI, React, and Next.js, I bridge the gap between data science and web
              development.
            </p>

            <div className="flex flex-wrap gap-4 pt-4 animate-pop-in-3d stagger-3d-5">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:shadow-2xl active:scale-95 hover-3d-lift"
              >
                <a href="#projects" className="flex items-center gap-2">
                  View My Work
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="transition-all duration-300 hover:border-primary hover:text-primary hover:shadow-md bg-transparent hover:bg-primary/5 hover-3d-lift"
              >
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>

            <div className="flex gap-6 pt-4 animate-pop-in-3d stagger-3d-6">
              <a
                href="https://www.linkedin.com/in/mohamed-shawky-52ab94248"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block hover-3d-rotate"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block hover-3d-rotate"
              >
                GitHub
              </a>
              <a
                href="mailto:hamoshawky995@gmail.com"
                className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block hover-3d-rotate"
              >
                Email
              </a>
            </div>
          </div>

          <div
            className={`relative h-96 sm:h-full min-h-96 rounded-lg bg-gradient-to-br from-primary/20 to-accent/20 border border-border flex items-center justify-center group cursor-pointer transition-all duration-300 ${isVisible ? "animate-slide-in-3d" : "opacity-0"} hover-3d-tilt`}
          >
            <div className="text-center animate-float3d">
              <div className="text-6xl font-bold text-primary/30 transition-all duration-300 group-hover:text-primary/50 group-hover:scale-110">
                MS
              </div>
              <p className="text-foreground/40 mt-4 transition-all duration-300 group-hover:text-foreground/60">
                Data • Development • Design
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
