import { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const RotateLeftIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M4 5v5h5" />
    <path d="M5.5 15a7 7 0 1 0 1.2-7.4L4 10" />
  </svg>
);

export const RotateRightIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M20 5v5h-5" />
    <path d="M18.5 15a7 7 0 1 1-1.2-7.4L20 10" />
  </svg>
);

export const MinusIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M5 12h14" />
  </svg>
);

export const PlusIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const CompassIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 5.5 14.2 12h-4.4Z" fill="#d1495b" stroke="none" />
    <path d="M12 18.5 9.8 12h4.4Z" fill="currentColor" stroke="none" />
  </svg>
);

export const TagIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M3 12V4h8l10 10-8 8Z" />
    <circle cx="7.5" cy="8.5" r="1.4" fill="currentColor" />
  </svg>
);

export const PulseIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M2 12h4l2-5 3 10 3-12 2.5 7H22" />
  </svg>
);

export const CloseIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const HomeIcon = (props: IconProps) => (
  <svg {...base} {...props} fill="currentColor" stroke="none">
    <path d="M12 3 2.5 11h2.8v9.5h5.2v-6h3v6h5.2V11h2.8Z" />
  </svg>
);

export const BookIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M2.5 5.5c3-1.4 6.2-1.4 9.5.6v13.4c-3.3-2-6.5-2-9.5-.6Z" />
    <path d="M21.5 5.5c-3-1.4-6.2-1.4-9.5.6v13.4c3.3-2 6.5-2 9.5-.6Z" />
  </svg>
);

export const ChipIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="6" y="6" width="12" height="12" rx="1.5" />
    <rect x="9.5" y="9.5" width="5" height="5" rx=".5" fill="currentColor" />
    <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
  </svg>
);

export const PlayIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="1.5" />
    <path d="M10 9v6l5-3Z" fill="currentColor" />
  </svg>
);

export const GearIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="3" />
    <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z" />
  </svg>
);

export const CrosshairIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="2.5" fill="currentColor" stroke="none" />
    <path d="M12 3v5M12 16v5M3 12h5M16 12h5" />
  </svg>
);

export const CheckIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);

export const LockIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <rect x="5" y="11" width="14" height="10" rx="1.5" />
    <path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </svg>
);

export const ArrowLeftIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const ArrowRightIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export function BrandMark(props: IconProps) {
  return (
    <svg width="58" height="58" viewBox="0 0 64 64" aria-hidden {...props}>
      <rect x="4" y="4" width="56" height="56" rx="16" fill="var(--ap-ink)" />
      <path
        d="M12 34h8l3.5-8 5 16 5-16 5 16 3.5-8h10"
        fill="none"
        stroke="var(--ap-paper)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="52" cy="34" r="4.5" fill="var(--ap-teal)" />
    </svg>
  );
}

export const BoltIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12Z" />
  </svg>
);

export const ResistorIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M2 12h3.5l1.5-4 3 8 3-8 3 8 1.5-4H22" />
  </svg>
);

export const LedIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M7 11a5 5 0 0 1 10 0v5H7Z" />
    <path d="M5 16h14M9.5 16v6M14.5 16v5" />
  </svg>
);

export const FlameIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 22a7 7 0 0 0 7-7c0-4-3-6.5-4-10-2 2-2.5 4-2.5 5.5C11 9 10 8 9.5 6.5 7 9 5 11.5 5 15a7 7 0 0 0 7 7Z" />
  </svg>
);

export const TraceIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="5" cy="5" r="2" />
    <circle cx="19" cy="19" r="2" />
    <path d="M7 5h5l5 5v7" />
  </svg>
);

export const ChevronRightIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

export const ChevronLeftIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="m15 5-7 7 7 7" />
  </svg>
);

export const ResetIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
    <path d="M3 3v5h5" />
  </svg>
);

export const TargetIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <circle cx="12" cy="12" r="9" />
    <circle cx="12" cy="12" r="5" />
    <circle cx="12" cy="12" r="1.5" fill="currentColor" />
  </svg>
);

export const CubeIcon = (props: IconProps) => (
  <svg {...base} {...props}>
    <path d="M12 2.5 20.5 7v10L12 21.5 3.5 17V7Z" />
    <path d="M3.5 7 12 11.5 20.5 7M12 11.5v10" />
  </svg>
);
