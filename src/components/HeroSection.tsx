import { useRef, useEffect } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { ExternalLink, Sparkles, Mail, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { personalDetails } from "@/data/portfolioData";
import { usePortfolio } from "@/data/PortfolioContext";
import profilePhoto from "@/assets/profile-photo.png"; // Ideally this should be updated too, but keeping import
import Typewriter from "@/components/ui/Typewriter";

import ParticleField from "./ParticleField";

const HeroSection = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const { resumeUrl, resumeDownloadUrl } = usePortfolio();
  
  const yScroll = useTransform(scrollY, [0, 500], [0, 200]);
  const opacityScroll = useTransform(scrollY, [0, 300], [1, 0]);
  const scaleScroll = useTransform(scrollY, [0, 300], [1, 0.8]);

  const mouseX = useSpring(0, { stiffness: 40, damping: 15 });
  const mouseY = useSpring(0, { stiffness: 40, damping: 15 });
  
  // 3D Tilt for image
  const rotateX = useTransform(mouseY, [-50, 50], [10, -10]);
  const rotateY = useTransform(mouseX, [-50, 50], [-10, 10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth - 0.5) * 100);
      mouseY.set((clientY / innerHeight - 0.5) * 100);
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <section
      ref={containerRef}
      id="home"
      className="min-h-screen flex items-center relative pt-20 bg-background overflow-hidden"
    >
      {/* Interactive Particle Field Background */}
      <ParticleField />
      
      {/* Background Gradients for the New Theme */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[70%] bg-purple-500/10 dark:bg-purple-500/20 rounded-full blur-[120px]" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[60%] h-[70%] bg-pink-500/10 dark:bg-pink-500/20 rounded-full blur-[120px]" />
        
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.05]" 
          style={{ 
            backgroundImage: `radial-gradient(circle at 2px 2px, rgba(147, 51, 234, 0.4) 1px, transparent 0)`,
            backgroundSize: '40px 40px' 
          }} 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <motion.div style={{ y: yScroll, opacity: opacityScroll, scale: scaleScroll }} className="space-y-8">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-bold tracking-widest uppercase"
              >
                <Sparkles className="w-3 h-3" />
                IAM • Cloud Security • IaC
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-5xl md:text-7xl font-extrabold tracking-tighter"
              >
                I'm <span className="text-gradient">{personalDetails.name}</span>
              </motion.h1>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-2xl md:text-3xl text-muted-foreground font-light h-[1.5em]"
              >
                <Typewriter
                  words={[
                    "Infrastructure Security Engineer",
                    "IAM & Cloud Security",
                    "Terraform Expert",
                    "Automation Enthusiast"
                  ]}
                  typingSpeed={100}
                  deletingSpeed={50}
                  delayBetweenWords={2000}
                />
              </motion.div>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg text-muted-foreground max-w-lg leading-relaxed font-light"
            >
              Building secure <span className="text-foreground font-medium">Multi-Cloud Infrastructure</span> and <span className="text-foreground font-medium">IAM Workflows</span>. 
              Reducing manual operations through <span className="text-foreground font-medium">Terraform</span> and <span className="text-foreground font-medium">PowerShell</span> automation.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap gap-4"
            >
              <Button size="lg" className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 group" asChild>
                <a href="#projects">
                  Explore Work
                  <ExternalLink className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="rounded-full border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary px-8" asChild>
                <a 
                  href={personalDetails.resumePath} 
                  target="_blank" 
                  rel="noreferrer"
                >
                  Download Resume
                </a>
              </Button>
              
              {/* Social Icons */}
              <div className="flex gap-3">
                <Button size="lg" variant="outline" className="rounded-full border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary w-12 h-12 p-0" asChild>
                  <a 
                    href={`mailto:${personalDetails.email}`}
                    title="Email"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </Button>
                {personalDetails.linkedin && (
                  <Button size="lg" variant="outline" className="rounded-full border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary w-12 h-12 p-0" asChild>
                    <a 
                      href={personalDetails.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      title="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </Button>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Column - Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            style={{ rotateX, rotateY, perspective: 1000 }}
            className="relative flex justify-center lg:justify-center py-10 lg:py-0"
          >
            {/* Wrapper container with enough margin to prevent clipping our effects */}
            <div className="relative w-80 h-80 md:w-[450px] md:h-[450px]">
              {/* Profile Ring (Halo) - Main glow */}
              <motion.div
                animate={{ 
                  scale: [1, 1.05, 1],
                  opacity: [0.6, 0.9, 0.6],
                }}
                transition={{ 
                  duration: 4, 
                  repeat: Infinity, 
                  ease: "easeInOut" 
                }}
                className="absolute inset-0 rounded-full border-[6px] border-primary/60 shadow-[0_0_100px_rgba(0,0,0,0.1)] z-10"
              />
              
              {/* Secondary outer glow */}
              <motion.div
                animate={{ scale: [1.1, 1.3, 1.1], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-[-10%] rounded-full bg-primary/10 blur-[80px] z-0"
              />

              {/* Profile Image Container */}
              <div className="absolute inset-[5%] rounded-full overflow-hidden bg-secondary/30 backdrop-blur-sm border border-black/5 shadow-2xl z-20">
                <img
                  src={profilePhoto} // Placeholder, user will need to update this
                  alt={personalDetails.name}
                  className="w-full h-full object-cover object-top grayscale-0 transition-all duration-700 hover:scale-110"
                />
              </div>

              {/* Rotating Dashed Outer Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                className="absolute inset-[-12%] border border-dashed border-primary/20 rounded-full pointer-events-none z-0"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
