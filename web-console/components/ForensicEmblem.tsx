import React from 'react';

interface Props {
  className?: string;
  size?: number;
}

export default function ForensicEmblem({ className = "h-8 w-8", size = 32 }: Props) {
  return (
    <svg 
      className={className} 
      width={size} 
      height={size} 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="National Digital Forensics Emblem"
    >
      {/* Outer Ashoka / Forensic Shield */}
      <polygon 
        points="50,4 90,20 90,66 50,96 10,66 10,20" 
        stroke="currentColor" 
        strokeWidth="3.5" 
        fill="currentColor" 
        fillOpacity="0.08"
      />
      <polygon 
        points="50,12 82,26 82,62 50,88 18,62 18,26" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        strokeDasharray="4 2"
        opacity="0.4"
      />

      {/* Ashoka Chakra Center (Sovereign Authority) */}
      <circle 
        cx="50" 
        cy="46" 
        r="18" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        fill="none"
      />
      <circle 
        cx="50" 
        cy="46" 
        r="4.5" 
        fill="currentColor"
      />
      
      {/* 24 Spokes representation (12 diagonal double spokes) */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="50"
          y1="46"
          x2={50 + 17 * Math.cos((deg * Math.PI) / 180)}
          y2={46 + 17 * Math.sin((deg * Math.PI) / 180)}
          stroke="currentColor"
          strokeWidth="1"
          opacity="0.75"
        />
      ))}

      {/* Forensic Cryptographic Scale of Justice Base */}
      <path 
        d="M30 76 L50 71 L70 76" 
        stroke="currentColor" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
      />
      <line x1="50" y1="64" x2="50" y2="82" stroke="currentColor" strokeWidth="2.5" />
      <line x1="38" y1="82" x2="62" y2="82" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
