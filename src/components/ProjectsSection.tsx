import { useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Github, Award, Sparkles, ArrowRight, Shield, Database, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { usePortfolio } from "@/data/PortfolioContext";

const ProjectThumbnail = ({ src, title }: { src: string; title: string }) => {
  const [hasError, setHasError] = useState(!src || src.includes('drive.google.com'));
  const initials = title
    .split(' ')
    .map(n => n[0])
    .join('')
    .substring(0, 2)
    .toUpperCase();
  
  // Infrastructure / Cloud Security themed fallback
  const fallbackUrl = "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=800";

  return (
    <div className="relative h-64 overflow-hidden bg-secondary/20 flex items-center justify-center">
      {!hasError ? (
        <img
          src={src}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="relative w-full h-full flex items-center justify-center bg-slate-900">
           <img
            src={fallbackUrl}
            alt="Fallback"
            className="w-full h-full object-cover opacity-20 grayscale transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
            <div className="relative mb-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary font-bold text-2xl border border-primary/30 backdrop-blur-sm">
                {initials}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-lg bg-primary flex items-center justify-center shadow-lg">
                <Shield className="w-3.5 h-3.5 text-primary-foreground" />
              </div>
            </div>
            
            <div className="space-y-1">
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black flex items-center justify-center gap-1.5">
                <span className="w-1 h-1 rounded-full bg-destructive animate-pulse" />
                Preview Unavailable
              </p>
              <p className="text-[9px] text-muted-foreground/60 italic">
                Showcasing default infrastructure theme
              </p>
            </div>
          </div>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60" />
    </div>
  );
};

const ProjectsSection = () => {
  const { projects } = usePortfolio();
  
  return (
    <section id="projects" className="py-24 bg-background/50 relative">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/20 bg-primary/5 text-primary text-xs font-medium mb-4">
            <Sparkles className="w-3 h-3" />
            <span>📁 Portfolio</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto font-light">
            A selection of my cloud security, IAM automation, infrastructure-as-code, and identity governance projects, focused on building secure, scalable, and compliant enterprise systems.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative bg-secondary/10 rounded-3xl overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5"
            >
              {/* Project Image Component */}
              <ProjectThumbnail src={project.image} title={project.title} />
              
              {/* Overlay Badge */}
              {project.context && (
                <div className="absolute top-4 left-4 z-20">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background/80 backdrop-blur-md border border-border/50 text-[10px] font-bold text-primary uppercase tracking-widest shadow-xl">
                    <Award className="w-3 h-3" />
                    {project.context}
                  </div>
                </div>
              )}

              {/* Project Content */}
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-3 tracking-tight group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-muted-foreground text-sm leading-relaxed mb-6 line-clamp-3 font-light">
                  {project.description}
                </p>

                {/* Tech Stack Chips */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-secondary/30 rounded-full text-[10px] font-medium text-muted-foreground border border-border/30 group-hover:border-primary/20 group-hover:text-foreground transition-colors duration-300"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-3 py-1 bg-secondary/30 rounded-full text-[10px] font-medium text-muted-foreground border border-border/30">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4">
                  {project.githubUrl && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-muted-foreground hover:text-primary hover:bg-primary/5 px-0"
                      asChild
                    >
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                      </a>
                    </Button>
                  )}
                  {project.liveUrl && (
                    <Button
                      variant="link"
                      size="sm"
                      className="text-primary hover:text-primary/80 px-0 ml-auto group/btn"
                      asChild
                    >
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                        Live Demo
                        <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover/btn:translate-x-1" />
                      </a>
                    </Button>
                  )}
                </div>
              </div>
              
              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-primary group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
