export type ThemeMode = 'light' | 'dark' | 'system';
export type DeviceType = 'ios' | 'android' | 'desktop';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  isVerified: boolean;
  ecoScore: number; // 0-100
  level: number;
  levelName: string;
  xp: number;
  nextLevelXp: number;
  streakDays: number;
  totalCo2SavedKg: number;
  totalPlasticSavedGrams: number;
  totalLandfillSavedLiters: number;
  savedMoneyUSD: number;
  authProvider: 'email' | 'google' | 'apple' | 'ecoid';
  isEncrypted: boolean;
  batterySaverMode: boolean;
  offlineSyncStatus: 'synced' | 'syncing' | 'offline';
  lastSyncedAt: string;
}

export interface ReusableAlternative {
  name: string;
  type: 'Bag' | 'Container' | 'Bottle' | 'Wrap' | 'Bulk';
  description: string;
  annualSavingsUSD: number;
  co2ReductionKg: number;
}

export interface ReceiptItem {
  id: string;
  name: string;
  category: 'Produce' | 'Dairy/Beverage' | 'Packaged Food' | 'Household' | 'Personal Care';
  wasteType: 'Single-use Plastic' | 'Styrofoam' | 'Plastic Wrap/Film' | 'Paper/Cardboard' | 'Glass' | 'Aluminum' | 'Biodegradable';
  estimatedPlasticGrams: number;
  estimatedCo2Kg: number;
  estimatedLandfillLiters: number;
  wasteSeverity: 'High' | 'Medium' | 'Low' | 'Zero Waste';
  reusableAlternative: ReusableAlternative;
  swapped: boolean;
  recyclabilityNote?: string;
}

export interface Receipt {
  id: string;
  storeName: string;
  date: string;
  totalItems: number;
  sustainabilityScore: number; // 0-100
  totalPlasticGrams: number;
  totalCo2ImpactKg: number;
  totalLandfillLiters: number;
  items: ReceiptItem[];
  imageUrl?: string;
  overallEcoSummary?: string;
}

export interface ReusableItem {
  id: string;
  name: string;
  category: string;
  co2SavedPerUseKg: number;
  plasticSavedPerUseGrams: number;
  costUSD: number;
  timesUsed: number;
  dateAdded: string;
  iconName: string;
}

export interface EcoTip {
  id: string;
  title: string;
  category: 'Kitchen' | 'Shopping' | 'Bathroom' | 'Food Waste' | 'On the Go';
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Advanced';
  impactRating: 'High Impact' | 'Medium Impact';
  estimatedCo2SavedKgYearly: number;
  votesCount: number;
  hasVoted?: boolean;
  author: string;
  date: string;
}

export interface LeaderboardEntry {
  rank: number;
  userId: string;
  userName: string;
  avatar: string;
  ecoLevel: string;
  co2SavedKg: number;
  plasticSavedGrams: number;
  streakDays: number;
  badge: string;
  isCurrentUser?: boolean;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedAt?: string;
  progress: number; // 0 to 100
  reqCount: number;
  currentCount: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  timestamp: string;
  read: boolean;
  type: 'tip' | 'reminder' | 'milestone' | 'friend';
}

export interface ReminderSetting {
  id: string;
  title: string;
  time: string;
  enabled: boolean;
  description: string;
}
