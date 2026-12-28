import { useState, type ReactNode } from "react";

interface ToolLogoSpec {
  id: string;
  name: string;
  icon: ReactNode;
}

const TOOL_LOGOS: ToolLogoSpec[] = [
  {
    id: "react",
    name: "React",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <circle cx="12" cy="12" r="2.1" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.9" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.9" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: "nextjs",
    name: "Next.js",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.75" />
        <path
          d="M8.5 16V8.2L16.8 18.4M15.5 8.2V13.6"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3.2" fill="currentColor" />
        <path
          d="M6.8 11.2H12.2M9.5 11.2V17.4M14.2 16.5C14.8 17.1 15.6 17.4 16.6 17.4C17.8 17.4 18.6 16.7 18.6 15.8C18.6 14.9 17.9 14.5 16.5 14.1C15.2 13.7 14.4 13.3 14.4 12.2C14.4 11.2 15.3 10.6 16.5 10.6C17.3 10.6 18 10.8 18.5 11.3"
          stroke="rgb(var(--c-void))"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="3.2" fill="currentColor" />
        <path
          d="M10.8 10.8V15.9C10.8 17.1 10.1 17.7 9 17.7C8.2 17.7 7.6 17.4 7.2 16.9M14 16.6C14.5 17.2 15.4 17.6 16.4 17.6C17.7 17.6 18.5 16.9 18.5 15.9C18.5 14.9 17.7 14.5 16.3 14.1C15.1 13.7 14.3 13.3 14.3 12.2C14.3 11.2 15.2 10.5 16.4 10.5C17.2 10.5 17.9 10.8 18.3 11.2"
          stroke="rgb(var(--c-void))"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 6C8.8 6 6.8 7.6 6 10.8C7.2 9.2 8.6 8.6 10.2 9C11.1 9.2 11.8 9.9 12.5 10.6C13.7 11.8 15 13.2 18 13.2C21.2 13.2 23.2 11.6 24 8.4C22.8 10 21.4 10.6 19.8 10.2C18.9 10 18.2 9.3 17.5 8.6C16.3 7.4 15 6 12 6ZM6 13.2C2.8 13.2 0.8 14.8 0 18C1.2 16.4 2.6 15.8 4.2 16.2C5.1 16.4 5.8 17.1 6.5 17.8C7.7 19 9 20.4 12 20.4C15.2 20.4 17.2 18.8 18 15.6C16.8 17.2 15.4 17.8 13.8 17.4C12.9 17.2 12.2 16.5 11.5 15.8C10.3 14.6 9 13.2 6 13.2Z" />
      </svg>
    ),
  },
  {
    id: "react-native",
    name: "React Native",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" aria-hidden="true">
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.4" />
        <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="4.2" ry="1.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  {
    id: "nodejs",
    name: "Node.js",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2.4 20.4 7.2 20.4 16.8 12 21.6 3.6 16.8 3.6 7.2" />
        <path d="M9.6 9.4V13.8C9.6 14.7 9 15.2 8.2 15.2C7.6 15.2 7.2 14.9 6.9 14.5M16.4 10.5C15.9 9.9 15 9.6 14.1 9.8C13.2 10 12.7 10.7 12.9 11.4C13.1 12.1 14 12.3 14.9 12.5C15.9 12.7 16.7 13.1 16.7 14C16.7 14.9 15.7 15.5 14.4 15.5C13.5 15.5 12.7 15.1 12.2 14.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: "express",
    name: "Express.js",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.2 12.5H10.5C10.5 9.9 8.9 8.3 6.9 8.3C4.8 8.3 3.2 10 3.2 12.3C3.2 14.7 4.8 16.3 7.1 16.3C8.5 16.3 9.6 15.7 10.2 14.8" />
        <path d="M13.8 8.6L20.4 16M20.4 8.6L13.8 16" />
      </svg>
    ),
  },
  {
    id: "python",
    name: "Python",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3H9C7.3 3 6.5 3.9 6.5 5.4V8.5H12.5V9.8H5.5C3.9 9.8 3 10.8 3 12.5V14.2C3 15.8 3.9 16.8 5.5 16.8H7.2V14.1C7.2 12.3 8.4 11.2 10.2 11.2H14.8C16 11.2 17 10.2 17 9V5.4C17 3.9 15.7 3 12 3Z" />
        <path d="M12 21H15C16.7 21 17.5 20.1 17.5 18.6V15.5H11.5V14.2H18.5C20.1 14.2 21 13.2 21 11.5V9.8C21 8.2 20.1 7.2 18.5 7.2H16.8V9.9C16.8 11.7 15.6 12.8 13.8 12.8H9.2C8 12.8 7 13.8 7 15V18.6C7 20.1 8.3 21 12 21Z" />
        <circle cx="9.2" cy="5.7" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="14.8" cy="18.3" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "fastapi",
    name: "FastAPI",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" />
        <path d="M13.2 6.8L8.4 12.8H12L10.8 17.2L15.6 11.2H12L13.2 6.8Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: "mysql",
    name: "MySQL",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
        <path d="M4.5 6V18C4.5 19.5 7.9 20.8 12 20.8C16.1 20.8 19.5 19.5 19.5 18V6" />
        <path d="M4.5 12C4.5 13.5 7.9 14.8 12 14.8C16.1 14.8 19.5 13.5 19.5 12" />
      </svg>
    ),
  },
  {
    id: "php",
    name: "PHP",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <ellipse cx="12" cy="12" rx="10" ry="5.6" stroke="currentColor" strokeWidth="1.6" />
        <path
          d="M6.4 13.8V10.1H8.1C8.9 10.1 9.3 10.5 9.3 11.1C9.3 11.8 8.8 12.2 8.1 12.2H6.5M10.9 8.9V13.8M10.9 11.2C11.2 10.5 11.7 10.1 12.4 10.1C13.1 10.1 13.5 10.6 13.5 11.4V13.8M15.1 13.8V10.1H16.8C17.6 10.1 18 10.5 18 11.1C18 11.8 17.5 12.2 16.8 12.2H15.2"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: "laravel",
    name: "Laravel",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4.5 6.2L8.2 4.2L11.8 6.2L8.2 8.2Z" />
        <path d="M4.5 6.2V17.2L12 21.2L19.5 17.2V13.2L15.8 11.2L11.8 13.4" />
        <path d="M8.2 8.2V15.2L12 17.2L19.5 13.2" />
        <path d="M11.8 6.2V13.4L15.8 15.4" />
        <path d="M12 17.2V21.2" />
      </svg>
    ),
  },
  {
    id: "esp32",
    name: "ESP32 IoT",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.8" />
        <path d="M9 2.5V6M15 2.5V6M9 18V21.5M15 18V21.5M2.5 9H6M2.5 15H6M18 9H21.5M18 15H21.5" />
      </svg>
    ),
  },
  {
    id: "yolo",
    name: "YOLOv11s AI",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 8V5.5C4 4.7 4.7 4 5.5 4H8M16 4H18.5C19.3 4 20 4.7 20 5.5V8M20 16V18.5C20 19.3 19.3 20 18.5 20H16M8 20H5.5C4.7 20 4 19.3 4 18.5V16" />
        <circle cx="12" cy="12" r="3" />
      </svg>
    ),
  },
  {
    id: "git",
    name: "Git",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="4.5" y="4.5" width="15" height="15" rx="2.5" transform="rotate(45 12 12)" />
        <circle cx="12" cy="8.5" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="12" cy="15.5" r="1.4" fill="currentColor" stroke="none" />
        <circle cx="15.2" cy="12" r="1.4" fill="currentColor" stroke="none" />
        <path d="M12 9.8V14.2M12.5 9.8L14.5 11.4" />
      </svg>
    ),
  },
  {
    id: "figma",
    name: "Figma",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3H9.5C8.1 3 7 4.1 7 5.5C7 6.9 8.1 8 9.5 8H12V3Z" />
        <path d="M12 3H14.5C15.9 3 17 4.1 17 5.5C17 6.9 15.9 8 14.5 8H12V3Z" />
        <path d="M12 8H9.5C8.1 8 7 9.1 7 10.5C7 11.9 8.1 13 9.5 13H12V8Z" />
        <circle cx="14.5" cy="10.5" r="2.5" />
        <path d="M12 13H9.5C8.1 13 7 14.1 7 15.5C7 16.9 8.1 18 9.5 18C10.9 18 12 16.9 12 15.5V13Z" />
      </svg>
    ),
  },
  {
    id: "postman",
    name: "Postman",
    icon: (
      <svg className="w-6 h-6 sm:w-7 sm:h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9.2" />
        <path d="M14.8 9.2L9.4 14.6M11 8.5L15.5 13" />
      </svg>
    ),
  },
];

// Each seamless half repeats the full set twice so even wide 2560px monitors never expose an empty gap
const HALF_ITEMS = [...TOOL_LOGOS, ...TOOL_LOGOS];

export default function ToolsMarquee() {
  const [hovered, setHovered] = useState(false);
  const [touchPaused, setTouchPaused] = useState(false);

  const renderHalf = (isDuplicate: boolean) => (
    <div
      aria-hidden={isDuplicate ? "true" : undefined}
      className={`flex shrink-0 items-center gap-7 sm:gap-12 pr-7 sm:pr-12 ${
        isDuplicate ? "tools-marquee-dup" : ""
      }`}
    >
      {HALF_ITEMS.map((tool, idx) => (
        <span
          key={`${isDuplicate ? "b" : "a"}-${idx}-${tool.id}`}
          title={tool.name}
          aria-label={isDuplicate ? undefined : tool.name}
          className="shrink-0 w-10 h-10 sm:w-11 sm:h-11 inline-flex items-center justify-center text-ash/75 hover:text-emberdeep hover:scale-110 transition-all duration-200 cursor-default select-none"
        >
          {tool.icon}
        </span>
      ))}
    </div>
  );

  return (
    <div
      data-paused={hovered || touchPaused ? "true" : "false"}
      onPointerEnter={(e) => {
        if (e.pointerType !== "touch") setHovered(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "touch") setHovered(false);
      }}
      onTouchStart={() => setTouchPaused(true)}
      onTouchEnd={() => setTouchPaused(false)}
      onTouchCancel={() => setTouchPaused(false)}
      className="tools-marquee-root relative w-full border-b border-ivory/10 bg-void mb-12 sm:mb-16"
    >
      <div className="tools-marquee-viewport relative overflow-hidden no-scrollbar py-3.5 sm:py-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 bg-gradient-to-r from-void to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 bg-gradient-to-l from-void to-transparent z-10"
        />

        <div className="tools-marquee-track flex w-max items-center">
          {renderHalf(false)}
          {renderHalf(true)}
        </div>
      </div>
    </div>
  );
}
