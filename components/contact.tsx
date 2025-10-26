"use client"

import { Button } from "@/components/ui/button"
import { Mail, Linkedin, Phone } from "lucide-react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

export function Contact() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="contact" className="py-20 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        <div className="space-y-8 text-center">
          <div className={`space-y-4 transition-all duration-700 ${isVisible ? "animate-pop-in-3d" : "opacity-0"}`}>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Let's Connect</h2>
            <p className="text-lg text-foreground/60">
              I'm always interested in hearing about new projects and opportunities. Feel free to reach out!
            </p>
          </div>

          <div
            className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-700 ${isVisible ? "animate-pop-in-3d" : "opacity-0"}`}
          >
            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 transition-all duration-300 hover:shadow-2xl active:scale-95 hover-3d-lift"
              style={{ animationDelay: isVisible ? "0.1s" : "0s" }}
            >
              <a href="mailto:hamoshawky995@gmail.com" className="flex items-center gap-2">
                <Mail className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                Email Me
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="transition-all duration-300 hover:border-primary hover:text-primary hover:shadow-md hover:scale-105 active:scale-95 bg-transparent hover-3d-lift"
              style={{ animationDelay: isVisible ? "0.2s" : "0s" }}
            >
              <a
                href="https://www.linkedin.com/in/mohamed-shawky-52ab94248"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Linkedin className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                LinkedIn
              </a>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="transition-all duration-300 hover:border-primary hover:text-primary hover:shadow-md hover:scale-105 active:scale-95 bg-transparent hover-3d-lift"
              style={{ animationDelay: isVisible ? "0.3s" : "0s" }}
            >
              <a href="tel:+201019625214" className="flex items-center gap-2">
                <Phone className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
                Call
              </a>
            </Button>
          </div>

          <div
            className={`pt-8 border-t border-border transition-all duration-700 ${isVisible ? "animate-pop-in-3d" : "opacity-0"}`}
            style={{ animationDelay: isVisible ? "0.4s" : "0s" }}
          >
            <p className="text-sm text-foreground/50 transition-colors duration-300 hover:text-foreground/70">
              Based in Alexandria, Egypt • Open to remote opportunities
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
