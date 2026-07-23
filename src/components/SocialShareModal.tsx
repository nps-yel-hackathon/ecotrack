import React, { useState } from 'react';
import { 
  X, 
  Share2, 
  Check, 
  Copy, 
  Flame, 
  Leaf, 
  QrCode 
} from 'lucide-react';
import { UserProfile } from '../types';

interface SocialShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
}

export const SocialShareModal: React.FC<SocialShareModalProps> = ({
  isOpen,
  onClose,
  user,
}) => {
  const [copied, setCopied] = useState(false);
  const [themeStyle, setThemeStyle] = useState<'forest' | 'peach' | 'midnight'>('forest');

  if (!isOpen) return null;

  const shareText = `🌿 I've eliminated ${(user.totalPlasticSavedGrams / 1000).toFixed(1)}kg of plastic waste and saved ${user.totalCo2SavedKg}kg CO2 using EcoTrack! Join my zero-waste streak: https://ecotrack.app/join/${user.id}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] rounded-3xl p-6 text-[#2D3A30] dark:text-[#F1F5F2] shadow-2xl space-y-4">
        
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-[#4A7C59]" />
            <h3 className="font-bold text-lg text-[#1A2E1C] dark:text-white">Share Eco Impact Card</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-[#F1F5F2] dark:hover:bg-[#1A2E1C] text-[#7A8C7F]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Theme Picker */}
        <div className="flex items-center justify-center gap-2 text-xs font-bold">
          <button
            onClick={() => setThemeStyle('forest')}
            className={`px-3 py-1 rounded-full transition-all ${themeStyle === 'forest' ? 'bg-[#4A7C59] text-white shadow-xs' : 'bg-[#F1F5F2] dark:bg-[#1A2E1C] text-[#7A8C7F]'}`}
          >
            Forest Green
          </button>
          <button
            onClick={() => setThemeStyle('peach')}
            className={`px-3 py-1 rounded-full transition-all ${themeStyle === 'peach' ? 'bg-[#F9D4BB] text-[#7A4B2E] shadow-xs' : 'bg-[#F1F5F2] dark:bg-[#1A2E1C] text-[#7A8C7F]'}`}
          >
            Warm Peach
          </button>
          <button
            onClick={() => setThemeStyle('midnight')}
            className={`px-3 py-1 rounded-full transition-all ${themeStyle === 'midnight' ? 'bg-[#1A2E1C] text-white shadow-xs' : 'bg-[#F1F5F2] dark:bg-[#1A2E1C] text-[#7A8C7F]'}`}
          >
            Dark Sage
          </button>
        </div>

        {/* Geometric Social Card Preview Frame */}
        <div 
          className={`p-6 rounded-3xl border shadow-md space-y-4 relative overflow-hidden transition-all ${
            themeStyle === 'forest' ? 'bg-[#4A7C59] text-white border-[#3D6849]' :
            themeStyle === 'peach' ? 'bg-[#F9D4BB] text-[#7A4B2E] border-[#F0C4A5]' :
            'bg-[#1A2E1C] text-white border-[#2D3A30]'
          }`}
        >
          {/* Card Brand Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-white text-[#4A7C59] flex items-center justify-center font-bold shadow-xs">
                <Leaf className="w-5 h-5" />
              </div>
              <span className="font-bold text-base tracking-tight">EcoTrack Impact</span>
            </div>
            <span className="flex items-center gap-1 text-xs font-bold bg-white/20 px-2.5 py-1 rounded-full">
              <Flame className="w-3.5 h-3.5" />
              {user.streakDays} Day Streak
            </span>
          </div>

          {/* User Profile Info */}
          <div className="flex items-center gap-3 pt-2">
            <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-2xl object-cover ring-2 ring-white/50" />
            <div>
              <h4 className="font-extrabold text-base">{user.name}</h4>
              <p className="text-xs opacity-90">Level {user.level} • {user.levelName}</p>
            </div>
          </div>

          {/* Impact Stats Grid */}
          <div className="grid grid-cols-2 gap-2 bg-black/10 p-3 rounded-2xl border border-white/10 text-center">
            <div>
              <span className="block text-xl font-extrabold">{user.totalCo2SavedKg} kg</span>
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">CO2 Emissions Saved</span>
            </div>
            <div>
              <span className="block text-xl font-extrabold">{(user.totalPlasticSavedGrams / 1000).toFixed(1)} kg</span>
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-80">Plastic Eliminated</span>
            </div>
          </div>

          {/* Footer QR / Invitation */}
          <div className="flex items-center justify-between pt-1 text-[11px] opacity-90 font-medium">
            <span>Scan grocery receipts & compete on leaderboards</span>
            <QrCode className="w-6 h-6" />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2">
          <button
            onClick={handleCopyLink}
            className="w-full py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-xs flex items-center justify-center gap-2 transition-all active:scale-95"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-white" />
                <span>Impact Link Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>Copy Shareable Impact Link</span>
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
