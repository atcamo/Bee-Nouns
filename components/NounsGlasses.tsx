import React from 'react';

interface Props {
  className?: string;
  color?: string; // The main color (e.g. red)
}

export const NounsGlasses: React.FC<Props> = ({ className = "w-24 h-auto", color = "#E63433" }) => {
  return (
    <svg 
      viewBox="0 0 32 32" 
      className={className} 
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges" // Important for pixel art
    >
        {/* Left Frame Outline */}
        <rect x="5" y="10" width="9" height="9" fill="black" />
        
        {/* Right Frame Outline */}
        <rect x="16" y="10" width="9" height="9" fill="black" />
        
        {/* Bridge */}
        <rect x="14" y="13" width="2" height="3" fill="black" />
        <rect x="14" y="14" width="2" height="1" fill={color} />

        {/* The Arm (Temple) - Left Side */}
        <rect x="1" y="13" width="4" height="3" fill="black" />
        <rect x="1" y="13" width="2" height="7" fill="black" />
        <rect x="2" y="14" width="3" height="1" fill={color} />
        <rect x="2" y="14" width="1" height="5" fill={color} />

        {/* LENSES */}
        <rect x="6" y="11" width="7" height="7" fill={color} />
        <rect x="17" y="11" width="7" height="7" fill={color} />

        {/* PUPILS (Centered) */}
        <rect x="8" y="13" width="3" height="3" fill="black" />
        <rect x="8" y="13" width="1" height="1" fill="white" /> 

        <rect x="19" y="13" width="3" height="3" fill="black" />
        <rect x="19" y="13" width="1" height="1" fill="white" />
    </svg>
  );
};
