"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const projects = [
  {
    title: "E-Commerce Frontend (Fresh Cart)",
    description: "Interactive e-commerce platform with state management and responsive design",
    tags: ["React.js", "Redux", "Tailwind CSS"],
    category: "Development",
  },
  {
    title: "Supermarket Sales Dashboard",
    description: "Interactive Power BI dashboard analyzing sales performance and customer behavior",
    tags: ["Power BI", "Data Analysis", "Business Intelligence"],
    category: "Analytics",
  },
  {
    title: "Flight Data Analysis",
    description: "Python-based analysis identifying delay patterns and peak traffic times",
    tags: ["Python", "Pandas", "Data Visualization"],
    category: "Analytics",
  },
  {
    title: "Weather App",
    description: "Real-time weather application using OpenWeather API",
    tags: ["React", "API Integration", "JavaScript"],
    category: "Development",
  },
  {
    title: "HR Analytics Dashboard",
    description: "Power BI report monitoring employee turnover, satisfaction, and hiring metrics",
    tags: ["Power BI", "HR Analytics", "KPI Tracking"],
    category: "Analytics",
  },
  {
    title: "Sales Forecasting Model",
    description: "Linear regression and time series forecasting for monthly sales trends",
    tags: ["Python", "Scikit-learn", "Forecasting"],
    category: "Analytics",
  },
]

export function Projects() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="projects" className="py-20 sm:py-32" ref={ref}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`space-y-4 mb-12 transition-all duration-700 ${isVisible ? "animate-pop-in-3d" : "opacity-0"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Featured Projects</h2>
          <p className="text-lg text-foreground/60 max-w-2xl">
            A selection of data analysis and web development projects showcasing my skills.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <Card
              key={project.title}
              className={`border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl group overflow-hidden ${isVisible ? "animate-pop-in-3d" : "opacity-0"} hover-3d-flip`}
              style={{ animationDelay: isVisible ? `${index * 0.08}s` : "0s" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-accent/0 group-hover:from-primary/5 group-hover:to-accent/5 transition-all duration-300 pointer-events-none"></div>

              <CardHeader className="relative z-10">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <CardTitle className="text-lg transition-all duration-300 group-hover:text-primary group-hover:scale-105 origin-left">
                      {project.title}
                    </CardTitle>
                    <Badge
                      variant="outline"
                      className="mt-2 transition-all duration-300 group-hover:bg-primary/10 group-hover:border-primary group-hover:scale-105"
                    >
                      {project.category}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4 relative z-10">
                <CardDescription className="text-foreground/70 transition-colors duration-300 group-hover:text-foreground/90">
                  {project.description}
                </CardDescription>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded text-xs bg-accent/10 text-accent font-medium transition-all duration-300 hover:bg-accent/20 hover:scale-110 hover:shadow-md cursor-default animate-pop-in-3d hover-3d-rotate"
                      style={{ animationDelay: isVisible ? `${index * 0.08 + tagIndex * 0.03}s` : "0s" }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
