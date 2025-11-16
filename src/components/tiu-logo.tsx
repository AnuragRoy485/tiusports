import type { SVGProps } from 'react';

export function TiuLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 200"
      width="200"
      height="200"
      {...props}
    >
      <circle cx="100" cy="100" r="100" fill="#D81E05" />
      <path
        d="M65 105C70.6667 96.3333 82.6 80.4 90 75M90 75L90 130M90 75C95.6667 80.3333 113.6 96.8 125 105L135 110"
        stroke="white"
        strokeWidth="12"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
