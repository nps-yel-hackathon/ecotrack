import React, { useState, useEffect } from 'react';
import { Wifi, Signal, Battery, Smartphone, Monitor } from 'lucide-react';
import { DeviceType } from '../types';

interface MobileFrameWrapperProps {
  device: DeviceType;
  setDevice: (device: DeviceType) => void;
  children: React.ReactNode;
}

export const MobileFrameWrapper: React.FC<MobileFrameWrapperProps> = ({
  device,
  setDevice,
  children,
}) => {
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 10000);
    return () => clearInterval(interval);
  }, []);

  if (device === 'desktop') {
    return <div className="w-full min-h-screen">{children}</div>;
  }

  return (
    <div className="w-full min-h-[calc(100vh-65px)] flex flex-col items-center justify-start py-4 px-2 sm:px-4 bg-[#F1F5F2] dark:bg-[#1A2E1C] transition-all">
      {/* Device Frame Top Label Bar */}
      <div className="mb-2 flex items-center justify-between gap-4 text-xs font-bold text-[#7A8C7F] dark:text-[#8FB996] max-w-sm w-full px-2">
        <span className="flex items-center gap-1 font-bold">
          <Smartphone className="w-3.5 h-3.5" />
          {device === 'ios' ? 'iPhone 15 Pro (iOS)' : 'Google Pixel 8 (Android)'}
        </span>
        <button
          onClick={() => setDevice('desktop')}
          className="flex items-center gap-1 text-[11px] underline hover:text-[#1A2E1C] dark:hover:text-white"
        >
          <Monitor className="w-3 h-3" />
          Fullscreen View
        </button>
      </div>

      {/* Phone Hardware Mockup */}
      <div 
        className={`relative w-full max-w-[390px] sm:max-w-[420px] rounded-[48px] bg-[#2D3A30] dark:bg-[#131F16] p-3 sm:p-4 shadow-xl border-[8px] ${
          device === 'ios' ? 'border-[#3D4D41] ring-4 ring-[#4A7C59]/20' : 'border-[#2D3A30] ring-4 ring-[#8FB996]/20'
        } transition-all duration-300 flex flex-col min-h-[780px] max-h-[850px] overflow-hidden`}
      >
        
        {/* iOS Dynamic Island or Android Camera Hole Punch */}
        {device === 'ios' ? (
          <div className="relative w-full flex items-center justify-between px-6 pt-1 pb-2 z-20 text-white text-xs font-bold select-none">
            <span>{currentTime || '09:41'}</span>
            {/* Dynamic Island */}
            <div className="w-24 h-5 bg-black rounded-full flex items-center justify-between px-2 shadow-inner">
              <div className="w-2 h-2 rounded-full bg-[#4A7C59] animate-pulse" />
              <div className="w-2.5 h-2.5 rounded-full bg-zinc-800" />
            </div>
            <div className="flex items-center gap-1.5 text-xs">
              <Signal className="w-3.5 h-3.5 text-emerald-200" />
              <Wifi className="w-3.5 h-3.5 text-emerald-200" />
              <Battery className="w-4 h-4 text-emerald-300" />
            </div>
          </div>
        ) : (
          <div className="relative w-full flex items-center justify-between px-6 pt-1 pb-2 z-20 text-emerald-100 text-xs font-medium select-none">
            <span>{currentTime || '09:41'}</span>
            {/* Android Hole Punch Camera */}
            <div className="w-3.5 h-3.5 rounded-full bg-black ring-1 ring-zinc-800" />
            <div className="flex items-center gap-1.5">
              <Signal className="w-3.5 h-3.5" />
              <Wifi className="w-3.5 h-3.5" />
              <Battery className="w-4 h-4" />
            </div>
          </div>
        )}

        {/* Screen Content Wrapper */}
        <div className="relative flex-1 w-full bg-[#F1F5F2] dark:bg-[#1A2E1C] text-[#2D3A30] dark:text-[#F1F5F2] rounded-[32px] overflow-y-auto overflow-x-hidden flex flex-col scrollbar-thin border border-[#E0E8E2] dark:border-[#3D4D41]">
          {children}
        </div>

        {/* Bottom Home Pill / Gesture Bar */}
        <div className="w-full flex items-center justify-center pt-2 pb-1 z-20">
          {device === 'ios' ? (
            <div className="w-32 h-1 bg-white/40 rounded-full" />
          ) : (
            <div className="w-24 h-1 bg-[#8FB996]/50 rounded-full" />
          )}
        </div>
      </div>
    </div>
  );
};
