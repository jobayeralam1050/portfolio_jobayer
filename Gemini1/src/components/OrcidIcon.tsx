interface OrcidIconProps {
  className?: string;
}

/**
 * Clean circular ORCID "iD" mark matching Lucide icon sizing and alignment.
 */
export function OrcidIcon({ className = 'w-3.5 h-3.5' }: OrcidIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M8.5 10.5v5.5" />
      <circle cx="8.5" cy="7.5" r="0.6" fill="currentColor" stroke="none" />
      <path d="M12.2 10.5h2.1a2.75 2.75 0 0 1 0 5.5h-2.1v-5.5Z" />
    </svg>
  );
}
