import { motion } from "framer-motion";
import { Code, Users, Cpu, Trophy } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export function About() {
  const stats = [
    { icon: Trophy, label: "Experience", value: "5+ Years" },
    { icon: Code, label: "Projects", value: "40+ Built" },
    { icon: Users, label: "Clients", value: "25+ Happy" },
    { icon: Cpu, label: "Tech Stack", value: "12+ Tools" },
  ];

  return (
    <section id="about" className="py-24 md:py-32 bg-secondary/30 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="lg:w-5/12 relative"
          >
            <div className="aspect-square relative rounded-3xl overflow-hidden shadow-2xl border border-border/50">
              <img 
                src={`${import.meta.env.BASE_URL}images/profile-avatar.jpg`} 
                alt="Noel Nyamunokora - Full Stack Developer" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
            
            {/* Decorative element */}
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl -z-10" />
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-accent/50 rounded-full blur-2xl -z-10" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="lg:w-7/12"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-6">
              Engineering with purpose and <span className="text-muted-foreground">passion.</span>
            </h2>
            
            <div className="space-y-4 text-lg text-muted-foreground mb-10 leading-relaxed">
              <p>
                As an energetic and ambitious IT professional, I bring a strong passion for continuous learning and growth to every project I undertake. With a Bachelor's degree in Information Technology from Zimbabwe Open University (December 2024), I possess a solid foundation in IT principles and practices. Through internships and hands-on projects, I've developed a proven ability to tackle complex challenges, adapt to rapidly evolving technologies, and deliver effective solutions.
              </p>
              <p>
                With a keen eye for innovation and a drive to stay ahead of the curve, I thrive in fast-paced environments where no two challenges are the same. My expertise spans a range of technical areas and IT support. I'm committed to leveraging my skills and experience to drive business growth, improve efficiency, and enhance user experiences.
              </p>
              <p>
                I'm driven by a desire to make a meaningful impact through technology. I believe that IT has the power to transform businesses, communities, and lives. I'm excited to apply my skills and experience in a professional environment, working with like-minded individuals who share my passion for innovation and growth. Let's connect and explore how I can contribute to your team's success.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {stats.map((stat, idx) => (
                <Card key={idx} className="bg-background/50 backdrop-blur-sm border-border hover:border-primary/50 transition-colors duration-300">
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center gap-2">
                    <div className="p-3 bg-primary/5 text-primary rounded-xl mb-1">
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <h4 className="text-xl font-bold text-foreground">{stat.value}</h4>
                    <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
