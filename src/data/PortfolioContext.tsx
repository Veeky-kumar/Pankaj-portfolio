import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { 
  Project, 
  Skill, 
  Achievement,
  Experience,
  Education, // Added Education type
  initialProjects, 
  initialSkills, 
  initialAchievements,
  experience as initialExperience,
  education as initialEducation, // Added initialEducation
  personalDetails, 
  skillCategories,
  aboutMe as initialAboutMe
} from "./portfolioData";
import { db } from "@/lib/firebase";
import { 
  collection, 
  doc, 
  onSnapshot, 
  setDoc, 
  updateDoc, // Kept updateDoc for updateEducation
  deleteDoc, 
} from "firebase/firestore";

export interface AboutMeType {
  text: string;
  highlights: { icon: string; label: string }[];
}

interface PortfolioContextType {
  projects: Project[];
  skills: Skill[];
  achievements: Achievement[];
  experience: Experience[];
  education: Education[]; // Added education to context type
  aboutMe: AboutMeType;
  videoUrl: string;
  resumeUrl: string;
  resumeDownloadUrl: string;
  heroPhoto: string;
  heroDescription: string;
  showVideo: boolean;
  categories: { key: string; label: string }[];
  addProject: (project: Project) => void;
  deleteProject: (id: string) => void;
  updateProject: (project: Project) => void;
  addSkill: (skill: Skill) => void;
  deleteSkill: (name: string) => void;
  addAchievement: (achievement: Achievement) => void;
  deleteAchievement: (id: string) => void;
  updateAchievement: (achievement: Achievement) => void;
  addExperience: (exp: Experience) => void;
  deleteExperience: (id: string) => void;
  updateExperience: (exp: Experience) => void;
  addEducation: (education: Education) => void; // Added addEducation
  deleteEducation: (id: string) => void; // Added deleteEducation
  updateEducation: (education: Education) => void; // Added updateEducation
  updateAboutMe: (data: AboutMeType) => void;
  updateVideoUrl: (url: string) => void;
  updateResumeLinks: (url: string, downloadUrl: string) => void; // Kept original resume link update
  updateHeroSection: (photo: string, description: string) => void;
  resetSettingsToDefault: () => Promise<void>;
  setShowVideo: (show: boolean) => void;
  addCategory: (category: { key: string; label: string }) => void;
  accentColor: string;
  effectiveAccentColor: string;
  setAccentColor: (color: string) => void;
  currentAccentHex: () => string;
}

export const accentColors = [
  { name: "Orange", value: "17 100% 55%", hex: "ff5722" },
  { name: "Cyber Blue", value: "199 89% 48%", hex: "0ea5e9" },
  { name: "Emerald Green", value: "142 70% 45%", hex: "10b981" },
  { name: "Neon Purple", value: "270 91% 65%", hex: "a855f7" },
  { name: "Crimson", value: "346 84% 61%", hex: "f43f5e" },
  { name: "Black", value: "0 0% 0%", hex: "000000" },
];

const PortfolioContext = createContext<PortfolioContextType | undefined>(undefined);

export const PortfolioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [skills, setSkills] = useState<Skill[]>(initialSkills);
  const [achievements, setAchievements] = useState<Achievement[]>(initialAchievements);
  const [experience, setExperience] = useState<Experience[]>(initialExperience);
  const [education, setEducation] = useState<Education[]>(initialEducation);
  const [aboutMe, setAboutMe] = useState<AboutMeType>(initialAboutMe);
  const [videoUrl, setVideoUrl] = useState(personalDetails.videoIntroUrl);
  const [resumeUrl, setResumeUrl] = useState(personalDetails.resumePath);
  const [resumeDownloadUrl, setResumeDownloadUrl] = useState("");
  const [heroPhoto, setHeroPhoto] = useState(personalDetails.heroPhoto);
  const [heroDescription, setHeroDescription] = useState(personalDetails.heroDescription);
  const [categories, setCategories] = useState<{ key: string; label: string }[]>(Array.from(skillCategories));
  const [showVideo, setShowVideo] = useState(true);
  const [accentColor, setAccentColor] = useState("17 100% 55%");
  const [effectiveAccentColor, setEffectiveAccentColor] = useState("17 100% 55%");

  useEffect(() => {
    console.log('[Firebase] Initializing Firebase listeners...');
    console.log('[Firebase] Database instance:', db);
    
    // 1. Sync Settings (Video, Resume, Accent)
    const settingsDoc = doc(db, "settings", "global");
    const unsubSettings = onSnapshot(settingsDoc, (docSnap) => {
      console.log('[Firebase] Settings snapshot received, exists:', docSnap.exists());
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data.videoUrl) setVideoUrl(data.videoUrl);
        if (data.resumeUrl) setResumeUrl(data.resumeUrl);
        if (data.resumeDownloadUrl) setResumeDownloadUrl(data.resumeDownloadUrl);
        if (data.heroPhoto !== undefined) setHeroPhoto(data.heroPhoto);
        if (data.heroDescription !== undefined) setHeroDescription(data.heroDescription);
        if (data.accentColor) {
          setAccentColor(data.accentColor);
          applyAccentColor(data.accentColor);
        }
        if (data.showVideo !== undefined) setShowVideo(data.showVideo);
      }
    }, (error) => {
      console.error('[Firebase] Settings snapshot error:', error);
    });

    // Theme observer for real-time accent recalculation
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          const currentStoredColor = localStorage.getItem('portfolio-accent-choice');
          if (currentStoredColor) {
            applyAccentColor(currentStoredColor);
          }
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });

    // 2. Sync Projects
    const unsubProjects = onSnapshot(collection(db, "projects"), (snapshot) => {
      console.log('[Firebase] Projects snapshot received, empty:', snapshot.empty, 'size:', snapshot.size);
      if (!snapshot.empty) {
        setProjects(snapshot.docs.map(d => d.data() as Project));
      } else {
        // Migration: Upload initial data if empty
        console.log('[Firebase] Projects collection empty, uploading initial projects...');
        initialProjects.forEach(p => {
          setDoc(doc(db, "projects", p.id), p)
            .then(() => console.log('[Firebase] Initial project added:', p.title))
            .catch(err => console.error('[Firebase] Error adding initial project:', err));
        });
      }
    }, (error) => {
      console.error('[Firebase] Projects snapshot error:', error);
    });

    // 3. Sync Skills
    const unsubSkills = onSnapshot(collection(db, "skills"), (snapshot) => {
      if (!snapshot.empty) {
        setSkills(snapshot.docs.map(d => d.data() as Skill));
      } else {
        initialSkills.forEach(s => setDoc(doc(db, "skills", s.name), s));
      }
    });

    // 4. Sync Achievements
    const unsubAchievements = onSnapshot(collection(db, "achievements"), (snapshot) => {
      if (!snapshot.empty) {
        setAchievements(snapshot.docs.map(d => d.data() as Achievement));
      } else {
        initialAchievements.forEach(a => setDoc(doc(db, "achievements", a.id), a));
      }
    });

    // 5. Sync Experience
    const unsubExperience = onSnapshot(collection(db, "experience"), (snapshot) => {
      if (!snapshot.empty) {
        setExperience(snapshot.docs.map(d => d.data() as Experience));
      } else {
        initialExperience.forEach(e => setDoc(doc(db, "experience", e.id), e));
      }
    });

    // 5. Sync Education
    const unsubEducation = onSnapshot(collection(db, "education"), (snapshot) => {
      console.log('[Firebase] Education snapshot received, empty:', snapshot.empty, 'size:', snapshot.size);
      if (!snapshot.empty) {
        setEducation(snapshot.docs.map(d => d.data() as Education));
      } else {
        console.log('[Firebase] Education collection empty, uploading initial education...');
        initialEducation.forEach(e => {
          setDoc(doc(db, "education", e.id), e)
            .then(() => console.log('[Firebase] Initial education added:', e.institution))
            .catch(err => console.error('[Firebase] Error adding initial education:', err));
        });
      }
    }, (error) => {
      console.error('[Firebase] Education snapshot error:', error);
    });

    // 6. Sync About Me
    const aboutDoc = doc(db, "content", "aboutMe");
    const unsubAbout = onSnapshot(aboutDoc, (docSnap) => {
      if (docSnap.exists()) {
        setAboutMe(docSnap.data() as AboutMeType);
      } else {
        setDoc(aboutDoc, initialAboutMe);
      }
    });

    // 7. Sync Categories
    const unsubCategories = onSnapshot(collection(db, "categories"), (snapshot) => {
      if (!snapshot.empty) {
        setCategories(snapshot.docs.map(d => d.data() as { key: string; label: string }));
      } else {
        skillCategories.forEach(c => setDoc(doc(db, "categories", c.key), c));
      }
    });

    // Migration Logic: Overwrite old Firebase data with new initial data once
    const performMigration = async () => {
      const migrationFlag = localStorage.getItem("portfolio_migration_v2_pankaj");
      if (migrationFlag) return;

      console.log('[Migration] Starting migration to Pankaj Kumar details...');
      
      try {
        // 1. Update Settings
        await setDoc(doc(db, "settings", "global"), {
          videoUrl: personalDetails.videoIntroUrl,
          resumeUrl: personalDetails.resumePath,
          resumeDownloadUrl: "",
          accentColor: "199 89% 48%", // Cyber Blue for a tech profile
          showVideo: true
        });

        // 2. Clear and Reset Collections
        // Note: For simplicity, we just setDoc which overwrites by ID. 
        // For collections like projects/skills, we should ideally clear them, 
        // but since we updated IDs in portfolioData.ts, they will just be added.
        
        // Update About Me
        await setDoc(doc(db, "content", "aboutMe"), initialAboutMe);

        // Update Experience
        initialExperience.forEach(async (e) => {
          await setDoc(doc(db, "experience", e.id), e);
        });

        // Update Education
        initialEducation.forEach(async (e) => {
          await setDoc(doc(db, "education", e.id), e);
        });

        // Update Projects
        initialProjects.forEach(async (p) => {
          await setDoc(doc(db, "projects", p.id), p);
        });

        // Update Skills
        initialSkills.forEach(async (s) => {
          await setDoc(doc(db, "skills", s.name), s);
        });

        // Update Achievements
        initialAchievements.forEach(async (a) => {
          await setDoc(doc(db, "achievements", a.id), a);
        });

        // Update Categories
        skillCategories.forEach(async (c) => {
          await setDoc(doc(db, "categories", c.key), c);
        });

        localStorage.setItem("portfolio_migration_v2_pankaj", "true");
        console.log('[Migration] Migration completed successfully');
      } catch (err) {
        console.error('[Migration] Error during migration:', err);
      }
    };

    performMigration();

    return () => {
      unsubSettings();
      unsubProjects();
      unsubSkills();
      unsubAchievements();
      unsubExperience();
      unsubEducation();
      unsubAbout();
      unsubCategories();
      observer.disconnect();
    };
  }, []);

  const addProject = async (project: Project) => {
    try {
      console.log('[Firebase] Adding project:', project);
      await setDoc(doc(db, "projects", project.id), project);
      console.log('[Firebase] Project added successfully');
    } catch (error) {
      console.error('[Firebase] Error adding project:', error);
      throw error;
    }
  };

  const deleteProject = async (id: string) => {
    try {
      console.log('[Firebase] Deleting project:', id);
      await deleteDoc(doc(db, "projects", id));
      console.log('[Firebase] Project deleted successfully');
    } catch (error) {
      console.error('[Firebase] Error deleting project:', error);
      throw error;
    }
  };

  const updateProject = async (updatedProject: Project) => {
    try {
      console.log('[Firebase] Updating project:', updatedProject);
      await setDoc(doc(db, "projects", updatedProject.id), updatedProject);
      console.log('[Firebase] Project updated successfully');
    } catch (error) {
      console.error('[Firebase] Error updating project:', error);
      throw error;
    }
  };

  const addSkill = async (skill: Skill) => {
    try {
      console.log('[Firebase] Adding skill:', skill);
      await setDoc(doc(db, "skills", skill.name), skill);
      console.log('[Firebase] Skill added successfully');
    } catch (error) {
      console.error('[Firebase] Error adding skill:', error);
      throw error;
    }
  };

  const deleteSkill = async (name: string) => {
    try {
      console.log('[Firebase] Deleting skill:', name);
      await deleteDoc(doc(db, "skills", name));
      console.log('[Firebase] Skill deleted successfully');
    } catch (error) {
      console.error('[Firebase] Error deleting skill:', error);
      throw error;
    }
  };

  const addAchievement = async (achievement: Achievement) => {
    try {
      console.log('[Firebase] Adding achievement:', achievement);
      await setDoc(doc(db, "achievements", achievement.id), achievement);
      console.log('[Firebase] Achievement added successfully');
    } catch (error) {
      console.error('[Firebase] Error adding achievement:', error);
      throw error;
    }
  };

  const deleteAchievement = async (id: string) => {
    try {
      console.log('[Firebase] Deleting achievement:', id);
      await deleteDoc(doc(db, "achievements", id));
      console.log('[Firebase] Achievement deleted successfully');
    } catch (error) {
      console.error('[Firebase] Error deleting achievement:', error);
      throw error;
    }
  };

  const updateAchievement = async (updatedAchievement: Achievement) => {
    try {
      console.log('[Firebase] Updating achievement:', updatedAchievement);
      await setDoc(doc(db, "achievements", updatedAchievement.id), updatedAchievement);
      console.log('[Firebase] Achievement updated successfully');
    } catch (error) {
      console.error('[Firebase] Error updating achievement:', error);
      throw error;
    }
  };

  const addExperience = async (exp: Experience) => {
    try {
      console.log('[Firebase] Adding experience:', exp);
      await setDoc(doc(db, "experience", exp.id), exp);
      console.log('[Firebase] Experience added successfully');
    } catch (error) {
      console.error('[Firebase] Error adding experience:', error);
      throw error;
    }
  };

  const deleteExperience = async (id: string) => {
    try {
      console.log('[Firebase] Deleting experience:', id);
      await deleteDoc(doc(db, "experience", id));
      console.log('[Firebase] Experience deleted successfully');
    } catch (error) {
      console.error('[Firebase] Error deleting experience:', error);
      throw error;
    }
  };

  const updateExperience = async (updatedExperience: Experience) => {
    try {
      console.log('[Firebase] Updating experience:', updatedExperience);
      await setDoc(doc(db, "experience", updatedExperience.id), updatedExperience);
      console.log('[Firebase] Experience updated successfully');
    } catch (error) {
      console.error('[Firebase] Error updating experience:', error);
      throw error;
    }
  };

  const addEducation = async (education: Education) => {
    try {
      console.log('[Firebase] Adding education:', education);
      await setDoc(doc(db, "education", education.id), education);
      console.log('[Firebase] Education added successfully');
    } catch (error) {
      console.error('[Firebase] Error adding education:', error);
      throw error;
    }
  };

  const deleteEducation = async (id: string) => {
    try {
      console.log('[Firebase] Deleting education:', id);
      await deleteDoc(doc(db, "education", id));
      console.log('[Firebase] Education deleted successfully');
    } catch (error) {
      console.error('[Firebase] Error deleting education:', error);
      throw error;
    }
  };

  const updateEducation = async (updatedEducation: Education) => {
    try {
      console.log('[Firebase] Updating education:', updatedEducation);
      await setDoc(doc(db, "education", updatedEducation.id), updatedEducation);
      console.log('[Firebase] Education updated successfully');
    } catch (error) {
      console.error('[Firebase] Error updating education:', error);
      throw error;
    }
  };

  const updateAboutMe = async (data: AboutMeType) => {
    try {
      console.log('[Firebase] Updating about me:', data);
      await setDoc(doc(db, "content", "aboutMe"), data);
      console.log('[Firebase] About me updated successfully');
    } catch (error) {
      console.error('[Firebase] Error updating about me:', error);
      throw error;
    }
  };

  const updateVideoUrl = async (url: string) => {
    let finalUrl = url;
    if (url.includes("watch?v=")) {
      finalUrl = url.replace("watch?v=", "embed/");
    } else if (url.includes("youtu.be/")) {
      finalUrl = url.replace("youtu.be/", "youtube.com/embed/");
    } else if (url.includes("drive.google.com") && url.includes("/view")) {
      finalUrl = url.replace("/view", "/preview");
    } else if (url.includes("drive.google.com") && url.includes("file/d/")) {
      // Ensure it uses /preview for embedding
      if (!url.endsWith("/preview")) {
        finalUrl = url.split("?")[0].split("/edit")[0].split("/view")[0] + "/preview";
      }
    }
    await updateDoc(doc(db, "settings", "global"), { videoUrl: finalUrl });
  };

  const applyAccentColor = (color: string) => {
    const isDark = document.documentElement.classList.contains('dark');
    const isBlack = color === '0 0% 0%';
    
    // Resolve effective accent color: Force white in dark mode if choice is black
    const effectiveColor = (isDark && isBlack) ? '0 0% 100%' : color;
    
    // Calculate contrast-safe foreground color
    // If effective color is black or very dark, foreground should be white
    // If effective color is white or very light, foreground should be dark (0 0% 9%)
    // "0 0% 0%" is black, "0 0% 100%" is white
    const isLightEffective = effectiveColor === "0 0% 100%" || (effectiveColor.includes("%") && parseInt(effectiveColor.split(" ").pop() || "50") > 70);
    const foregroundColor = isLightEffective ? "0 0% 9%" : "0 0% 98%";
    
    // Calculate a VIBRANT secondary variant for multi-color gradients
    const colorParts = effectiveColor.split(' ');
    const h = parseInt(colorParts[0]);
    const s = parseInt(colorParts[1].replace('%', ''));
    const l = parseInt(colorParts[2].replace('%', ''));
    
    // Multi-color logic: Shift hue by ~30-40 degrees for an analogous vibrant look
    // For Black choice/White effective, we'll gradient towards a subtle cyan/blue for that "pro" tech look
    const isWhite = effectiveColor === "0 0% 100%";
    const variantH = isWhite ? 200 : (h + 35) % 360; 
    const variantS = isWhite ? 100 : s;
    const variantL = isWhite ? 80 : (l > 50 ? l - 15 : l + 15);
    
    const variantColor = `${variantH} ${variantS}% ${variantL}%`;
    
    setAccentColor(color);
    setEffectiveAccentColor(effectiveColor);
    localStorage.setItem('portfolio-accent-choice', color);
    
    document.documentElement.style.setProperty('--primary', effectiveColor);
    document.documentElement.style.setProperty('--primary-foreground', foregroundColor);
    document.documentElement.style.setProperty('--primary-variant', variantColor);
  };

  const updateHeroSection = async (photo: string, description: string) => {
    await updateDoc(doc(db, "settings", "global"), { 
      heroPhoto: photo,
      heroDescription: description 
    });
  };

  const resetSettingsToDefault = async () => {
    await setDoc(doc(db, "settings", "global"), {
      videoUrl: personalDetails.videoIntroUrl,
      resumeUrl: personalDetails.resumePath,
      resumeDownloadUrl: "",
      heroPhoto: personalDetails.heroPhoto,
      heroDescription: personalDetails.heroDescription,
      accentColor: "17 100% 55%",
      showVideo: true
    });
  };

  const updateResumeLinks = async (viewUrl: string, downloadUrl: string) => {
    await updateDoc(doc(db, "settings", "global"), { 
      resumeUrl: viewUrl, 
      resumeDownloadUrl: downloadUrl 
    });
  };

  const addCategory = async (category: { key: string; label: string }) => {
    await setDoc(doc(db, "categories", category.key), category);
  };

  const updateAccentColor = async (color: string) => {
    await updateDoc(doc(db, "settings", "global"), { accentColor: color });
    applyAccentColor(color);
  };

  const updateShowVideo = async (show: boolean) => {
    await updateDoc(doc(db, "settings", "global"), { showVideo: show });
  };

  return (
    <PortfolioContext.Provider value={{ 
      projects, 
      skills, 
      achievements,
      experience,
      education,
      aboutMe,
      videoUrl, 
      resumeUrl,
      resumeDownloadUrl,
      showVideo, 
      categories,
      heroPhoto,
      heroDescription,
      addProject, 
      deleteProject, 
      updateProject,
      addSkill, 
      deleteSkill, 
      addAchievement,
      deleteAchievement,
      updateAchievement,
      addExperience,
      deleteExperience,
      updateExperience,
      addEducation,
      deleteEducation,
      updateEducation,
      updateAboutMe,
      updateVideoUrl,
      updateResumeLinks,
      updateHeroSection,
      resetSettingsToDefault,
      setShowVideo: updateShowVideo,
      addCategory,
      accentColor,
      effectiveAccentColor,
      setAccentColor: updateAccentColor,
      currentAccentHex: () => accentColors.find(c => c.value === accentColor)?.hex || "ff5722"
    }}>
      {children}
    </PortfolioContext.Provider>
  );
};

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error("usePortfolio must be used within a PortfolioProvider");
  }
  return context;
};
