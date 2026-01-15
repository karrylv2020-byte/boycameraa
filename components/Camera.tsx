import React, { useRef, useEffect, forwardRef, useImperativeHandle } from 'react';

interface CameraProps {
  onStreamReady: (stream: MediaStream) => void;
  facingMode: 'user' | 'environment';
}

export interface CameraHandle {
  capture: () => string | null;
}

const Camera = forwardRef<CameraHandle, CameraProps>(({ onStreamReady, facingMode }, ref) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useImperativeHandle(ref, () => ({
    capture: () => {
      if (videoRef.current && canvasRef.current) {
        const video = videoRef.current;
        const canvas = canvasRef.current;
        
        // Set canvas to match video dimensions
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        
        const ctx = canvas.getContext('2d');
        if (ctx) {
          // Note: Standard camera apps usually save the "raw" image (text readable),
          // even if the preview is mirrored. We capture raw here.
          ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
          return canvas.toDataURL('image/jpeg', 0.9);
        }
      }
      return null;
    }
  }));

  useEffect(() => {
    let stream: MediaStream | null = null;

    const startCamera = async () => {
      try {
        const constraints = {
          video: {
            facingMode: facingMode,
            width: { ideal: 1920 },
            height: { ideal: 1080 }
          },
          audio: false
        };

        stream = await navigator.mediaDevices.getUserMedia(constraints);
        
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          onStreamReady(stream);
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        // Fallback for desktop or devices ignoring facingMode
        if (facingMode === 'environment') {
           console.log("Retrying with default constraints");
           // try getting any video
           try {
             stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
             if (videoRef.current) {
                videoRef.current.srcObject = stream;
                onStreamReady(stream);
             }
           } catch(e) {
               alert("无法访问相机，请检查权限。");
           }
        } else {
            alert("无法访问相机，请检查权限。");
        }
      }
    };

    startCamera();

    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [onStreamReady, facingMode]);

  return (
    <div className="absolute inset-0 bg-black">
      <video
        ref={videoRef}
        autoPlay
        playsInline
        muted
        className="w-full h-full object-cover transition-transform duration-500"
        style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'none' }}
      />
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
});

export default Camera;