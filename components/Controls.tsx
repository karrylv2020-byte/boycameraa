import React from 'react';

interface ControlsProps {
  onCapture: () => void;
  onAiPose: () => void;
  isProcessing: boolean;
  lastImage: string | null;
  onOpenGallery: () => void;
}

const Controls: React.FC<ControlsProps> = ({ 
  onCapture, 
  onAiPose, 
  isProcessing, 
  lastImage,
  onOpenGallery
}) => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/80 to-transparent flex items-center justify-between px-8 pb-8 z-30">
      
      {/* Gallery / Preview Button */}
      <div className="w-16 h-16 flex items-center justify-center">
        <button 
          onClick={onOpenGallery}
          className="w-12 h-12 rounded-lg overflow-hidden border-2 border-white/30 bg-gray-800 transition active:scale-95"
        >
          {lastImage ? (
            <img src={lastImage} alt="Last capture" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/50">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="m2.25 15.75 5.159-5.159a2.25 2.25 0 0 1 3.182 0l5.159 5.159m-1.5-1.5 1.409-1.409a2.25 2.25 0 0 1 3.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 0 0 1.5-1.5V6a1.5 1.5 0 0 0-1.5-1.5H3.75A1.5 1.5 0 0 0 2.25 6v12a1.5 1.5 0 0 0 1.5 1.5Zm10.5-11.25h.008v.008h-.008V8.25Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Z" />
              </svg>
            </div>
          )}
        </button>
      </div>

      {/* Shutter Button */}
      <div className="flex-1 flex justify-center">
        <button
          onClick={onCapture}
          className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center transition active:scale-90"
          aria-label="拍摄"
        >
          <div className="w-16 h-16 bg-white rounded-full"></div>
        </button>
      </div>

      {/* AI Pose Button */}
      <div className="w-16 h-16 flex items-center justify-center relative">
        <button
          onClick={onAiPose}
          disabled={isProcessing}
          className={`flex flex-col items-center justify-center gap-1 transition-all ${isProcessing ? 'opacity-50' : 'active:scale-95'}`}
        >
          <div className="relative p-2 rounded-full bg-yellow-500/10 border border-yellow-500/50">
             {isProcessing ? (
                <div className="w-6 h-6 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin"></div>
             ) : (
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-yellow-400">
                    <path fillRule="evenodd" d="M9 4.5a.75.75 0 0 1 .721.544l.813 2.846a3.75 3.75 0 0 0 2.576 2.576l2.846.813a.75.75 0 0 1 0 1.442l-2.846.813a3.75 3.75 0 0 0-2.576 2.576l-.813 2.846a.75.75 0 0 1-1.442 0l-.813-2.846a3.75 3.75 0 0 0-2.576-2.576l-2.846-.813a.75.75 0 0 1 0-1.442l2.846-.813a3.75 3.75 0 0 0 2.576-2.576l.813-2.846A.75.75 0 0 1 9 4.5ZM1.5 2.25a.75.75 0 0 1 .75.75v2.25h2.25a.75.75 0 0 1 0 1.5H2.25v2.25a.75.75 0 0 1-1.5 0v-2.25H.5a.75.75 0 0 1 0-1.5h.25v-2.25a.75.75 0 0 1 .75-.75Z" clipRule="evenodd" />
                </svg>
             )}
          </div>
          <span className="text-[10px] font-bold tracking-wider text-yellow-400">AI 姿势</span>
        </button>
      </div>
    </div>
  );
};

export default Controls;