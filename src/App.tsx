import { useState } from "react";
import { MotionConfig } from "framer-motion";
import { Toaster } from "react-hot-toast";
import { useTheme } from "./context/ThemeContext";
import Masthead from "./components/Masthead";
import AtelierHero from "./components/AtelierHero";
import SelectedWorks from "./components/SelectedWorks";
import EngineeringBento from "./components/EngineeringBento";
import JourneyChronicle from "./components/JourneyChronicle";
import CredentialsVault from "./components/CredentialsVault";
import ContactStudio from "./components/ContactStudio";
import CaseStudyDrawer from "./components/CaseStudyDrawer";
import ResumeModal from "./components/ResumeModal";
import ImageLightbox from "./components/ImageLightbox";

export default function App() {
  const { theme } = useTheme();
  const [activeCaseStudy, setActiveCaseStudy] = useState<string | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(
    null
  );

  const isDark = theme === "dark";

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-void text-ivory transition-colors duration-300">
        {/* Persistent Top Masthead + Command Palette (⌘K) */}
        <Masthead
          onOpenResume={() => setResumeOpen(true)}
          onOpenCaseStudy={setActiveCaseStudy}
        />

        {/* Main Content Flow */}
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
        </main>

        {/* Interactive Collaboration Studio & Footer */}
        <ContactStudio />

        {/* Theme-Adaptive Case Study Reader */}
        <CaseStudyDrawer
          projectId={activeCaseStudy}
          onSelectProject={setActiveCaseStudy}
          onClose={() => setActiveCaseStudy(null)}
          onInspectImage={setLightboxImage}
        />

        {/* Printable Interactive Resume / CV Modal */}
        <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />

        {/* High-Resolution Visual Evidence Lightbox */}
        <ImageLightbox image={lightboxImage} onClose={() => setLightboxImage(null)} />

        {/* Global Toast Feedback */}
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: isDark ? "#131519" : "#EAE4D8",
              color: isDark ? "#F3EFE7" : "#121316",
              borderRadius: "0px",
              border: isDark
                ? "1px solid rgba(243, 239, 231, 0.22)"
                : "1px solid rgba(18, 19, 22, 0.22)",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "12px",
              padding: "12px 16px",
            },
            success: {
              iconTheme: {
                primary: isDark ? "#D2FA38" : "#3F6B00",
                secondary: isDark ? "#0B0C0E" : "#F3EFE7",
              },
            },
            error: {
              iconTheme: {
                primary: isDark ? "#FF4D1C" : "#E03E12",
                secondary: isDark ? "#0B0C0E" : "#F3EFE7",
              },
            },
          }}
        />
      </div>
    </MotionConfig>
  );
}
