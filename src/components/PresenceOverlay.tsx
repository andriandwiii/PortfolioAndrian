import { type ReactNode } from "react";
import { motion, useIsPresent } from "framer-motion";

interface PresenceOverlayProps {
  className: string;
  backdropClassName: string;
  backdropTransitionDuration?: number;
  onDismiss: () => void;
  children: ReactNode;
}

/**
 * Portal wrapper for AnimatePresence overlays that drops pointer interception
 * immediately when exiting so underlying navigation remains interactive.
 */
export default function PresenceOverlay({
  className,
  backdropClassName,
  backdropTransitionDuration = 0.22,
  onDismiss,
  children,
}: PresenceOverlayProps) {
  const isPresent = useIsPresent();

  return (
    <div
      className={`${className} ${isPresent ? "pointer-events-auto" : "pointer-events-none"}`}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: backdropTransitionDuration }}
        onClick={isPresent ? onDismiss : undefined}
        className={`${backdropClassName} ${
          isPresent ? "pointer-events-auto" : "pointer-events-none"
        }`}
      />
      {children}
    </div>
  );
}

