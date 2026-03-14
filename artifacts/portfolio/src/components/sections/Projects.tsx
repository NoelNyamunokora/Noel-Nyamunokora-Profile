import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const projects = [
  {
    title: "Bizzy Fire Protection Services — Website",
    description: "A professional corporate website for Bizzy Fire Protection Services, showcasing their services, certifications, and contact information. Designed for a clean user experience and easy navigation.",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80&fit=crop",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Bizzy Fire Protection Services — MIS",
    description: "A Management Information System built for Bizzy Fire Protection Services to streamline operations, manage client records, track service schedules, and generate reports for decision-making.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80&fit=crop",
    tags: ["PHP", "MySQL", "Bootstrap", "CRUD", "Reporting"],
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    title: "Fuel Management System",
    description: "A system designed to track and manage fuel consumption, allocations, and inventory across vehicles and departments — improving accountability and reducing waste.",
    image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&q=80&fit=crop",
    tags: ["Python", "Django", "PostgreSQL", "REST API", "Dashboard"],
    liveUrl: "#",
    githubUrl: "#"
  }
];

export function Projects() {
  return (
    <section id="projects" className="py-24 md:py-32 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-px w-8 bg-primary"></span>
              <span className="text-sm font-semibold tracking-wider uppercase text-primary">
                Selected Works
              </span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-5xl font-display font-bold text-foreground"
            >
              Featured <span className="text-muted-foreground">projects.</span>
            </motion.h2>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Button variant="outline" className="rounded-full px-6">
              View All on GitHub <Github className="ml-2 w-4 h-4" />
            </Button>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group flex flex-col bg-card rounded-3xl overflow-hidden border border-border shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden relative bg-muted">
                {/* project placeholder image */}
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-background/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <h3 className="text-2xl font-bold font-display text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <Badge key={tag} variant="outline" className="bg-transparent border-border/60 text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex items-center gap-3 mt-auto pt-4 border-t border-border/40">
                  <Button asChild size="sm" className="flex-1 rounded-full">
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live Demo <ExternalLink className="ml-2 w-3 h-3" />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm" className="flex-1 rounded-full">
                    <a href={project.githubUrl} target="_blank" rel="noreferrer">
                      Source Code <Github className="ml-2 w-3 h-3" />
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
