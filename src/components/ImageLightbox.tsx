import { useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDialogA11y } from "../hooks/useDialogA11y";
import PortfolioImage from "./PortfolioImage";
import { CloseIcon } from "./Icons";

interface ImageLightboxProps {
  image: { src: string; caption: string } | null;
  onClose: () => void;
}

export default function ImageLightbox({ image, onClose }: ImageLightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  useDialogA11y({
    open: Boolean(image),
    onClose,
    containerRef: dialogRef,
  });

  return (
    <AnimatePresence>
      {image && (
        <div className="no-print fixed inset-0 z-[260] flex items-center justify-center p-3 sm:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/80 lg:backdrop-blur-sm"
          />

          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="lightbox-caption"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-5xl rounded-2xl border border-ivory/20 bg-void shadow-2xl overflow-hidden flex flex-col max-h-[90dvh] focus:outline-none"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-ivory/10 bg-slatebase">
              <p id="lightbox-caption" className="text-xs font-medium text-ivory truncate">
                {image.caption}
              </p>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close image preview"
                className="w-11 h-11 rounded-lg border border-ivory/15 hover:border-ember flex items-center justify-center text-ash hover:text-emberdeep transition-colors shrink-0"
              >
                <CloseIcon className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 sm:p-6 bg-slatebase/50 flex items-center justify-center overflow-auto">
              <PortfolioImage
                src={image.src}
                alt={image.caption}
                loading="eager"
                wrapperClassName="w-full max-w-full min-h-[200px] rounded-lg border border-ivory/10"
                className="max-h-[75vh] w-auto object-contain mx-auto rounded-lg"
              />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
