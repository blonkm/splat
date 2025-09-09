
import type { SVGProps } from 'react';

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 200 150"
      {...props}
    >
      <path 
        fill="#003366" 
        d="M100 5C70 5 60 20 40 25S5 40 5 60s10 40 30 45 30 20 65 20 35-5 50-25 20-35 5-50S130 5 100 5zm-1.5 86.5c-4.8 0-8.8-3.9-8.8-8.8s4-8.8 8.8-8.8 8.8 3.9 8.8 8.8-4 8.8-8.8 8.8z"
      >
        <animateTransform 
          attributeName="transform" 
          type="rotate" 
          from="0 100 75" 
          to="360 100 75" 
          dur="20s" 
          repeatCount="indefinite"
        />
      </path>
      <text x="68" y="90" fontFamily="sans-serif" fontSize="40" fill="white" fontWeight="bold">S</text>
      <text x="110" y="90" fontFamily="sans-serif" fontSize="40" fill="white" fontWeight="bold">L</text>
      <path fill="#2E8540" d="M85 55h20v40H85z">
         <animate attributeName="fill" values="#2E8540;#3AA655;#2E8540" dur="5s" repeatCount="indefinite" />
      </path>
      <text x="88" y="90" fontFamily="sans-serif" fontSize="40" fill="white" fontWeight="bold">P</text>
      <text x="100" y="125" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#003366">Stichting Praktijk Leren</text>
      <text x="100" y="140" textAnchor="middle" fontFamily="sans-serif" fontSize="12" fill="#003366">Administratie Tool</text>
    </svg>
  );
}
