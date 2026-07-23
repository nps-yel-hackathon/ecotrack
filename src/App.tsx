import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Recycle, 
  Lightbulb, 
  Trophy, 
  Award
} from 'lucide-react';
import { UserProfile, Receipt, ReusableItem, EcoTip, LeaderboardEntry, Badge, NotificationItem, ReminderSetting, DeviceType, ThemeMode } from './types';
import { loadStoredState, saveStoredState, triggerConfetti } from './lib/storage';
import { Header } from './components/Header';
import { MobileFrameWrapper } from './components/MobileFrameWrapper';
import { Dashboard } from './components/Dashboard';
import { ReusablesTracker } from './components/ReusablesTracker';
import { TipsFeed } from './components/TipsFeed';
import { Leaderboard } from './components/Leaderboard';
import { MilestonesGamification } from './components/MilestonesGamification';
import { ReceiptScannerModal } from './components/ReceiptScannerModal';
import { AuthModal } from './components/AuthModal';
import { SocialShareModal } from './components/SocialShareModal';
import { NotificationCenter } from './components/NotificationCenter';
import { SettingsModal } from './components/SettingsModal';

export default function App() {
  // Load stored state
  const initial = loadStoredState();

  const [user, setUser] = useState<UserProfile>(initial.user);
  const [receipts, setReceipts] = useState<Receipt[]>(initial.receipts);
  const [reusables, setReusables] = useState<ReusableItem[]>(initial.reusables);
  const [tips, setTips] = useState<EcoTip[]>(initial.tips);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(initial.leaderboard);
  const [badges, setBadges] = useState<Badge[]>(initial.badges);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initial.notifications);
  const [reminders, setReminders] = useState<ReminderSetting[]>(initial.reminders);

  const [activeTab, setActiveTab] = useState<'dashboard' | 'reusables' | 'tips' | 'leaderboard' | 'gamification'>('dashboard');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [device, setDevice] = useState<DeviceType>('ios');

  // Modals state
  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isShareOpen, setIsShareOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Auto persist when state changes
  useEffect(() => {
    saveStoredState(
      user,
      receipts,
      reusables,
      tips,
      leaderboard,
      badges,
      notifications,
      reminders,
      user.isEncrypted
    );
  }, [user, receipts, reusables, tips, leaderboard, badges, notifications, reminders]);

  // Handle dark mode class on document element
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Add new scanned receipt
  const handleAddReceipt = (newReceipt: Receipt) => {
    const updatedReceipts = [newReceipt, ...receipts];
    setReceipts(updatedReceipts);

    // Update user impact stats
    const plasticAvoided = newReceipt.totalPlasticGrams;
    const co2Saved = newReceipt.totalCo2ImpactKg;
    const newXp = user.xp + 150;

    let level = user.level;
    let levelName = user.levelName;
    if (newXp >= 2500) {
      level = 4;
      levelName = 'Zero-Waste Hero';
    } else if (newXp >= 1200) {
      level = 3;
      levelName = 'Eco Warrior';
    }

    const updatedUser: UserProfile = {
      ...user,
      totalPlasticSavedGrams: user.totalPlasticSavedGrams + plasticAvoided,
      totalCo2SavedKg: parseFloat((user.totalCo2SavedKg + co2Saved).toFixed(1)),
      totalLandfillSavedLiters: parseFloat((user.totalLandfillSavedLiters + newReceipt.totalLandfillLiters).toFixed(1)),
      xp: newXp,
      level,
      levelName,
    };

    setUser(updatedUser);

    // Add milestone notification
    const newNotif: NotificationItem = {
      id: 'notif_' + Date.now(),
      title: '🧾 Receipt Audited with AI!',
      body: `Scanned ${newReceipt.storeName}: ${plasticAvoided}g plastic identified (+150 XP).`,
      timestamp: 'Just now',
      read: false,
      type: 'milestone',
    };
    setNotifications([newNotif, ...notifications]);

    triggerConfetti();
  };

  // Log reusable swap from receipt item
  const handleLogSwapFromReceipt = (item: any) => {
    const plasticGrams = item.estimatedPlasticGrams || 20;
    const co2Saved = item.estimatedCo2Kg || 0.5;

    const updatedUser = {
      ...user,
      totalPlasticSavedGrams: user.totalPlasticSavedGrams + plasticGrams,
      totalCo2SavedKg: parseFloat((user.totalCo2SavedKg + co2Saved).toFixed(1)),
      savedMoneyUSD: user.savedMoneyUSD + (item.reusableAlternative?.annualSavingsUSD ? item.reusableAlternative.annualSavingsUSD / 50 : 1.5),
      xp: user.xp + 50,
    };
    setUser(updatedUser);
  };

  // Log reusable item reuse
  const handleLogReuse = (itemId: string) => {
    const updatedReusables = reusables.map(r => {
      if (r.id === itemId) {
        return { ...r, timesUsed: r.timesUsed + 1 };
      }
      return r;
    });
    setReusables(updatedReusables);

    const target = reusables.find(r => r.id === itemId);
    if (target) {
      setUser(prev => ({
        ...prev,
        totalPlasticSavedGrams: prev.totalPlasticSavedGrams + target.plasticSavedPerUseGrams,
        totalCo2SavedKg: parseFloat((prev.totalCo2SavedKg + target.co2SavedPerUseKg).toFixed(1)),
        savedMoneyUSD: prev.savedMoneyUSD + 0.50,
        xp: prev.xp + 25,
      }));
    }
  };

  // Add custom reusable
  const handleAddReusable = (item: ReusableItem) => {
    setReusables([item, ...reusables]);
    setUser(prev => ({ ...prev, xp: prev.xp + 40 }));
  };

  // Vote on tip
  const handleVoteTip = (tipId: string) => {
    const updatedTips = tips.map(t => {
      if (t.id === tipId) {
        const hasVoted = !t.hasVoted;
        return {
          ...t,
          hasVoted,
          votesCount: hasVoted ? t.votesCount + 1 : t.votesCount - 1,
        };
      }
      return t;
    });
    setTips(updatedTips);
    setUser(prev => ({ ...prev, xp: prev.xp + 10 }));
  };

  // Add tip
  const handleAddTip = (tip: EcoTip) => {
    setTips([tip, ...tips]);
    setUser(prev => ({ ...prev, xp: prev.xp + 50 }));
  };

  // Update user profile
  const handleUpdateUser = (updated: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updated }));
  };

  // Toggle reminder
  const handleToggleReminder = (id: string) => {
    setReminders(reminders.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
  };

  // Mark all notifications read
  const handleMarkAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const handleSignOut = () => {
    setUser({
      ...user,
      name: 'Guest Eco User',
      email: 'guest@ecotrack.app',
      isVerified: false,
    });
    setIsSettingsOpen(false);
  };

  return (
    <div className={`min-h-screen text-[#2D3A30] dark:text-[#F1F5F2] ${theme === 'dark' ? 'dark bg-[#1A2E1C]' : 'bg-[#F1F5F2]'} transition-colors font-sans selection:bg-[#4A7C59] selection:text-white`}>
      
      {/* Main Header Nav */}
      <Header
        user={user}
        theme={theme}
        setTheme={setTheme}
        device={device}
        setDevice={setDevice}
        onOpenScanner={() => setIsScannerOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onOpenSettings={() => setIsSettingsOpen(true)}
        notifications={notifications}
        activeTab={activeTab}
        setActiveTab={setActiveTab as any}
      />

      {/* Screen Wrapper */}
      <MobileFrameWrapper device={device} setDevice={setDevice}>
        
        {/* Main Content Area */}
        <main className="relative z-10 flex-1 p-3 sm:p-5 max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <Dashboard
              user={user}
              receipts={receipts}
              reusables={reusables}
              onOpenScanner={() => setIsScannerOpen(true)}
              onOpenShareModal={() => setIsShareOpen(true)}
              onOpenReusables={() => setActiveTab('reusables')}
            />
          )}

          {activeTab === 'reusables' && (
            <ReusablesTracker
              reusables={reusables}
              onLogReuse={handleLogReuse}
              onAddReusable={handleAddReusable}
            />
          )}

          {activeTab === 'tips' && (
            <TipsFeed
              tips={tips}
              onVoteTip={handleVoteTip}
              onAddTip={handleAddTip}
              recentItems={receipts[0]?.items?.map(i => i.name)}
            />
          )}

          {activeTab === 'leaderboard' && (
            <Leaderboard
              currentUser={user}
              leaderboardUsers={leaderboard}
              onOpenShareModal={() => setIsShareOpen(true)}
            />
          )}

          {activeTab === 'gamification' && (
            <MilestonesGamification
              user={user}
              badges={badges}
              onOpenShareModal={() => setIsShareOpen(true)}
            />
          )}
        </main>

        {/* Bottom Mobile Floating Navigation Dock */}
        <nav className="sticky bottom-0 z-30 bg-white dark:bg-[#2D3A30] border-t border-[#DDE5E0] dark:border-[#3D4D41] px-2 py-2 shadow-xs">
          <div className="max-w-md mx-auto grid grid-cols-5 gap-1 text-center text-[10px] font-bold">
            
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'dashboard' ? 'bg-[#4A7C59] text-white shadow-xs font-bold' : 'text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
              }`}
            >
              <LayoutDashboard className="w-5 h-5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('reusables')}
              className={`py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'reusables' ? 'bg-[#4A7C59] text-white shadow-xs font-bold' : 'text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
              }`}
            >
              <Recycle className="w-5 h-5" />
              <span>Reusables</span>
            </button>

            <button
              onClick={() => setActiveTab('tips')}
              className={`py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'tips' ? 'bg-[#4A7C59] text-white shadow-xs font-bold' : 'text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
              }`}
            >
              <Lightbulb className="w-5 h-5" />
              <span>Eco Tips</span>
            </button>

            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'leaderboard' ? 'bg-[#4A7C59] text-white shadow-xs font-bold' : 'text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
              }`}
            >
              <Trophy className="w-5 h-5" />
              <span>Ranks</span>
            </button>

            <button
              onClick={() => setActiveTab('gamification')}
              className={`py-2 px-1 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all ${
                activeTab === 'gamification' ? 'bg-[#4A7C59] text-white shadow-xs font-bold' : 'text-[#7A8C7F] dark:text-[#8FB996] hover:text-[#1A2E1C]'
              }`}
            >
              <Award className="w-5 h-5" />
              <span>Badges</span>
            </button>

          </div>
        </nav>

      </MobileFrameWrapper>

      {/* Interactive Modals */}
      <ReceiptScannerModal
        isOpen={isScannerOpen}
        onClose={() => setIsScannerOpen(false)}
        onAddReceipt={handleAddReceipt}
        onLogSwap={handleLogSwapFromReceipt}
      />

      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        user={user}
        onUpdateUser={handleUpdateUser}
      />

      <SocialShareModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        user={user}
      />

      <NotificationCenter
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        reminders={reminders}
        onMarkAllRead={handleMarkAllRead}
        onToggleReminder={handleToggleReminder}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        user={user}
        theme={theme}
        setTheme={setTheme}
        device={device}
        setDevice={setDevice}
        onUpdateUser={handleUpdateUser}
        onSignOut={handleSignOut}
      />

    </div>
  );
}
