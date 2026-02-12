import React, { useState } from "react";
import { motion } from "framer-motion";
import { Award, Trophy, Medal, ExternalLink, CheckCircle } from "lucide-react";
import { usePortfolio } from "@/data/PortfolioContext";

const AchievementThumbnail = ({ src, title }: { src?: string; title: string }) => {
  const [hasError, setHasError] = useState(!src || src.includes('drive.google.com'));
  
  // Infrastructure / Security themed fallback for certificates
  const fallbackUrl = "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800";

  return (
    <div className="relative aspect-[4/3] mb-6 rounded-2xl overflow-hidden bg-[#111113] border border-white/10 flex items-center justify-center p-2 shadow-2xl group text-center">
      {!hasError ? (
        <img 
          src={src} 
          alt={title}
          className="relative z-10 w-full h-full object-contain transition-transform duration-500 group-hover:scale-110"
          onError={() => setHasError(true)}
        />
      ) : (
        <div className="relative w-full h-full flex items-center justify-center bg-slate-900/50">
           <img
            src={fallbackUrl}
            alt="Fallback"
            className="w-full h-full object-cover opacity-20 grayscale transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
            <CheckCircle className="w-8 h-8 text-primary/40 mb-2" />
            <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">
              Credential Preview
            </p>
          </div>
        </div>
      )}
      
      {/* Backdrop Icon */}
      <Award className="absolute text-primary/5 w-24 h-24 rotate-12 pointer-events-none" />
    </div>
  );
};

const AchievementsSection = () => {
  const { achievements } = usePortfolio();

  return (
    <section id="achievements" className="py-24 bg-[#0a0a0c] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6"
          >
            <Trophy className="w-8 h-8 text-primary" />
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-center"
          >
            <span className="text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">Honors &</span> <span className="text-primary tracking-tighter">Certifications</span>
          </motion.h2>
        </div>

        <div className="flex flex-wrap justify-center gap-8 max-w-5xl mx-auto">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative w-full md:w-[calc(50%-1rem)] lg:w-[calc(50%-2rem)]"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/50 to-primary/0 rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative bg-card border border-white/5 rounded-3xl overflow-hidden p-6 hover:border-primary/20 transition-colors h-full flex flex-col">
                
                <AchievementThumbnail src={achievement.image} title={achievement.title} />
                
                <div className="absolute bottom-3 right-3 z-20 flex flex-col gap-2">
                  {(achievement.image?.includes('drive.google.com') || achievement.link) && (
                    <a 
                      href={achievement.link || achievement.image} 
                      target="_blank" 
                      rel="noreferrer"
                      className="flex items-center gap-1.5 text-[9px] font-bold text-white bg-primary px-3 py-1.5 rounded-full shadow-lg shadow-primary/20 hover:brightness-110 transition-all active:scale-95"
                    >
                      {achievement.category === 'certification' ? 'Verify' : 'View'} <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  )}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-primary/80 mb-2 uppercase text-[10px] font-black tracking-widest">
                    {achievement.category === 'hackathon' ? <Trophy className="w-3 h-3" /> : <Award className="w-3 h-3" />}
                    {achievement.category}
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{achievement.title}</h3>
                  {achievement.description && (
                    <p className="text-[11px] text-muted-foreground/80 leading-relaxed mb-4 line-clamp-2 group-hover:line-clamp-none transition-all duration-500">
                      {achievement.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between text-muted-foreground text-sm font-light">
                    <span>{achievement.issuer}</span>
                    <span className="text-xs">{achievement.date}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
