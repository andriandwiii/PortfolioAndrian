import { useEffect, useState } from "react";
import { IMAGE_DIMENSIONS } from "../data/portfolio";

interface PortfolioImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  loading?: "eager" | "lazy";
  priority?: boolean;
}

export default function PortfolioImage({
  src,
  alt,
  className = "w-full h-full object-cover",
  width,
  height,
  loading = "lazy",
  priority = false,
}: PortfolioImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const dims = IMAGE_DIMENSIONS[src];
  const resolvedWidth = width ?? dims?.width;
  const resolvedHeight = height ?? dims?.height;

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full min-h-[160px] flex flex-col items-center justify-center p-4 text-center bg-slatebase border border-ivory/15 text-ash font-mono text-xs"
      >
        <span className="text-ember font-bold uppercase tracking-wider mb-1">
          IMAGE UNAVAILABLE
        </span>
        <span className="max-w-xs line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      width={resolvedWidth}
      height={resolvedHeight}
      loading={priority ? "eager" : loading}
      decoding="async"
      {...(priority ? { fetchPriority: "high" } : {})}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

