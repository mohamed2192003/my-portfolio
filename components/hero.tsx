"use client"

import { ArrowRight } from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Hero() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-12">
          {/* ===== Image Section ===== */}
          <div
            className={`relative w-full aspect-[3/4] sm:aspect-[2/3] md:aspect-[3/4] lg:aspect-[4/5] rounded-2xl overflow-hidden group cursor-pointer border border-primary/20 transition-all duration-700 ${
              isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-10"
            } hover:border-primary/50 hover:shadow-xl`}
          >
            <Image
              src="/images/profile.jpg"
              alt="Mohamed Shawky - Professional Headshot"
              fill
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 600px"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />

            {/* Gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* ===== Text Section ===== */}
          <div
            className={`space-y-6 transition-all duration-700 delay-200 ${
              isVisible ? "animate-fade-in-left" : "opacity-0 -translate-x-10"
            }`}
          >
            <div className="space-y-2">
              <p className="text-sm font-medium text-primary">Welcome to my portfolio</p>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground">
                Mohamed Shawky
              </h1>
              <p className="text-xl text-foreground/70">Data Analyst & Front-End Developer</p>
            </div>

            <p className="text-base sm:text-lg text-foreground/60 leading-relaxed max-w-lg">
              I transform data into actionable insights and build responsive, user-friendly web applications. With
              expertise in Python, SQL, Power BI, React, and Next.js, I bridge the gap between data science and web
              development.
            </p>

            <div className="flex flex-wrap gap-4 pt-4">
              <Button
                asChild
                size="lg"
                className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:shadow-2xl active:scale-95"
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
                className="transition-all duration-300 hover:border-primary hover:text-primary hover:bg-primary/5 bg-transparent"
              >
                <a href="#contact">Get in Touch</a>
              </Button>
            </div>

            <div className="flex gap-6 pt-6 flex-wrap">
              <a
                href="https://www.linkedin.com/in/mohamed-shawky-52ab94248"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110"
              >
                LinkedIn
              </a>
              <a
                href="https://github.com/mohamed2192003"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110"
              >
                GitHub
              </a>
              <a
                href="mailto:hamoshawky995@gmail.com"
                aria-label="Send Email"
                className="text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110"
              >
                Email
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
