import React from 'react';

interface Props {
  className?: string;
}

export default function ForensicEmblem({ className = "h-8 w-8" }: Props) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon 
        points="50,6 88,24 88,68 50,94 12,68 12,24" 
        stroke="#22d3ee" 
        strokeWidth="3" 
        fill="#0f172a" 
        fillOpacity="0.85"
      />
      <polygon 
        points="50,15 80,30 80,64 50,85 20,64 20,30" 
        stroke="#0ea5e9" 
        strokeWidth="1.5" 
        strokeDasharray="3 3"
      />
      <circle 
        cx="50" 
        cy="45" 
        r="16" 
        stroke="#10b981" 
        strokeWidth="2.5" 
        fill="#020617"
      />
      <path 
        d="M42 45 L48 51 L59 39" 
        stroke="#10b981" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M34 65 L50 74 L66 65" 
        stroke="#38bdf8" 
        strokeWidth="2" 
        strokeLinecap="round"
      />
      <circle cx="50" cy="22" r="3" fill="#22d3ee" />
      <circle cx="73" cy="35" r="2.5" fill="#22d3ee" />
      <circle cx="27" cy="35" r="2.5" fill="#22d3ee" />
      <line x1="50" y1="25" x2="50" y2="29" stroke="#22d3ee" strokeWidth="1.5" />
    </svg>
  );
}
