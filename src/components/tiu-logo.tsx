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
      <circle cx="100" cy="100" r="100" fill="#E40000" />
      <g transform="translate(5, 15) scale(0.9)">
        <path
          d="M 60,80 L 60,120 L 100,120 M 60,100 L 100,100"
          stroke="white"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 110,120 L 110,80 C 110,60 140,60 140,80 L 140,120"
          stroke="white"
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
