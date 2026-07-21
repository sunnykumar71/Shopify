import React, { useRef, useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, RefreshCw } from 'lucide-react';

export default function DriftVideoSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  // Sync state with HTML video element
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play().catch((err) => console.log('Video play failed:', err));
      setIsPlaying(true);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid triggering play/pause when clicking volume control
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  // Track progress bar
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const current = videoRef.current.currentTime;
    const duration = videoRef.current.duration;
    if (duration > 0) {
      setProgress((current / duration) * 100);
    }
  };

  const restartVideo = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!videoRef.current) return;
    videoRef.current.currentTime = 0;
    videoRef.current.play().catch((err) => console.log('Video restart play failed:', err));
    setIsPlaying(true);
  };

  return (
    <section 
      className="w-full bg-black text-white py-20 px-4 flex flex-col items-center justify-center relative overflow-hidden" 
      id="drift-video-showcase-section"
    >
      {/* Dynamic ambient red background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* Header Container */}
      <div className="text-center max-w-2xl mx-auto mb-12 flex flex-col items-center gap-2 relative z-10">
        <span className="text-[10px] sm:text-xs font-black tracking-[0.25em] text-red-500 uppercase animate-pulse">
          SEE IT IN ACTION
        </span>
        
        <h2 className="font-sans font-black text-3xl sm:text-4xl lg:text-5xl tracking-tight uppercase leading-tight text-white">
          WATCH IT SEND IT <span className="text-red-600 italic">SIDEWAYS</span>
        </h2>
        
        <p className="text-xs sm:text-sm text-slate-400 max-w-md font-medium">
          Real floors, real drift — no CGI. Shot on a real PRC car.
        </p>
      </div>

      {/* Portrait Video Frame Wrapper */}
      <div className="relative w-full max-w-[340px] aspect-[9/16] rounded-[28px] overflow-hidden bg-slate-950 shadow-[0_0_50px_rgba(220,38,38,0.15)] border-4 border-slate-900 group cursor-pointer transition duration-500 hover:shadow-[0_0_60px_rgba(220,38,38,0.25)] hover:border-slate-800 relative z-10">
        
        {/* Actual HTML Video Element */}
        <video
          ref={videoRef}
          src="https://assets.mixkit.co/videos/preview/mixkit-toy-car-drifting-on-a-wooden-floor-34488-large.mp4"
          className="w-full h-full object-cover transition duration-300 group-hover:scale-[1.02]"
          autoPlay
          loop
          muted={isMuted}
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onClick={togglePlay}
          referrerPolicy="no-referrer"
        />

        {/* Dynamic Shadow Gradients overlays */}
        {/* Top Vignette */}
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />
        {/* Bottom Vignette */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

        {/* Floating Play/Pause Status Indicator (Fades in on hover or when paused) */}
        <div 
          onClick={togglePlay}
          className={`absolute inset-0 flex items-center justify-center transition-all duration-300 bg-black/30 ${
            isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100 bg-black/50'
          }`}
        >
          <div className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg transition-transform duration-300 hover:scale-110 active:scale-95">
            {isPlaying ? (
              <Pause className="w-6 h-6 fill-white text-white" />
            ) : (
              <Play className="w-6 h-6 fill-white text-white ml-1" />
            )}
          </div>
        </div>

        {/* Video Progress Bar */}
        <div className="absolute bottom-16 left-5 right-5 h-1 bg-white/20 rounded-full overflow-hidden pointer-events-none">
          <div 
            className="h-full bg-red-600 rounded-full transition-all duration-100" 
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Interactive Floating Control Utilities (Mute & Restart buttons at bottom) */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between select-none">
          
          {/* Quick Info Indicator */}
          <span className="text-[9px] font-black tracking-widest text-white/50 bg-black/60 backdrop-blur-sm px-2.5 py-1.5 rounded-full uppercase border border-white/5 font-sans">
            🔥 1:76 MINI DRIFTER
          </span>

          <div className="flex items-center gap-2">
            {/* Restart button */}
            <button 
              onClick={restartVideo}
              className="w-10 h-10 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center border border-white/10 shadow-lg transition-all duration-200 active:scale-95 hover:border-red-500/50 cursor-pointer"
              title="Restart Video"
            >
              <RefreshCw className="w-4 h-4 text-slate-300 hover:text-white" />
            </button>

            {/* Volume mute controller */}
            <button 
              onClick={toggleMute}
              className="w-10 h-10 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg transition-all duration-200 active:scale-95 cursor-pointer hover:scale-105"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-white" />
              ) : (
                <Volume2 className="w-4 h-4 text-white animate-bounce-slow" />
              )}
            </button>
          </div>

        </div>

        {/* Custom status label on the top left */}
        <div className="absolute top-4 left-4 z-20 flex items-center gap-1.5 bg-black/60 backdrop-blur-sm px-3 py-1.5 rounded-full border border-red-500/20">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
          <span className="text-[8px] font-black tracking-widest text-red-400 uppercase font-sans">
            LIVE DEMO
          </span>
        </div>

      </div>

    </section>
  );
}
