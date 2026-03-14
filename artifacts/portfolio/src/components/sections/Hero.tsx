import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
  const containerVars = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVars = {
    hidden: { opacity: 0, y: 30 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { type: "spring", stiffness: 300, damping: 24 } 
    },
  };

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`}
          alt="Abstract geometric background"
          className="w-full h-full object-cover opacity-20 dark:opacity-40 mix-blend-multiply dark:mix-blend-lighten"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background backdrop-blur-[2px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
        <motion.div
          variants={containerVars}
          initial="hidden"
          animate="show"
          className="max-w-3xl"
        >
          <motion.div variants={itemVars} className="mb-6 flex items-center gap-3">
            <span className="h-px w-8 bg-primary"></span>
            <span className="text-sm font-semibold tracking-wider uppercase text-primary">
              Available for Work
            </span>
          </motion.div>

          <motion.h1 
            variants={itemVars} 
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold text-foreground leading-[1.1] tracking-tight mb-6 text-balance"
          >
            Crafting digital <br />
            <span className="text-muted-foreground">experiences with</span> <br />
            precision.
          </motion.h1>

          <motion.p 
            variants={itemVars} 
            className="text-lg md:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed"
          >
            Hi, I'm Noel Nyamunokora, a motivated Junior IT Professional with a strong enthusiasm for IT and a drive to deliver innovative solutions.
          </motion.p>

          <motion.div variants={itemVars} className="flex flex-col sm:flex-row items-center gap-4">
            <Button asChild size="lg" className="w-full sm:w-auto rounded-full px-8 h-14 text-base">
              <a href="#projects">
                View My Work
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
            </Button>
            <Button asChild variant="outline" size="lg" className="w-full sm:w-auto rounded-full px-8 h-14 text-base bg-background/50 backdrop-blur-sm">
              <a href={`${import.meta.env.BASE_URL}Noel_Nyamunokora_Resume.pdf`} download="Noel_Nyamunokora_Resume.pdf">
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <div className="w-[1px] h-12 bg-border relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 right-0 h-1/2 bg-primary"
          />
        </div>
      </motion.div>
    </section>
  );
}
