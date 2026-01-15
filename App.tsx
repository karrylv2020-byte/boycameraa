import React, { useState, useRef, useCallback, useEffect } from 'react';
import Camera, { CameraHandle } from './components/Camera';
import PoseOverlay from './components/PoseOverlay';
import Controls from './components/Controls';
import { suggestPoseFromImage, hasApiKey } from './services/geminiService';
import { POSES } from './constants';
import { CapturedImage } from './types';

const App: React.FC = () => {
  const cameraRef = useRef<CameraHandle>(null);
  const [currentPoseId, setCurrentPoseId] = useState<string>(POSES[0].id);
  const [isProcessing, setIsProcessing] = useState(false);
  const [gallery, setGallery] = useState<CapturedImage[]>([]);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [flashEffect, setFlashEffect] = useState(false);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [isConfigured, setIsConfigured] = useState(true);

  // Check for API Key on mount
  useEffect(() => {
    const configured = hasApiKey();
    setIsConfigured(configured);
  }, []);

  // Derived state
  const currentPose = POSES.find(p => p.id === currentPoseId) || null;
  const lastImage = gallery.length > 0 ? gallery[gallery.length - 1].dataUrl : null;

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
  };

  const handleAiPoseClick = useCallback(async () => {
    if (isProcessing) return;
    setIsProcessing(true);

    try {
      // 1. Capture a low-latency frame for analysis
      const imageData = cameraRef.current?.capture();
      
      if (imageData) {
        // 2. Send to Gemini
        const suggestedId = await suggestPoseFromImage(imageData);
        
        // 3. Update Pose
        if (suggestedId) {
            setCurrentPoseId(suggestedId);
        }
      } else {
          // Fallback if capture fails: just cycle to next pose
          const currentIndex = POSES.findIndex(p => p.id === currentPoseId);
          const nextIndex = (currentIndex + 1) % POSES.length;
          setCurrentPoseId(POSES[nextIndex].id);
      }
    } catch (e) {
      console.error(e);
      // Fallback: Cycle
      const currentIndex = POSES.findIndex(p => p.id === currentPoseId);
      const nextIndex = (currentIndex + 1) % POSES.length;
      setCurrentPoseId(POSES[nextIndex].id);
    } finally {
      setIsProcessing(false);
    }
  }, [currentPoseId, isProcessing]);

  const handleCapture = useCallback(() => {
    const imageData = cameraRef.current?.capture();
    if (imageData) {
        // Flash effect
        setFlashEffect(true);
        setTimeout(() => setFlashEffect(false), 150);

        const newImage: CapturedImage = {
            id: Date.now().toString(),
            dataUrl: imageData,
            timestamp: Date.now()
        };
        setGallery(prev => [...prev, newImage]);
    }
  }, []);

  const handleOpenGallery = () => {
      if (gallery.length > 0) setIsGalleryOpen(true);
  };

  // Error State for Missing API Key
  if (!isConfigured) {
    return (
      <div className="fixed inset-0 bg-black flex flex-col items-center justify-center p-8 text-center text-white">
        <div className="w-16 h-16 text-red-500 mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-full h-full">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
          </svg>
        </div>
        <h1 className="text-xl font-bold mb-2">配置错误</h1>
        <p className="text-gray-400 mb-6">未检测到 API 密钥。请确保您已在 Vercel 项目设置中配置了环境变量。</p>
        <code className="bg-gray-800 px-4 py-2 rounded text-sm text-yellow-400 mb-6 block">
          NEXT_PUBLIC_GEMINI_API_KEY
        </code>
        <p className="text-xs text-gray-500">
          请在部署设置中添加此变量，并填入您的 Google Gemini API Key。
        </p>
      </div>
    );
  }

  if (isGalleryOpen) {
      return (
          <div className="fixed inset-0 bg-black z-50 flex flex-col">
              <div className="p-4 flex justify-between items-center bg-black/50 backdrop-blur-md z-10 absolute top-0 w-full">
                  <button onClick={() => setIsGalleryOpen(false)} className="text-white flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                    返回相机
                  </button>
                  <span className="text-white font-bold">{gallery.length} 张照片</span>
              </div>
              <div className="flex-1 overflow-y-auto no-scrollbar grid grid-cols-2 gap-1 p-1 mt-16">
                  {gallery.slice().reverse().map(img => (
                      <img key={img.id} src={img.dataUrl} className="w-full aspect-[9/16] object-cover rounded-sm" />
                  ))}
              </div>
          </div>
      )
  }

  return (
    <div className="fixed inset-0 bg-black overflow-hidden flex flex-col text-white font-sans select-none">
      
      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 p-6 z-20 flex justify-between items-start bg-gradient-to-b from-black/60 to-transparent">
        <button className="p-2 rounded-full bg-white/10 backdrop-blur-md opacity-50 cursor-not-allowed">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
            <path strokeLinecap="round" strokeLinejoin="round" d="m3.75 13.5 10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75Z" />
            </svg>
        </button>
        
        <div className="flex flex-col items-center gap-2">
            <div className="px-4 py-1.5 bg-black/50 backdrop-blur-md rounded-full border border-white/10">
                <span className="text-xs font-semibold tracking-widest text-white/90">男友相机</span>
            </div>
            {currentPose && (
                <div className="animate-fade-in text-[10px] text-yellow-400 font-bold tracking-wider uppercase">
                    {currentPose.name}
                </div>
            )}
        </div>

        <button 
          onClick={toggleCamera}
          className="p-2 rounded-full bg-white/10 backdrop-blur-md active:bg-white/20 transition-colors"
          aria-label="切换镜头"
        >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-5 h-5 transition-transform duration-300 ${facingMode === 'user' ? 'rotate-180' : ''}`}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
        </button>
      </div>

      {/* Main Viewport */}
      <div className="relative flex-1 bg-gray-900 overflow-hidden">
        
        {/* Camera Feed */}
        <Camera 
            ref={cameraRef} 
            onStreamReady={() => {}} 
            facingMode={facingMode}
        />

        {/* Pose Overlay */}
        <PoseOverlay pose={currentPose} />

        {/* Flash Effect */}
        {flashEffect && (
            <div className="absolute inset-0 bg-white z-40 animate-pulse pointer-events-none"></div>
        )}
        
        {/* Guidance Text */}
        <div className="absolute bottom-40 left-0 right-0 text-center z-10 pointer-events-none">
             <p className="text-white/60 text-sm shadow-black drop-shadow-md">请将人物对准轮廓</p>
        </div>
      </div>

      {/* Controls */}
      <Controls 
        onCapture={handleCapture}
        onAiPose={handleAiPoseClick}
        isProcessing={isProcessing}
        lastImage={lastImage}
        onOpenGallery={handleOpenGallery}
      />
    </div>
  );
};

export default App;