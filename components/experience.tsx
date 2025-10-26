"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const experiences = [
  {
    title: "Data Analysis Intern",
    company: "National Telecommunication Institute (NTI)",
    period: "June 2025 – August 2025",
    description:
      "Worked on real-world datasets using Python and Power BI. Conducted exploratory data analysis and created interactive dashboards. Participated in workshops covering SQL, statistics, and data storytelling.",
  },
  {
    title: "Intern",
    company: "Alexandria Petroleum Company",
    period: "August 2025",
    description:
      "Observed and assisted in data entry and report generation in production analytics. Gained exposure to petroleum industry data systems and quality control metrics.",
  },
  {
    title: "Production Assistant",
    company: "Masr Petroleum",
    period: "May 2023 – October 2024",
    description:
      "Collected and organized production data for quality control reports. Assisted in identifying patterns in machine downtime to improve performance.",
  },
  {
    title: "Sales Assistant",
    company: "PepsiCo",
    period: "March 2023 – April 2023",
    description:
      "Handled inventory data entry and daily sales tracking in Excel. Collaborated with sales teams to streamline order fulfillment process.",
  },
]

export function Experience() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="experience" className="py-20 sm:py-32 bg-muted/30" ref={ref}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`space-y-4 mb-12 transition-all duration-700 ${isVisible ? "animate-pop-in-3d" : "opacity-0"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Experience</h2>
          <p className="text-lg text-foreground/60 max-w-2xl">
            Professional experience in data analysis, development, and production environments.
          </p>
        </div>

        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <Card
              key={index}
              className={`border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-2xl group relative overflow-hidden ${isVisible ? "animate-pop-in-3d" : "opacity-0"} hover-3d-lift`}
              style={{ animationDelay: isVisible ? `${index * 0.1}s` : "0s" }}
            >
              <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

              <CardHeader className="pl-6">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                  <div>
                    <CardTitle className="text-primary transition-all duration-300 group-hover:text-accent group-hover:scale-105 origin-left">
                      {exp.title}
                    </CardTitle>
                    <CardDescription className="text-foreground/70 transition-colors duration-300 group-hover:text-foreground/90">
                      {exp.company}
                    </CardDescription>
                  </div>
                  <span className="text-sm font-medium text-foreground/60 whitespace-nowrap transition-all duration-300 group-hover:text-primary group-hover:scale-105">
                    {exp.period}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pl-6">
                <p className="text-foreground/70 leading-relaxed transition-colors duration-300 group-hover:text-foreground/90">
                  {exp.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
