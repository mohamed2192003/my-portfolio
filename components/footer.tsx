export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/30 py-8 animate-fadeInUp">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-foreground/60 transition-colors duration-300 hover:text-foreground/80">
            © 2025 Mohamed Shawky. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/mohamed-shawky-52ab94248"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/mohamed2192003?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block"
            >
              GitHub
            </a>
            <a
              href="mailto:hamoshawky995@gmail.com"
              className="text-sm text-foreground/60 hover:text-primary transition-all duration-300 hover:scale-110 hover:-translate-y-1 inline-block"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
