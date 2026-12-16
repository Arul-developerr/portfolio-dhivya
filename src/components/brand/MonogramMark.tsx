interface MonogramMarkProps {
  size?: number;
  variant?: 'light' | 'dark';
  animated?: boolean;
  className?: string;
}

export function MonogramMark({
  size = 40,
  variant = 'dark',
  animated = false,
  className = '',
}: MonogramMarkProps) {
  const bg = variant === 'dark' ? '#111A30' : '#FFFFFF';
  const strokeMain = variant === 'dark' ? '#F3F5FA' : '#111A30';
  const borderStroke = variant === 'dark' ? 'rgba(190, 200, 255, 0.25)' : '#D6DBE7';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill={bg} />
      <rect x="1.5" y="1.5" width="61" height="61" rx="12.5" stroke={borderStroke} strokeWidth="1.5" />
      <path
        d="M16 18H26.5C33.4036 18 39 23.5964 39 30.5V33.5C39 40.4036 33.4036 46 26.5 46H16V18Z"
        stroke={strokeMain}
        strokeWidth="3.2"
        strokeLinejoin="round"
        style={
          animated
            ? {
                strokeDasharray: 120,
                strokeDashoffset: 0,
              }
            : undefined
        }
      />
      <path
        d="M35 18H43.5C47.6421 18 51 21.3579 51 25.5C51 29.6421 47.6421 33 43.5 33H35M43 33L51 46"
        stroke="#3548F4"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="49.5" cy="14.5" r="3.75" fill="#FF806B" />
    </svg>
  );
}
