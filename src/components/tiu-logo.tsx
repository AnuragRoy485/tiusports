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
      <circle cx="100" cy="100" r="100" fill="white" />
      <g>
        <circle cx="100" cy="70" r="25" fill="#E40000" />
        <path
          d="M108 60 L 108 75 L 115 75 M 108 75 Q 92 75 92 85 M 92 60 L 92 85"
          stroke="white"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <text
        x="100"
        y="125"
        fontFamily="Arial, sans-serif"
        fontSize="14"
        fontWeight="bold"
        textAnchor="middle"
        fill="black"
      >
        TECHNO INDIA™ UNIVERSITY
      </text>
      <line
        x1="25"
        y1="132"
        x2="175"
        y2="132"
        stroke="black"
        strokeWidth="1"
      />
      <text
        x="100"
        y="150"
        fontFamily="Arial, sans-serif"
        fontSize="12"
        textAnchor="middle"
        fill="black"
      >
        WEST BENGAL
      </text>
      <text
        x="100"
        y="175"
        fontFamily="Arial, sans-serif"
        fontSize="24"
        fontStyle="italic"
        textAnchor="middle"
        fill="black"
      >
        Sports
      </text>
    </svg>
  );
}
