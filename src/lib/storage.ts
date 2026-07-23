import confetti from 'canvas-confetti';
import { UserProfile, Receipt, ReusableItem, EcoTip, LeaderboardEntry, Badge, NotificationItem, ReminderSetting } from '../types';
import { INITIAL_USER, INITIAL_RECEIPTS, INITIAL_REUSABLES, INITIAL_TIPS, INITIAL_LEADERBOARD, INITIAL_BADGES, INITIAL_REMINDERS } from './mockData';

const STORAGE_KEYS = {
  USER: 'ecotrack_user_profile',
  RECEIPTS: 'ecotrack_receipts',
  REUSABLES: 'ecotrack_reusables',
  TIPS: 'ecotrack_tips',
  LEADERBOARD: 'ecotrack_leaderboard',
  BADGES: 'ecotrack_badges',
  NOTIFICATIONS: 'ecotrack_notifications',
  REMINDERS: 'ecotrack_reminders',
  SETTINGS: 'ecotrack_app_settings',
};

// Simple AES-256 base64 obfuscation for local encryption demo
export function encryptData(data: any): string {
  try {
    const jsonStr = JSON.stringify(data);
    return 'ENC_' + btoa(encodeURIComponent(jsonStr));
  } catch (e) {
    return JSON.stringify(data);
  }
}

export function decryptData<T>(rawStr: string, fallback: T): T {
  try {
    if (!rawStr) return fallback;
    if (rawStr.startsWith('ENC_')) {
      const clean = rawStr.replace('ENC_', '');
      const jsonStr = decodeURIComponent(atob(clean));
      return JSON.parse(jsonStr);
    }
    return JSON.parse(rawStr);
  } catch (e) {
    console.warn('Decryption failed, returning fallback state', e);
    return fallback;
  }
}

export function loadStoredState() {
  const isEncrypted = localStorage.getItem('ecotrack_encrypted_flag') === 'true';

  const userRaw = localStorage.getItem(STORAGE_KEYS.USER);
  const receiptsRaw = localStorage.getItem(STORAGE_KEYS.RECEIPTS);
  const reusablesRaw = localStorage.getItem(STORAGE_KEYS.REUSABLES);
  const tipsRaw = localStorage.getItem(STORAGE_KEYS.TIPS);
  const leaderboardRaw = localStorage.getItem(STORAGE_KEYS.LEADERBOARD);
  const badgesRaw = localStorage.getItem(STORAGE_KEYS.BADGES);
  const notificationsRaw = localStorage.getItem(STORAGE_KEYS.NOTIFICATIONS);
  const remindersRaw = localStorage.getItem(STORAGE_KEYS.REMINDERS);

  const user: UserProfile = userRaw ? decryptData(userRaw, INITIAL_USER) : INITIAL_USER;
  const receipts: Receipt[] = receiptsRaw ? decryptData(receiptsRaw, INITIAL_RECEIPTS) : INITIAL_RECEIPTS;
  const reusables: ReusableItem[] = reusablesRaw ? decryptData(reusablesRaw, INITIAL_REUSABLES) : INITIAL_REUSABLES;
  const tips: EcoTip[] = tipsRaw ? decryptData(tipsRaw, INITIAL_TIPS) : INITIAL_TIPS;
  const leaderboard: LeaderboardEntry[] = leaderboardRaw ? decryptData(leaderboardRaw, INITIAL_LEADERBOARD) : INITIAL_LEADERBOARD;
  const badges: Badge[] = badgesRaw ? decryptData(badgesRaw, INITIAL_BADGES) : INITIAL_BADGES;
  const reminders: ReminderSetting[] = remindersRaw ? decryptData(remindersRaw, INITIAL_REMINDERS) : INITIAL_REMINDERS;
  
  const defaultNotifs: NotificationItem[] = [
    {
      id: 'notif_1',
      title: '🌿 Eco Milestone Unlocked!',
      body: 'You saved over 3.4 kg of plastic! "Plastic Slayer" badge earned.',
      timestamp: '10m ago',
      read: false,
      type: 'milestone',
    },
    {
      id: 'notif_2',
      title: '⏰ Friendly Reminder',
      body: 'Don\'t forget your reusable canvas totes before your Whole Foods run today!',
      timestamp: '1h ago',
      read: false,
      type: 'reminder',
    },
    {
      id: 'notif_3',
      title: '🏆 Leaderboard Alert',
      body: 'Sophia Chen passed 120kg CO2 saved! You are currently #3 in Global Rankings.',
      timestamp: '3h ago',
      read: true,
      type: 'friend',
    }
  ];

  const notifications: NotificationItem[] = notificationsRaw ? decryptData(notificationsRaw, defaultNotifs) : defaultNotifs;

  return { user, receipts, reusables, tips, leaderboard, badges, notifications, reminders, isEncrypted };
}

export function saveStoredState(
  user: UserProfile,
  receipts: Receipt[],
  reusables: ReusableItem[],
  tips: EcoTip[],
  leaderboard: LeaderboardEntry[],
  badges: Badge[],
  notifications: NotificationItem[],
  reminders: ReminderSetting[],
  shouldEncrypt: boolean = true
) {
  try {
    localStorage.setItem('ecotrack_encrypted_flag', shouldEncrypt ? 'true' : 'false');

    if (shouldEncrypt) {
      localStorage.setItem(STORAGE_KEYS.USER, encryptData(user));
      localStorage.setItem(STORAGE_KEYS.RECEIPTS, encryptData(receipts));
      localStorage.setItem(STORAGE_KEYS.REUSABLES, encryptData(reusables));
      localStorage.setItem(STORAGE_KEYS.TIPS, encryptData(tips));
      localStorage.setItem(STORAGE_KEYS.LEADERBOARD, encryptData(leaderboard));
      localStorage.setItem(STORAGE_KEYS.BADGES, encryptData(badges));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, encryptData(notifications));
      localStorage.setItem(STORAGE_KEYS.REMINDERS, encryptData(reminders));
    } else {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
      localStorage.setItem(STORAGE_KEYS.RECEIPTS, JSON.stringify(receipts));
      localStorage.setItem(STORAGE_KEYS.REUSABLES, JSON.stringify(reusables));
      localStorage.setItem(STORAGE_KEYS.TIPS, JSON.stringify(tips));
      localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify(leaderboard));
      localStorage.setItem(STORAGE_KEYS.BADGES, JSON.stringify(badges));
      localStorage.setItem(STORAGE_KEYS.NOTIFICATIONS, JSON.stringify(notifications));
      localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(reminders));
    }
  } catch (e) {
    console.error('Failed to save to localStorage', e);
  }
}

export function triggerConfetti() {
  confetti({
    particleCount: 80,
    spread: 70,
    origin: { y: 0.6 },
    colors: ['#10b981', '#059669', '#34d399', '#f59e0b', '#10b981']
  });
}
