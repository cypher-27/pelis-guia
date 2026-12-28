import { useId } from 'react';

export function PelisIcon({ className = 'w-7 h-7' }: { className?: string }) {
  const gradId = useId();
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1C1C22" />
          <stop offset="100%" stopColor="#08080A" />
        </linearGradient>
      </defs>
      <rect width="512" height="512" rx="112" fill={`url(#${gradId})`} />
      <rect
        x="8"
        y="8"
        width="496"
        height="496"
        rx="104"
        fill="none"
        stroke="rgba(255,255,255,0.14)"
        strokeWidth="8"
      />
      <path
        d="M196 154c0-15.4 16.9-24.8 30-16.7l154 96c12.3 7.7 12.3 25.7 0 33.4l-154 96c-13.1 8.1-30-1.3-30-16.7V154z"
        fill="#F5F5F7"
      />
    </svg>
  );
}
