"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"

const skillCategories = [
  {
    title: "Data Analysis",
    description: "Transform raw data into actionable insights",
    skills: ["Python (Pandas, NumPy, Scikit-learn)", "SQL", "Power BI", "Excel", "R", "Jupyter Notebook"],
  },
  {
    title: "Front-End Development",
    description: "Build responsive and interactive web applications",
    skills: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "React Router"],
  },
  {
    title: "Tools & Technologies",
    description: "Modern development and analytics tools",
    skills: ["JavaScript", "HTML/CSS", "Bootstrap", "Formik", "Axios", "Git", "Jupyter"],
  },
  {
    title: "Soft Skills",
    description: "Professional competencies",
    skills: ["Analytical Thinking", "Problem-Solving", "Communication", "Team Collaboration", "Data Storytelling"],
  },
]

export function Skills() {
  const { ref, isVisible } = useScrollAnimation()

  return (
    <section id="skills" className="py-20 sm:py-32 bg-muted/30" ref={ref}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className={`space-y-4 mb-12 transition-all duration-700 ${isVisible ? "animate-pop-in-3d" : "opacity-0"}`}>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Skills & Expertise</h2>
          <p className="text-lg text-foreground/60 max-w-2xl">
            A comprehensive toolkit spanning data analysis, web development, and professional competencies.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Card
              key={category.title}
              className={`border-border bg-card hover:border-primary/50 transition-all duration-300 hover:shadow-2xl group overflow-hidden ${isVisible ? "animate-pop-in-3d" : "opacity-0"} hover-3d-lift`}
              style={{ animationDelay: isVisible ? `${index * 0.1}s` : "0s" }}
            >
              <CardHeader>
                <CardTitle className="text-primary transition-all duration-300 group-hover:scale-105 group-hover:text-accent">
                  {category.title}
                </CardTitle>
                <CardDescription className="transition-colors duration-300 group-hover:text-foreground/80">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium transition-all duration-300 hover:bg-primary/20 hover:scale-110 hover:shadow-md cursor-default animate-pop-in-3d hover-3d-rotate"
                      style={{ animationDelay: `${index * 0.1 + skillIndex * 0.05}s` }}
                    >
                      {skill}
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
