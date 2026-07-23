import React from 'react';
import { 
  Leaf, 
  Flame, 
  Bell, 
  Smartphone, 
  Monitor, 
  CloudCheck, 
  CloudOff, 
  RefreshCw, 
  Battery, 
  Sun, 
  Moon, 
  ScanLine
} from 'lucide-react';
import { UserProfile, DeviceType, ThemeMode, NotificationItem } from '../types';

interface HeaderProps {
  user: UserProfile;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  device: DeviceType;
  setDevice: (device: DeviceType) => void;
  onOpenScanner: () => void;
  onOpenAuth: () => void;
  onOpenNotifications: () => void;
  onOpenSettings: () => void;
  notifications: NotificationItem[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  theme,
  setTheme,
  device,
  setDevice,
  onOpenScanner,
  onOpenAuth,
  onOpenNotifications,
  onOpenSettings,
  notifications,
  activeTab,
  setActiveTab,
}) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 bg-white dark:bg-[#2D3A30] border-b border-[#DDE5E0] dark:border-[#3D4D41] text-[#2D3A30] dark:text-[#F1F5F2] px-4 py-3 shadow-xs transition-colors">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Logo & Branding */}
        <div className="flex items-center gap-2.5 sm:gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
          <div className="w-10 h-10 rounded-xl bg-[#4A7C59] flex items-center justify-center shadow-sm">
            <Leaf className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xl tracking-tight text-[#1A2E1C] dark:text-white">
                EcoTrack
              </span>
              <span className="hidden sm:inline-block px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-[#E5EEE8] dark:bg-[#3D4D41] text-[#4A7C59] dark:text-[#8FB996] border border-[#C7D5CC] dark:border-[#4A7C59]">
                Lvl {user.level}
              </span>
            </div>
            <p className="text-[11px] font-medium text-[#7A8C7F] dark:text-[#8FB996] hidden sm:block">
              Geometric Carbon & Plastic Impact Dashboard
            </p>
          </div>
        </div>

        {/* Center Quick Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenScanner}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4A7C59] hover:bg-[#3D6849] text-white font-bold text-xs sm:text-sm shadow-sm transition-all active:scale-95"
          >
            <ScanLine className="w-4 h-4" />
            <span>Scan Receipt</span>
          </button>

          {/* Streak Chip */}
          <div className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] text-[#7A4B2E] dark:text-[#F9D4BB] text-xs font-bold">
            <Flame className="w-4 h-4 text-[#7A4B2E] dark:text-[#F9D4BB]" />
            <span>{user.streakDays}d Streak</span>
          </div>

          {/* Sync Status Badge */}
          <div 
            onClick={onOpenSettings}
            title={`Sync: ${user.offlineSyncStatus.toUpperCase()}`}
            className="hidden lg:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#7A8C7F] dark:text-[#8FB996] text-xs font-medium cursor-pointer hover:bg-[#E5EEE8] dark:hover:bg-[#3D4D41]"
          >
            {user.offlineSyncStatus === 'synced' ? (
              <CloudCheck className="w-3.5 h-3.5 text-[#4A7C59]" />
            ) : user.offlineSyncStatus === 'syncing' ? (
              <RefreshCw className="w-3.5 h-3.5 text-amber-500 animate-spin" />
            ) : (
              <CloudOff className="w-3.5 h-3.5 text-rose-500" />
            )}
            <span className="capitalize text-[11px] font-bold">{user.offlineSyncStatus}</span>
          </div>

          {/* Battery Saver Indicator */}
          {user.batterySaverMode && (
            <div className="hidden sm:flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F9D4BB] border border-[#F0C4A5] text-[#7A4B2E] text-[11px] font-bold">
              <Battery className="w-3.5 h-3.5" />
              <span>Saver</span>
            </div>
          )}
        </div>

        {/* Right Tools & Profile */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          
          {/* Device Frame Switcher */}
          <div className="hidden sm:flex items-center bg-[#F1F5F2] dark:bg-[#1A2E1C] p-1 rounded-xl border border-[#DDE5E0] dark:border-[#3D4D41] text-xs">
            <button
              onClick={() => setDevice('ios')}
              className={`px-2 py-1 rounded-lg flex items-center gap-1 font-bold text-[11px] transition-all ${
                device === 'ios' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">iOS</span>
            </button>
            <button
              onClick={() => setDevice('android')}
              className={`px-2 py-1 rounded-lg flex items-center gap-1 font-bold text-[11px] transition-all ${
                device === 'android' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5 rotate-90" />
              <span className="hidden xl:inline">Android</span>
            </button>
            <button
              onClick={() => setDevice('desktop')}
              className={`px-2 py-1 rounded-lg flex items-center gap-1 font-bold text-[11px] transition-all ${
                device === 'desktop' ? 'bg-[#4A7C59] text-white shadow-xs' : 'text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Full</span>
            </button>
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="p-2 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C] dark:hover:text-white transition-colors"
            title="Toggle Dark/Light Theme"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4 text-[#F9D4BB]" /> : <Moon className="w-4 h-4 text-[#4A7C59]" />}
          </button>

          {/* Notifications Trigger */}
          <button
            onClick={onOpenNotifications}
            className="relative p-2 rounded-xl bg-[#F1F5F2] dark:bg-[#1A2E1C] border border-[#DDE5E0] dark:border-[#3D4D41] text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C] dark:hover:text-white transition-colors"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#4A7C59] text-white text-[10px] font-bold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          {/* User Profile Avatar */}
          <button
            onClick={onOpenAuth}
            className="flex items-center gap-2 p-1 pl-2 pr-2.5 rounded-xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] hover:border-[#4A7C59] transition-all text-xs font-bold text-[#2D3A30] dark:text-[#F1F5F2]"
          >
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-7 h-7 rounded-lg object-cover ring-2 ring-[#4A7C59]/30"
            />
            <span className="hidden lg:inline max-w-[80px] truncate">{user.name.split(' ')[0]}</span>
          </button>
        </div>

      </div>
    </header>
  );
};
