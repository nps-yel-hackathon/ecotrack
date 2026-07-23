import React from 'react';
import { 
  Leaf, 
  Flame, 
  Trash2, 
  DollarSign, 
  TrendingDown, 
  ScanLine, 
  Share2, 
  Sparkles, 
  Recycle, 
  PackageCheck,
  ChevronRight,
  ArrowUpRight,
  Lightbulb
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { UserProfile, Receipt, ReusableItem } from '../types';

interface DashboardProps {
  user: UserProfile;
  receipts: Receipt[];
  reusables: ReusableItem[];
  onOpenScanner: () => void;
  onOpenShareModal: () => void;
  onOpenReusables: () => void;
}

const MONTHLY_TREND_DATA = [
  { month: 'Feb', co2Saved: 8.2, plasticAvoidedGrams: 420 },
  { month: 'Mar', co2Saved: 12.5, plasticAvoidedGrams: 680 },
  { month: 'Apr', co2Saved: 19.1, plasticAvoidedGrams: 1100 },
  { month: 'May', co2Saved: 28.4, plasticAvoidedGrams: 1850 },
  { month: 'Jun', co2Saved: 37.0, plasticAvoidedGrams: 2600 },
  { month: 'Jul', co2Saved: 48.5, plasticAvoidedGrams: 3420 },
];

const PACKAGING_PIE_DATA = [
  { name: 'Single-Use Plastic', value: 45, color: '#4A7C59' },
  { name: 'Plastic Film/Wrap', value: 25, color: '#8FB996' },
  { name: 'Styrofoam', value: 10, color: '#7A4B2E' },
  { name: 'Paper/Cardboard', value: 12, color: '#C7D5CC' },
  { name: 'Aluminum & Glass', value: 8, color: '#F9D4BB' },
];

export const Dashboard: React.FC<DashboardProps> = ({
  user,
  receipts,
  reusables,
  onOpenScanner,
  onOpenShareModal,
  onOpenReusables,
}) => {
  const levelProgressPct = Math.min(100, Math.round((user.xp / user.nextLevelXp) * 100));

  return (
    <div className="space-y-6 pb-8">
      
      {/* Hero Impact & Circular Analytics Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Geometric Impact Banner */}
        <div className="lg:col-span-8 bg-white dark:bg-[#2D3A30] rounded-3xl p-6 shadow-xs border border-[#E0E8E2] dark:border-[#3D4D41] flex flex-col justify-between space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] text-xs font-bold uppercase tracking-wider border border-[#C7D5CC] dark:border-[#3D4D41]">
                  Level {user.level}: {user.levelName}
                </span>
                <span className="flex items-center gap-1 text-[#7A4B2E] dark:text-[#F9D4BB] text-xs font-bold bg-[#F9D4BB]/40 dark:bg-[#1A2E1C] px-3 py-1 rounded-full border border-[#F0C4A5] dark:border-[#3D4D41]">
                  <Flame className="w-3.5 h-3.5 text-[#7A4B2E] dark:text-[#F9D4BB]" />
                  {user.streakDays} Day Streak
                </span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1A2E1C] dark:text-white pt-1">
                Hello, {user.name}!
              </h1>
              <p className="text-xs sm:text-sm text-[#7A8C7F] dark:text-[#8FB996]">
                Your zero-waste choices avoided <strong className="text-[#4A7C59] dark:text-white font-bold">{(user.totalPlasticSavedGrams / 1000).toFixed(2)} kg</strong> of plastic this month.
              </p>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <button
                onClick={onOpenScanner}
                className="flex-1 md:flex-none px-5 py-3 rounded-2xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-sm flex items-center justify-center gap-2 active:scale-95 transition-all"
              >
                <ScanLine className="w-4 h-4" />
                <span>Scan Receipt</span>
              </button>
              <button
                onClick={onOpenShareModal}
                className="px-4 py-3 rounded-2xl bg-[#F1F5F2] dark:bg-[#1A2E1C] hover:bg-[#E5EEE8] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#2D3A30] dark:text-[#F1F5F2] font-bold text-xs sm:text-sm flex items-center gap-2 transition-all"
              >
                <Share2 className="w-4 h-4" />
                <span className="hidden sm:inline">Share Card</span>
              </button>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="space-y-2 pt-2">
            <div className="flex justify-between text-xs font-bold text-[#7A8C7F] dark:text-[#8FB996] uppercase tracking-wider">
              <span>XP Progress to Level {user.level + 1}</span>
              <span>{user.xp} / {user.nextLevelXp} XP ({levelProgressPct}%)</span>
            </div>
            <div className="w-full h-3 rounded-full bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] overflow-hidden p-0.5">
              <div 
                className="h-full rounded-full bg-[#4A7C59] transition-all duration-700"
                style={{ width: `${levelProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        {/* Right Column: Circular Progress Graphic (Matches Design Spec) */}
        <div className="lg:col-span-4 bg-white dark:bg-[#2D3A30] rounded-3xl p-6 shadow-xs border border-[#E0E8E2] dark:border-[#3D4D41] flex flex-col justify-between">
          <h3 className="text-xs font-bold uppercase tracking-widest text-[#7A8C7F] dark:text-[#8FB996] mb-2">
            Carbon Reduction Index
          </h3>
          
          <div className="relative h-44 w-full flex items-center justify-center">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle cx="80" cy="80" r="68" stroke="#F1F5F2" strokeWidth="12" fill="transparent" className="dark:stroke-[#1A2E1C]" />
              <circle 
                cx="80" 
                cy="80" 
                r="68" 
                stroke="#4A7C59" 
                strokeWidth="12" 
                fill="transparent" 
                strokeDasharray="427" 
                strokeDashoffset="105" 
                strokeLinecap="round" 
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-2xl font-black text-[#1A2E1C] dark:text-white">-14.2%</span>
              <span className="text-[10px] uppercase font-bold text-[#7A8C7F] dark:text-[#8FB996]">This Month</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="p-3 bg-[#F8FAF9] dark:bg-[#1A2E1C] rounded-2xl border border-[#E0E8E2] dark:border-[#3D4D41]">
              <p className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] uppercase font-bold">Plastic Saved</p>
              <p className="text-base font-bold text-[#1A2E1C] dark:text-white">{(user.totalPlasticSavedGrams / 1000).toFixed(1)} kg</p>
            </div>
            <div className="p-3 bg-[#F8FAF9] dark:bg-[#1A2E1C] rounded-2xl border border-[#E0E8E2] dark:border-[#3D4D41]">
              <p className="text-[10px] text-[#7A8C7F] dark:text-[#8FB996] uppercase font-bold">CO2 Offset</p>
              <p className="text-base font-bold text-[#4A7C59] dark:text-[#8FB996]">{user.totalCo2SavedKg} kg</p>
            </div>
          </div>
        </div>

      </div>

      {/* Primary Metric Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: CO2 Avoided */}
        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] flex items-center justify-center">
              <Leaf className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A7C59] bg-[#E5EEE8] dark:bg-[#1A2E1C] px-2.5 py-1 rounded-full border border-[#C7D5CC] dark:border-[#4A7C59]">
              +14% Mo
            </span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#1A2E1C] dark:text-white">{user.totalCo2SavedKg}</span>
            <span className="text-xs font-bold text-[#7A8C7F] ml-1">kg</span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996]">CO2 Emissions Avoided</p>
        </div>

        {/* Metric 2: Single-use Plastic Eliminated */}
        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] flex items-center justify-center">
              <Recycle className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996] bg-[#F1F5F2] dark:bg-[#1A2E1C] px-2.5 py-1 rounded-full border border-[#DDE5E0] dark:border-[#3D4D41]">
              3.4 kg Plastic
            </span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#1A2E1C] dark:text-white">{(user.totalPlasticSavedGrams / 1000).toFixed(2)}</span>
            <span className="text-xs font-bold text-[#7A8C7F] ml-1">kg</span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996]">Single-Use Plastic Eliminated</p>
        </div>

        {/* Metric 3: Landfill Preserved */}
        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#F9D4BB]/60 dark:bg-[#1A2E1C] text-[#7A4B2E] dark:text-[#F9D4BB] flex items-center justify-center">
              <Trash2 className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A4B2E] dark:text-[#F9D4BB] bg-[#F9D4BB]/40 dark:bg-[#1A2E1C] px-2.5 py-1 rounded-full border border-[#F0C4A5] dark:border-[#3D4D41]">
              Volume
            </span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#1A2E1C] dark:text-white">{user.totalLandfillSavedLiters}</span>
            <span className="text-xs font-bold text-[#7A8C7F] ml-1">Liters</span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996]">Landfill Volume Saved</p>
        </div>

        {/* Metric 4: Dollars Saved */}
        <div className="p-5 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs space-y-2">
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-xl bg-[#E5EEE8] dark:bg-[#1A2E1C] text-[#4A7C59] dark:text-[#8FB996] flex items-center justify-center">
              <DollarSign className="w-5 h-5" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[#4A7C59] bg-[#E5EEE8] dark:bg-[#1A2E1C] px-2.5 py-1 rounded-full border border-[#C7D5CC] dark:border-[#4A7C59]">
              ROI
            </span>
          </div>
          <div>
            <span className="text-2xl sm:text-3xl font-extrabold text-[#1A2E1C] dark:text-white">${user.savedMoneyUSD.toFixed(2)}</span>
          </div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#7A8C7F] dark:text-[#8FB996]">Saved from Reusables</p>
        </div>

      </div>

      {/* Featured Pro-Tip Card (Exact Match from Design Spec) */}
      <div className="bg-[#F9D4BB] rounded-3xl p-6 flex items-center border border-[#F0C4A5] shadow-xs justify-between">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-2xl text-[#7A4B2E] shadow-xs shrink-0">
            <Lightbulb className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-[#7A4B2E] font-bold text-sm mb-1 uppercase tracking-wide">Geometric Pro-Tip: Bulk Produce Buying</h4>
            <p className="text-[#9A6242] text-xs sm:text-sm leading-relaxed">
              Grains, nuts, and pulses are up to 30% cheaper and 100% plastic-free when bought in organic cotton produce bags.
            </p>
          </div>
        </div>
        <button 
          onClick={onOpenReusables}
          className="hidden sm:flex bg-white hover:bg-[#FAFBFB] text-[#7A4B2E] font-bold text-xs px-4 py-2.5 rounded-2xl border border-[#F0C4A5] shadow-xs whitespace-nowrap"
        >
          View Swaps
        </button>
      </div>

      {/* Carbon Analytics & Footprint Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Monthly CO2 & Plastic Reduction Area Chart */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest text-[#7A8C7F] dark:text-[#8FB996]">
                Carbon Footprint Trend
              </h3>
              <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996]">Monthly cumulative CO2 savings (kg)</p>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#4A7C59] bg-[#E5EEE8] dark:bg-[#1A2E1C] px-3 py-1 rounded-full border border-[#C7D5CC] dark:border-[#4A7C59]">
              2026 Analytics
            </span>
          </div>

          <div className="h-60 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MONTHLY_TREND_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCo2" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4A7C59" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4A7C59" stopOpacity={0.05}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#7A8C7F" fontSize={11} tickLine={false} />
                <YAxis stroke="#7A8C7F" fontSize={11} tickLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#2D3A30', borderRadius: '16px', borderColor: '#4A7C59', color: '#fff', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="co2Saved" name="CO2 Saved (kg)" stroke="#4A7C59" strokeWidth={3} fillOpacity={1} fill="url(#colorCo2)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Packaging Waste Category Pie Chart */}
        <div className="p-6 rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#7A8C7F] dark:text-[#8FB996]">
              Grocery Packaging Audit
            </h3>
            <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996]">Material breakdown from scanned receipts</p>
          </div>

          <div className="h-44 w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={PACKAGING_PIE_DATA}
                  cx="50%"
                  cy="50%"
                  innerRadius={45}
                  outerRadius={70}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {PACKAGING_PIE_DATA.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ backgroundColor: '#2D3A30', borderRadius: '12px', borderColor: '#4A7C59', color: '#fff', fontSize: '12px' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Pie Legend */}
          <div className="grid grid-cols-2 gap-1.5 text-[11px] pt-2 border-t border-[#F1F5F2] dark:border-[#3D4D41]">
            {PACKAGING_PIE_DATA.map((item, idx) => (
              <div key={idx} className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-[#2D3A30] dark:text-[#F1F5F2] font-semibold truncate">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Recent Scanned Receipts List */}
      <div className="rounded-3xl bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] shadow-xs overflow-hidden">
        <div className="p-6 border-b border-[#F1F5F2] dark:border-[#3D4D41] flex justify-between items-center bg-[#FAFBFB] dark:bg-[#1A2E1C]">
          <div>
            <h3 className="text-sm font-bold uppercase tracking-widest text-[#7A8C7F] dark:text-[#8FB996]">Recent Scanned Receipts</h3>
            <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996] mt-0.5">AI scanned grocery audits and item reusable swaps</p>
          </div>
          <button
            onClick={onOpenScanner}
            className="text-xs font-bold text-[#4A7C59] dark:text-[#8FB996] hover:underline flex items-center gap-1 uppercase tracking-wider"
          >
            <span>Scan New</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 space-y-2">
          {receipts.map((rec) => (
            <div
              key={rec.id}
              className="p-4 rounded-2xl bg-white dark:bg-[#1A2E1C] hover:bg-[#F8FAF9] dark:hover:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#F1F5F2] dark:bg-[#2D3A30] overflow-hidden shrink-0 border border-[#DDE5E0] dark:border-[#3D4D41] flex items-center justify-center">
                  <img
                    src={rec.imageUrl || 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&auto=format&fit=crop&q=80'}
                    alt={rec.storeName}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#1A2E1C] dark:text-white">{rec.storeName}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E5EEE8] dark:bg-[#2D3A30] text-[#4A7C59] dark:text-[#8FB996] text-[10px] font-bold border border-[#C7D5CC] dark:border-[#4A7C59]">
                      Score: {rec.sustainabilityScore}/100
                    </span>
                  </div>
                  <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996] mt-0.5">
                    {rec.date} • {rec.totalItems} items audited • {rec.totalPlasticGrams}g plastic
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <div className="text-right">
                  <span className="text-[#4A7C59] dark:text-[#8FB996] font-bold block text-xs">-{rec.totalCo2ImpactKg} kg CO2</span>
                  <span className="text-[#7A4B2E] dark:text-[#F9D4BB] text-[11px] font-bold block">{rec.items.filter(i => i.swapped).length} Swaps Logged</span>
                </div>
                <button
                  onClick={onOpenScanner}
                  className="p-2.5 rounded-xl bg-[#F1F5F2] dark:bg-[#2D3A30] hover:bg-[#E5EEE8] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#4A7C59] dark:text-[#8FB996] transition-colors"
                  title="View AI receipt breakdown"
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
