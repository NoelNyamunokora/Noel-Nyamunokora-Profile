import { motion } from "framer-motion";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Intern — IT Support & Development",
    company: "Ministry of Higher and Tertiary Education, Innovation, Science and Technology Development",
    period: "2022 – 2023",
    description: [
      "Provided technical support and maintenance for ICT infrastructure across the ministry.",
      "Assisted in developing and maintaining internal software systems and databases.",
      "Collaborated with senior engineers on IT projects, gaining hands-on experience in real-world environments.",
      "Supported staff with hardware and software troubleshooting, ensuring minimal downtime.",
    ],
  },
  {
    role: "Call Center Agent",
    company: "InnBucks MicroBank",
    period: "Jun – Jul 2025",
    description: [
      "Handled inbound and outbound customer calls, resolving queries related to mobile banking and financial services.",
      "Provided clear and accurate information to customers about products and account management.",
      "Maintained high customer satisfaction by delivering professional and empathetic service.",
      "Logged and escalated technical issues to the appropriate teams for resolution.",
    ],
  },
];

export function Experience() {
  return (
    <section id="experience" className="py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3 mb-4"
        >
          <span className="h-px w-8 bg-primary" />
          <span className="text-sm font-semibold tracking-wider uppercase text-primary">
            Work History
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl md:text-5xl font-display font-bold text-foreground mb-16"
        >
          Employment <span className="text-muted-foreground">history.</span>
        </motion.h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-border hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: idx * 0.15, duration: 0.6 }}
                className="md:pl-20 relative"
              >
                {/* Circle on timeline */}
                <div className="hidden md:flex absolute left-0 top-1 w-12 h-12 rounded-full bg-primary/10 border border-primary/30 items-center justify-center">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>

                <div className="bg-card border border-border rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold font-display text-foreground">
                        {exp.role}
                      </h3>
                      <p className="text-primary font-medium mt-1">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground whitespace-nowrap">
                      <Calendar className="w-4 h-4" />
                      {exp.period}
                    </div>
                  </div>

                  <ul className="space-y-2 mt-4">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-muted-foreground leading-relaxed">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
