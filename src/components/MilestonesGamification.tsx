import React from 'react';
import { 
  Award, 
  Lock, 
  CheckCircle2, 
  Sparkles, 
  Share2, 
  Flame, 
  ShieldCheck, 
  Medal 
} from 'lucide-react';
import { Badge, UserProfile } from '../types';

interface MilestonesProps {
  user: UserProfile;
  badges: Badge[];
  onOpenShareModal: () => void;
}

export const MilestonesGamification: React.FC<MilestonesProps> = ({
  user,
  badges,
  onOpenShareModal,
}) => {
  const unlockedCount = badges.filter(b => b.unlocked).length;

  return (
    <div className="space-y-6 pb-8">
      
      {/* Header Card */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-xs font-bold uppercase tracking-wider border border-[#C7D5CC] dark:border-[#3D4D41] flex items-center gap-1 w-max mb-1">
            <Award className="w-3.5 h-3.5 text-[#7A4B2E] dark:text-[#F9D4BB]" />
            Sustainability Milestones
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A2E1C] dark:text-white">Eco Badges & Achievement System</h2>
          <p className="text-xs sm:text-sm text-[#7A8C7F] dark:text-[#8FB996] mt-0.5">
            Earn verifiable badges and unlock sustainability rewards by scanning grocery receipts and logging reusables
          </p>
        </div>

        <button
          onClick={onOpenShareModal}
          className="px-5 py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all active:scale-95 whitespace-nowrap"
        >
          <Share2 className="w-4 h-4" />
          <span>Share Achievement Card</span>
        </button>
      </div>

      {/* Gamification Summary Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs">
          <span className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] uppercase font-bold tracking-wider">Level Status</span>
          <span className="block text-xl font-extrabold text-[#1A2E1C] dark:text-white mt-1">
            Lvl {user.level}: {user.levelName}
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs">
          <span className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] uppercase font-bold tracking-wider">Unlocked Badges</span>
          <span className="block text-xl font-extrabold text-[#4A7C59] dark:text-[#8FB996] mt-1">
            {unlockedCount} / {badges.length} Unlocked
          </span>
        </div>

        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs">
          <span className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] uppercase font-bold tracking-wider">Active Daily Streak</span>
          <span className="block text-xl font-extrabold text-[#7A4B2E] dark:text-[#F9D4BB] mt-1 flex items-center gap-1">
            <Flame className="w-5 h-5 text-[#7A4B2E] dark:text-[#F9D4BB]" />
            {user.streakDays} Days Strong
          </span>
        </div>
      </div>

      {/* Badges Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {badges.map((badge) => (
          <div
            key={badge.id}
            className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${
              badge.unlocked
                ? 'bg-white dark:bg-[#2D3A30] border-[#4A7C59] shadow-xs'
                : 'bg-[#F8FAF9]/80 dark:bg-[#1A2E1C]/60 border-[#E0E8E2] dark:border-[#3D4D41] opacity-75'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl border ${
                badge.unlocked 
                  ? 'bg-[#E5EEE8] dark:bg-[#1A2E1C] border-[#C7D5CC] dark:border-[#4A7C59]' 
                  : 'bg-[#F1F5F2] dark:bg-[#2D3A30] border-[#DDE5E0] dark:border-[#3D4D41]'
              }`}>
                {badge.icon}
              </div>

              {badge.unlocked ? (
                <span className="px-3 py-1 rounded-full bg-[#4A7C59] text-white text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                  <CheckCircle2 className="w-3 h-3" />
                  Unlocked
                </span>
              ) : (
                <span className="px-3 py-1 rounded-full bg-[#F1F5F2] dark:bg-[#2D3A30] text-[#7A8C7F] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1 border border-[#DDE5E0] dark:border-[#3D4D41]">
                  <Lock className="w-3 h-3" />
                  Locked
                </span>
              )}
            </div>

            <div>
              <h3 className="font-bold text-base text-[#1A2E1C] dark:text-white">{badge.title}</h3>
              <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996] mt-1 leading-relaxed">{badge.description}</p>
            </div>

            {/* Requirement progress */}
            <div className="space-y-1.5 pt-2 border-t border-[#F1F5F2] dark:border-[#3D4D41]">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996]">
                <span>Progress ({badge.requirement})</span>
                <span>{badge.unlocked ? '100%' : 'In Progress'}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#F1F5F2] dark:bg-[#1A2E1C] overflow-hidden">
                <div 
                  className={`h-full rounded-full ${badge.unlocked ? 'bg-[#4A7C59]' : 'bg-[#C7D5CC] dark:bg-[#3D4D41]'}`}
                  style={{ width: badge.unlocked ? '100%' : '40%' }}
                />
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
};
