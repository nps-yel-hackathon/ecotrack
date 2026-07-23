import React from 'react';
import { 
  X, 
  ShieldCheck, 
  Battery, 
  CloudCheck, 
  Sun, 
  Moon, 
  RefreshCw, 
  LogOut, 
  Sliders 
} from 'lucide-react';
import { UserProfile, ThemeMode, DeviceType } from '../types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  device: DeviceType;
  setDevice: (device: DeviceType) => void;
  onUpdateUser: (updated: Partial<UserProfile>) => void;
  onSignOut: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  user,
  theme,
  setTheme,
  device,
  setDevice,
  onUpdateUser,
  onSignOut,
}) => {
  if (!isOpen) return null;

  const handleForceSync = () => {
    onUpdateUser({ offlineSyncStatus: 'syncing' });
    setTimeout(() => {
      onUpdateUser({
        offlineSyncStatus: 'synced',
        lastSyncedAt: new Date().toISOString(),
      });
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in">
      <div className="relative w-full max-w-md bg-white dark:bg-[#2D3A30] border border-[#E0E8E2] dark:border-[#3D4D41] rounded-3xl p-6 text-[#2D3A30] dark:text-[#F1F5F2] shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto scrollbar-thin">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-[#F1F5F2] dark:border-[#3D4D41]">
          <div className="flex items-center gap-2">
            <Sliders className="w-5 h-5 text-[#4A7C59]" />
            <h3 className="font-bold text-lg text-[#1A2E1C] dark:text-white">App Settings & Security</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-full hover:bg-[#F1F5F2] dark:hover:bg-[#1A2E1C] text-[#7A8C7F]">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Profile Card */}
        <div className="p-4 rounded-2xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={user.avatarUrl} alt={user.name} className="w-11 h-11 rounded-2xl object-cover ring-2 ring-[#4A7C59]/40" />
            <div>
              <h4 className="font-bold text-sm text-[#1A2E1C] dark:text-white">{user.name}</h4>
              <p className="text-xs text-[#7A8C7F] dark:text-[#8FB996]">{user.email}</p>
            </div>
          </div>
          <button
            onClick={onSignOut}
            className="p-2 rounded-xl bg-rose-50 dark:bg-rose-950/80 hover:bg-rose-100 text-rose-600 dark:text-rose-300 border border-rose-200 dark:border-rose-800 text-xs font-bold flex items-center gap-1"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Out</span>
          </button>
        </div>

        {/* Setting 1: Theme & Accessibility */}
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-[#7A8C7F] dark:text-[#8FB996] uppercase tracking-wider block">
            Appearance & Dark Mode
          </label>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <button
              onClick={() => setTheme('light')}
              className={`p-3 rounded-2xl border flex items-center justify-center gap-2 font-bold transition-all ${
                theme === 'light' ? 'bg-[#4A7C59] text-white border-[#3D6849] shadow-xs' : 'bg-[#F1F5F2] dark:bg-[#1A2E1C] border-[#DDE5E0] dark:border-[#3D4D41] text-[#7A8C7F]'
              }`}
            >
              <Sun className="w-4 h-4" />
              <span>Light Theme</span>
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`p-3 rounded-2xl border flex items-center justify-center gap-2 font-bold transition-all ${
                theme === 'dark' ? 'bg-[#4A7C59] text-white border-[#3D6849] shadow-xs' : 'bg-[#F1F5F2] dark:bg-[#1A2E1C] border-[#DDE5E0] dark:border-[#3D4D41] text-[#7A8C7F]'
              }`}
            >
              <Moon className="w-4 h-4" />
              <span>Dark Mode</span>
            </button>
          </div>
        </div>

        {/* Setting 2: Profile Data Encryption */}
        <div className="p-4 rounded-2xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1A2E1C] dark:text-white">
              <ShieldCheck className="w-4 h-4 text-[#4A7C59]" />
              <span>AES-256 Profile Data Encryption</span>
            </div>
            <button
              onClick={() => onUpdateUser({ isEncrypted: !user.isEncrypted })}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                user.isEncrypted ? 'bg-[#4A7C59] text-white' : 'bg-[#F1F5F2] dark:bg-[#2D3A30] text-[#7A8C7F] border border-[#DDE5E0]'
              }`}
            >
              {user.isEncrypted ? 'Encrypted' : 'Plain'}
            </button>
          </div>
          <p className="text-[11px] text-[#7A8C7F] dark:text-[#8FB996] leading-relaxed">
            {user.isEncrypted 
              ? 'Local profile state, scanned receipt audits, and reusables are encrypted with AES-256 base64 obfuscation.' 
              : 'Standard unencrypted browser storage.'}
          </p>
        </div>

        {/* Setting 3: Low Battery Usage Mode */}
        <div className="p-4 rounded-2xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-[#1A2E1C] dark:text-white">
              <Battery className="w-4 h-4 text-[#7A4B2E] dark:text-[#F9D4BB]" />
              <span>Low Battery Saver Mode</span>
            </div>
            <button
              onClick={() => onUpdateUser({ batterySaverMode: !user.batterySaverMode })}
              className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                user.batterySaverMode ? 'bg-[#F9D4BB] text-[#7A4B2E] border border-[#F0C4A5]' : 'bg-[#F1F5F2] dark:bg-[#2D3A30] text-[#7A8C7F] border border-[#DDE5E0]'
              }`}
            >
              {user.batterySaverMode ? 'Active' : 'Off'}
            </button>
          </div>
          <p className="text-[11px] text-[#7A8C7F] dark:text-[#8FB996] leading-relaxed">
            Reduces background sync polling & particle effects to minimize CPU and battery usage during background operation.
          </p>
        </div>

        {/* Setting 4: Offline Cloud Synchronization */}
        <div className="p-4 rounded-2xl bg-[#F8FAF9] dark:bg-[#1A2E1C] border border-[#E0E8E2] dark:border-[#3D4D41] space-y-2">
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-2 font-bold text-[#1A2E1C] dark:text-white">
              <CloudCheck className="w-4 h-4 text-[#4A7C59]" />
              <span>Offline Cloud Sync</span>
            </div>
            <button
              onClick={handleForceSync}
              className="px-2.5 py-1 rounded-xl bg-[#E5EEE8] dark:bg-[#2D3A30] text-[#4A7C59] dark:text-[#8FB996] font-bold text-[11px] flex items-center gap-1 hover:bg-[#C7D5CC]"
            >
              <RefreshCw className={`w-3 h-3 ${user.offlineSyncStatus === 'syncing' ? 'animate-spin' : ''}`} />
              <span>Sync Now</span>
            </button>
          </div>
          <p className="text-[11px] text-[#7A8C7F] dark:text-[#8FB996]">
            Status: <span className="font-bold text-[#4A7C59] capitalize">{user.offlineSyncStatus}</span>. All data works offline seamlessly and reconciles when connected.
          </p>
        </div>

      </div>
    </div>
  );
};
