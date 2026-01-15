import React from 'react';
import { PoseData } from '../types';

interface PoseOverlayProps {
  pose: PoseData | null;
}

const PoseOverlay: React.FC<PoseOverlayProps> = ({ pose }) => {
  if (!pose) return null;

  return (
    <div className="absolute inset-0 pointer-events-none z-10 flex items-center justify-center">
      {/* Container slightly smaller than full screen to center the figure */}
      <div className="w-full h-full max-w-md max-h-[85%] relative">
         <svg
          viewBox={pose.viewBox}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-full filter drop-shadow-lg"
          style={{ 
            filter: 'drop-shadow(0px 0px 3px rgba(0,0,0,0.5))'
          }}
        >
          <path
            d={pose.svgPath}
            fill="none"
            stroke="white"
            strokeWidth="2" 
            strokeLinecap="round"
            strokeLinejoin="round"
            className="opacity-100" // Fully opaque for crisp white lines
          />
        </svg>
        <div className="absolute bottom-16 left-0 right-0 text-center">
            <span className="text-white text-xs font-bold tracking-widest bg-black/40 px-3 py-1.5 rounded-full backdrop-blur-sm border border-white/20">
                {pose.name}
            </span>
        </div>
      </div>
    </div>
  );
};

export default PoseOverlay;