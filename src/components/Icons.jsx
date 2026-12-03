const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": "true",
  focusable: "false",
};

function Svg({ size = 20, className, children }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} className={className} {...base}>
      {children}
    </svg>
  );
}

export function ArrowRight({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </Svg>
  );
}

export function ArrowUpRight({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Svg>
  );
}

export function Phone({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="M7.6 3.5 5.2 4.4c-1 .4-1.6 1.5-1.3 2.6 1 4.9 5 9 9.9 10.1 1.1.2 2.2-.4 2.6-1.4l.9-2.3-3.6-2.1-1.4 1.5a11.6 11.6 0 0 1-3.5-3.5l1.5-1.4Z" />
    </Svg>
  );
}

export function Mail({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="m4 7 8 6 8-6" />
    </Svg>
  );
}

export function MapPin({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="M12 21s6.5-5.6 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10" r="2.4" />
    </Svg>
  );
}

export function Menu({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="M3.5 7h17M3.5 12h17M3.5 17h17" />
    </Svg>
  );
}

export function Close({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="m5.5 5.5 13 13M18.5 5.5l-13 13" />
    </Svg>
  );
}

export function ChevronDown({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="m6 9.5 6 6 6-6" />
    </Svg>
  );
}

export function Plus({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="M12 5v14M5 12h14" />
    </Svg>
  );
}

export function Check({ size = 16, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="m4.5 12.5 5 5 10-11" />
    </Svg>
  );
}

export function Droplet({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <path d="M12 3s6 6.6 6 11a6 6 0 0 1-12 0c0-4.4 6-11 6-11Z" />
    </Svg>
  );
}

export function Compass({ size, className }) {
  return (
    <Svg size={size} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </Svg>
  );
}
