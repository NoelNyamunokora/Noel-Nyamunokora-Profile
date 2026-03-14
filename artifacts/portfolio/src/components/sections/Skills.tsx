import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Cpu, Users } from "lucide-react";

export function Skills() {
  const skillCategories = [
    {
      title: "Technical Skills",
      icon: Cpu,
      description: "Hands-on IT expertise and technical capabilities",
      skills: [
        "IT Support",
        "Network Administration",
        "Software Installation & Configuration",
        "Help Desk Support",
        "Programming Languages",
      ]
    },
    {
      title: "Soft Skills",
      icon: Users,
      description: "People and professional competencies",
      skills: [
        "Customer Service & Communication",
        "Problem Solving & Decision Making",
        "Innovation",
        "Collaboration",
        "Time Management",
        "Adaptability",
      ]
    },
  ];

  return (
    <section id="skills" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-24 md:text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center md:justify-center gap-3 mb-6"
          >
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-sm font-semibold tracking-wider uppercase text-primary">
              Core Competencies
            </span>
            <span className="h-px w-8 bg-primary hidden md:block"></span>
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            The tools I use to <span className="text-muted-foreground">build the future.</span>
          </motion.h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.5 }}
              className="h-full"
            >
              <Card className="h-full bg-card hover:shadow-lg transition-all duration-300 border-border group overflow-hidden relative">
                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity transform translate-x-4 -translate-y-4">
                  <category.icon className="w-32 h-32" />
                </div>
                <CardHeader>
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center mb-4 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <category.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-xl font-display font-bold">{category.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{category.description}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {category.skills.map(skill => (
                      <Badge key={skill} variant="secondary" className="px-3 py-1 text-xs font-medium bg-secondary/60 hover:bg-secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
