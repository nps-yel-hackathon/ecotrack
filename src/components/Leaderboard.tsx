import React, { useState } from 'react';
import { 
  Trophy, 
  Share2, 
  Search,
  Flame
} from 'lucide-react';
import { LeaderboardEntry, UserProfile } from '../types';

interface LeaderboardProps {
  currentUser: UserProfile;
  leaderboardUsers: LeaderboardEntry[];
  onOpenShareModal: () => void;
}

export const Leaderboard: React.FC<LeaderboardProps> = ({
  leaderboardUsers,
  onOpenShareModal,
}) => {
  const [filterTimeframe, setFilterTimeframe] = useState<'weekly' | 'monthly' | 'allTime'>('monthly');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = leaderboardUsers.filter(u => 
    u.userName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const topThree = filtered.slice(0, 3);
  const remaining = filtered.slice(3);

  return (
    <div className="space-y-6 pb-8">
      
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <span className="px-3 py-1 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-xs font-bold uppercase tracking-wider border border-[#C7D5CC] dark:border-[#3D4D41] flex items-center gap-1 w-max mb-1">
            <Trophy className="w-3.5 h-3.5 text-[#7A4B2E] dark:text-[#F9D4BB]" />
            Global Community Rankings
          </span>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1A2E1C] dark:text-white">Social Sustainability Leaderboard</h2>
          <p className="text-xs sm:text-sm text-[#7A8C7F] dark:text-[#8FB996] mt-0.5">
            Compete with friends & eco-champions worldwide based on verified plastic and carbon reduction
          </p>
        </div>

        <button
          onClick={onOpenShareModal}
          className="px-5 py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-xs flex items-center gap-2 transition-all active:scale-95 whitespace-nowrap"
        >
          <Share2 className="w-4 h-4" />
          <span>Invite Friends & Share Rank</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex items-center bg-white dark:bg-[#2D3A30] p-1 rounded-2xl border border-[#E0E8E2] dark:border-[#3D4D41] text-xs w-full sm:w-auto">
          <button
            onClick={() => setFilterTimeframe('weekly')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-[10px] transition-all ${
              filterTimeframe === 'weekly' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F] dark:text-[#8FB996]'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setFilterTimeframe('monthly')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-[10px] transition-all ${
              filterTimeframe === 'monthly' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F] dark:text-[#8FB996]'
            }`}
          >
            Monthly Impact
          </button>
          <button
            onClick={() => setFilterTimeframe('allTime')}
            className={`flex-1 sm:flex-none px-4 py-2 rounded-xl font-bold uppercase tracking-wider text-[10px] transition-all ${
              filterTimeframe === 'allTime' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F] dark:text-[#8FB996]'
            }`}
          >
            All-Time Legends
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#7A8C7F]" />
          <input
            type="text"
            placeholder="Search eco friends..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-2xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] text-xs text-[#1A2E1C] dark:text-white focus:outline-none focus:border-[#4A7C59]"
          />
        </div>
      </div>

      {/* Podium Top 3 */}
      {topThree.length >= 3 && (
        <div className="grid grid-cols-3 gap-3 pt-4 items-end">
          
          {/* Rank 2 - Silver */}
          <div className="p-4 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs flex flex-col items-center text-center space-y-2 order-1">
            <div className="relative">
              <img src={topThree[1].avatar} alt={topThree[1].userName} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#C7D5CC]" />
              <span className="absolute -bottom-2 -right-1 bg-[#8FB996] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                2
              </span>
            </div>
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-[#1A2E1C] dark:text-white truncate">{topThree[1].userName}</h4>
              <p className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996]">{topThree[1].ecoLevel}</p>
            </div>
            <div className="px-2.5 py-1 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-[10px] font-bold">
              {(topThree[1].plasticSavedGrams / 1000).toFixed(1)} kg Plastic
            </div>
          </div>

          {/* Rank 1 - Gold */}
          <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border-2 border-[#4A7C59] shadow-md flex flex-col items-center text-center space-y-2 order-2 -translate-y-2">
            <div className="relative">
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-amber-500">
                <Trophy className="w-6 h-6" />
              </div>
              <img src={topThree[0].avatar} alt={topThree[0].userName} className="w-18 h-18 rounded-2xl object-cover ring-4 ring-[#4A7C59]/40" />
              <span className="absolute -bottom-2 -right-1 bg-[#4A7C59] text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center border-2 border-white">
                1
              </span>
            </div>
            <div>
              <h4 className="font-extrabold text-sm sm:text-base text-[#1A2E1C] dark:text-white truncate">{topThree[0].userName}</h4>
              <p className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996]">{topThree[0].ecoLevel}</p>
            </div>
            <div className="px-3 py-1 rounded-full bg-[#F9D4BB] text-[#7A4B2E] text-[10px] font-bold border border-[#F0C4A5]">
              {(topThree[0].plasticSavedGrams / 1000).toFixed(1)} kg Plastic
            </div>
          </div>

          {/* Rank 3 - Bronze */}
          <div className="p-4 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs flex flex-col items-center text-center space-y-2 order-3">
            <div className="relative">
              <img src={topThree[2].avatar} alt={topThree[2].userName} className="w-14 h-14 rounded-2xl object-cover ring-2 ring-[#F0C4A5]" />
              <span className="absolute -bottom-2 -right-1 bg-[#7A4B2E] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-white">
                3
              </span>
            </div>
            <div>
              <h4 className="font-bold text-xs sm:text-sm text-[#1A2E1C] dark:text-white truncate">{topThree[2].userName}</h4>
              <p className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996]">{topThree[2].ecoLevel}</p>
            </div>
            <div className="px-2.5 py-1 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-[10px] font-bold">
              {(topThree[2].plasticSavedGrams / 1000).toFixed(1)} kg Plastic
            </div>
          </div>

        </div>
      )}

      {/* Leaderboard Table List */}
      <div className="rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs overflow-hidden">
        <div className="p-4 border-b border-[#F1F5F2] dark:border-[#3D4D41] grid grid-cols-12 text-[10px] font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996]">
          <span className="col-span-1">Rank</span>
          <span className="col-span-5 sm:col-span-6">Eco Champion</span>
          <span className="col-span-3 text-right">Plastic Avoided</span>
          <span className="col-span-3 sm:col-span-2 text-right">Streak</span>
        </div>

        <div className="divide-y divide-[#F1F5F2] dark:divide-[#3D4D41]">
          {remaining.map((user) => (
            <div
              key={user.userId}
              className={`p-4 grid grid-cols-12 items-center text-xs transition-colors ${
                user.isCurrentUser
                  ? 'bg-[#E5EEE8]/60 dark:bg-[#1A2E1C] font-bold border-l-4 border-l-[#4A7C59]'
                  : 'hover:bg-[#F8FAF9] dark:hover:bg-[#1A2E1C]'
              }`}
            >
              <div className="col-span-1 font-extrabold text-[#7A8C7F] dark:text-[#8FB996]">
                #{user.rank}
              </div>

              <div className="col-span-5 sm:col-span-6 flex items-center gap-3">
                <img src={user.avatar} alt={user.userName} className="w-8 h-8 rounded-xl object-cover shrink-0" />
                <div className="truncate">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-[#1A2E1C] dark:text-white truncate">{user.userName}</span>
                    {user.isCurrentUser && (
                      <span className="px-2 py-0.5 rounded-md bg-[#4A7C59] text-white text-[9px] font-bold">YOU</span>
                    )}
                  </div>
                  <p className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996]">{user.ecoLevel}</p>
                </div>
              </div>

              <div className="col-span-3 text-right font-bold text-[#4A7C59] dark:text-[#8FB996]">
                {(user.plasticSavedGrams / 1000).toFixed(1)} kg
              </div>

              <div className="col-span-3 sm:col-span-2 text-right font-bold text-[#7A4B2E] dark:text-[#F9D4BB] flex items-center justify-end gap-1">
                <Flame className="w-3.5 h-3.5" />
                <span>{user.streakDays}d</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
