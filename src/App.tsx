import { useState } from "react";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { useTheme } from "./context/ThemeContext";
import AtelierIntro from "./components/AtelierIntro";
import Masthead from "./components/Masthead";
import AtelierHero from "./components/AtelierHero";
import SelectedWorks from "./components/SelectedWorks";
import EngineeringBento from "./components/EngineeringBento";
import JourneyChronicle from "./components/JourneyChronicle";
import CredentialsVault from "./components/CredentialsVault";
import ContactStudio from "./components/ContactStudio";
import FooterBar from "./components/FooterBar";
import CaseStudyDrawer from "./components/CaseStudyDrawer";
import ResumeModal from "./components/ResumeModal";
import ImageLightbox from "./components/ImageLightbox";

export default function App() {
  const { theme } = useTheme();
  const [introDone, setIntroDone] = useState(false);
  const [activeCaseStudy, setActiveCaseStudy] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(
    null
  );

  const isDark = theme === "dark";

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-void text-ivory transition-colors duration-300">
        <AnimatePresence>
          {!introDone && <AtelierIntro onComplete={() => setIntroDone(true)} />}
        </AnimatePresence>

        <Masthead onOpenResume={() => setResumeOpen(true)} />

        <main>
          <AtelierHero
            onOpenResume={() => setResumeOpen(true)}
            onOpenCaseStudy={setActiveCaseStudy}
          />

          <SelectedWorks
            onOpenCaseStudy={setActiveCaseStudy}
            onInspectImage={setLightboxImage}
          />

          <EngineeringBento />

          <JourneyChronicle onInspectImage={setLightboxImage} />

          <CredentialsVault onInspectImage={setLightboxImage} />

          <ContactStudio onOpenResume={() => setResumeOpen(true)} />
        </main>

        <FooterBar />

        <CaseStudyDrawer
          projectId={activeCaseStudy}
          onSelectProject={setActiveCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
          onInspectImage={setLightboxImage}
        />

        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: isDark ? "#0F172A" : "#FFFFFF",
              color: isDark ? "#F8FAFC" : "#0F172A",
              borderRadius: "12px",
              border: isDark
                ? "1px solid rgba(248, 250, 252, 0.16)"
                : "1px solid rgba(15, 23, 42, 0.12)",
              boxShadow: "0 10px 30px -10px rgba(15, 23, 42, 0.16)",
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
              fontSize: "13px",
              fontWeight: 500,
              padding: "12px 16px",
            },
            success: {
              iconTheme: {
                primary: isDark ? "#34D399" : "#047857",
                secondary: "#FFFFFF",
              },
            },
            error: {
              iconTheme: {
                primary: "#DC2626",
                secondary: "#FFFFFF",
              },
            },
          }}
        />
      </div>
    </MotionConfig>
  );
}
