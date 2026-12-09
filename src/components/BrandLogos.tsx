interface LogoProps {
  className?: string;
}

export function CanvaLogo({ className = 'w-6 h-6' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="canva-bg-grad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="52%" stopColor="#4A6CF7" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="22" fill="url(#canva-bg-grad)" />
      {/* Recognizable Canva script C monogram */}
      <path
        d="M32.4 29.8c-1.5 2.5-4.3 4.8-8.1 4.8-5.1 0-8.6-3.9-8.6-9.8 0-6.7 4.4-11.9 10.1-11.9 3.6 0 6.1 1.9 6.1 4.6 0 1.8-1.1 3.1-2.6 3.1-1.2 0-2-.8-2-1.9 0-.9.5-1.5 1.1-1.9-.6-.7-1.6-1.1-2.8-1.1-3.6 0-6 3.7-6 8.8 0 4.3 2.1 6.9 5.5 6.9 2.6 0 4.6-1.4 5.9-3.4.4-.6 1.2-.7 1.7-.3.5.5.5 1.4.1 2.1Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function FigmaLogo({ className = 'w-5 h-6' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 38 57"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.5 57a9.5 9.5 0 0 0 9.5-9.5V38H9.5a9.5 9.5 0 0 0 0 19Z" fill="#0ACF83" />
      <path d="M0 28.5A9.5 9.5 0 0 1 9.5 19H19v19H9.5A9.5 9.5 0 0 1 0 28.5Z" fill="#A259FF" />
      <path d="M0 9.5A9.5 9.5 0 0 1 9.5 0H19v19H9.5A9.5 9.5 0 0 1 0 9.5Z" fill="#F24E1E" />
      <path d="M19 0h9.5a9.5 9.5 0 0 1 0 19H19V0Z" fill="#FF7262" />
      <path d="M38 28.5a9.5 9.5 0 1 1-19 0 9.5 9.5 0 0 1 19 0Z" fill="#1ABCFE" />
    </svg>
  );
}

export function BloomHubLogo({ className = 'w-6 h-6' }: LogoProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Geometric diamond lotus emblem matching the live BloomHub portal navbar */}
      <path
        d="M20 4L33.5 20L20 36L6.5 20L20 4Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M20 36C14 29.5 12.2 21.5 14.5 11.5C21.5 15.2 24.5 22.8 20 36Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M20 36C26 29.5 27.8 21.5 25.5 11.5C18.5 15.2 15.5 22.8 20 36Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="M20 17.5C22.2 22.2 22.2 28.8 20 36C17.8 28.8 17.8 22.2 20 17.5Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}
