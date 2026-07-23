import { UserProfile, Receipt, ReusableItem, EcoTip, LeaderboardEntry, Badge, ReminderSetting } from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_001',
  name: 'Maya Lin',
  email: 'maya.eco@earth.org',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  isVerified: true,
  ecoScore: 82,
  level: 4,
  levelName: 'Eco Warrior',
  xp: 1850,
  nextLevelXp: 2500,
  streakDays: 12,
  totalCo2SavedKg: 48.5,
  totalPlasticSavedGrams: 3420,
  totalLandfillSavedLiters: 115,
  savedMoneyUSD: 142.80,
  authProvider: 'email',
  isEncrypted: true,
  batterySaverMode: false,
  offlineSyncStatus: 'synced',
  lastSyncedAt: new Date().toISOString(),
};

export const INITIAL_RECEIPTS: Receipt[] = [
  {
    id: 'rec_01',
    storeName: 'Whole Foods Market',
    date: '2026-07-22',
    totalItems: 5,
    sustainabilityScore: 68,
    totalPlasticGrams: 140,
    totalCo2ImpactKg: 3.8,
    totalLandfillLiters: 8.5,
    overallEcoSummary: 'Good purchase overall! Swapping the plastic berry clamshell and pre-wrapped salad can cut plastic waste by 75%.',
    imageUrl: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500&auto=format&fit=crop&q=80',
    items: [
      {
        id: 'item_1',
        name: 'Organic Blueberries 11oz',
        category: 'Produce',
        wasteType: 'Single-use Plastic',
        estimatedPlasticGrams: 45,
        estimatedCo2Kg: 1.1,
        estimatedLandfillLiters: 2.5,
        wasteSeverity: 'High',
        reusableAlternative: {
          name: 'Reusable Silicone Produce Pouch',
          type: 'Container',
          description: 'Buy loose bulk berries at farmer markets using silicone or mesh bags.',
          annualSavingsUSD: 24,
          co2ReductionKg: 12,
        },
        swapped: false,
        recyclabilityNote: '#1 PET rigid plastic box - check local recycling center.'
      },
      {
        id: 'item_2',
        name: 'Pre-washed Spinach Bag',
        category: 'Produce',
        wasteType: 'Plastic Wrap/Film',
        estimatedPlasticGrams: 25,
        estimatedCo2Kg: 0.8,
        estimatedLandfillLiters: 1.5,
        wasteSeverity: 'Medium',
        reusableAlternative: {
          name: 'Cotton Mesh Salad Crisper Bag',
          type: 'Bag',
          description: 'Buy unwrapped fresh spinach in bulk and store with damp cotton cloth.',
          annualSavingsUSD: 32,
          co2ReductionKg: 15,
        },
        swapped: true,
        recyclabilityNote: 'Thin film plastic - store drop-off recycling required.'
      },
      {
        id: 'item_3',
        name: 'Sparkling Mineral Water 6-Pack',
        category: 'Dairy/Beverage',
        wasteType: 'Aluminum',
        estimatedPlasticGrams: 10,
        estimatedCo2Kg: 0.9,
        estimatedLandfillLiters: 1.0,
        wasteSeverity: 'Low',
        reusableAlternative: {
          name: 'Home Carbonator Bottle',
          type: 'Bottle',
          description: 'Use a stainless steel refillable flask with sparkling water maker.',
          annualSavingsUSD: 85,
          co2ReductionKg: 28,
        },
        swapped: false,
        recyclabilityNote: 'Aluminum is 100% infinitely recyclable in curb bins.'
      },
      {
        id: 'item_4',
        name: 'Oat Milk 32oz Carton',
        category: 'Dairy/Beverage',
        wasteType: 'Paper/Cardboard',
        estimatedPlasticGrams: 15,
        estimatedCo2Kg: 0.6,
        estimatedLandfillLiters: 1.2,
        wasteSeverity: 'Low',
        reusableAlternative: {
          name: 'Glass Milk Bottle Refill',
          type: 'Container',
          description: 'Refill glass bottles at local zero-waste dairy dispensaries.',
          annualSavingsUSD: 18,
          co2ReductionKg: 8,
        },
        swapped: true,
        recyclabilityNote: 'TetraPak carton - check local municipality guidelines.'
      },
      {
        id: 'item_5',
        name: 'Paper Towels 2-Roll',
        category: 'Household',
        wasteType: 'Single-use Plastic',
        estimatedPlasticGrams: 45,
        estimatedCo2Kg: 0.4,
        estimatedLandfillLiters: 2.3,
        wasteSeverity: 'High',
        reusableAlternative: {
          name: 'Unpaper Swedish Dishcloth Set',
          type: 'Wrap',
          description: 'Washable cellulose cloths replace up to 15 rolls of paper towels.',
          annualSavingsUSD: 65,
          co2ReductionKg: 22,
        },
        swapped: false,
        recyclabilityNote: 'Outer plastic wrap non-recyclable; paper towels compostable.'
      }
    ]
  },
  {
    id: 'rec_02',
    storeName: 'Trader Joe’s',
    date: '2026-07-18',
    totalItems: 4,
    sustainabilityScore: 75,
    totalPlasticGrams: 95,
    totalCo2ImpactKg: 2.4,
    totalLandfillLiters: 5.2,
    overallEcoSummary: 'Solid shopping trip! Switching to glass containers for salsa and reusable tote bags avoided 90g of plastic film.',
    imageUrl: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?w=500&auto=format&fit=crop&q=80',
    items: [
      {
        id: 'item_6',
        name: 'Organic Avocados 4-Pack Net',
        category: 'Produce',
        wasteType: 'Single-use Plastic',
        estimatedPlasticGrams: 20,
        estimatedCo2Kg: 0.5,
        estimatedLandfillLiters: 1.2,
        wasteSeverity: 'Medium',
        reusableAlternative: {
          name: 'Canvas Market Produce Bag',
          type: 'Bag',
          description: 'Pick individual loose avocados directly into reusable canvas tote.',
          annualSavingsUSD: 15,
          co2ReductionKg: 6,
        },
        swapped: true,
        recyclabilityNote: 'Plastic netting poses wildlife hazard. Snippet disposal.'
      },
      {
        id: 'item_7',
        name: 'Plastic Wrap Cucumber',
        category: 'Produce',
        wasteType: 'Plastic Wrap/Film',
        estimatedPlasticGrams: 15,
        estimatedCo2Kg: 0.3,
        estimatedLandfillLiters: 0.8,
        wasteSeverity: 'High',
        reusableAlternative: {
          name: 'Beeswax Organic Food Wrap',
          type: 'Wrap',
          description: 'Buy unsealed cucumbers and wrap halves with natural beeswax wraps.',
          annualSavingsUSD: 20,
          co2ReductionKg: 9,
        },
        swapped: false,
        recyclabilityNote: 'Soft plastic shrink wrap is non-recyclable in standard bins.'
      }
    ]
  }
];

export const INITIAL_REUSABLES: ReusableItem[] = [
  {
    id: 'reu_1',
    name: 'Organic Cotton Canvas Tote',
    category: 'Shopping Bags',
    co2SavedPerUseKg: 0.12,
    plasticSavedPerUseGrams: 18,
    costUSD: 8.00,
    timesUsed: 42,
    dateAdded: '2026-05-10',
    iconName: 'ShoppingBag'
  },
  {
    id: 'reu_2',
    name: 'Insulated Hydro Flask 32oz',
    category: 'Beverage',
    co2SavedPerUseKg: 0.25,
    plasticSavedPerUseGrams: 32,
    costUSD: 25.00,
    timesUsed: 110,
    dateAdded: '2026-04-01',
    iconName: 'CupSoda'
  },
  {
    id: 'reu_3',
    name: 'Beeswax Food Wraps 3-Set',
    category: 'Kitchen Storage',
    co2SavedPerUseKg: 0.08,
    plasticSavedPerUseGrams: 12,
    costUSD: 14.00,
    timesUsed: 35,
    dateAdded: '2026-06-15',
    iconName: 'Package'
  },
  {
    id: 'reu_4',
    name: 'Produce Mesh Drawstring Bags',
    category: 'Produce',
    co2SavedPerUseKg: 0.05,
    plasticSavedPerUseGrams: 15,
    costUSD: 12.00,
    timesUsed: 28,
    dateAdded: '2026-06-20',
    iconName: 'Apple'
  },
  {
    id: 'reu_5',
    name: 'Glass Mason Jars (Bulk Pantry)',
    category: 'Bulk Storage',
    co2SavedPerUseKg: 0.30,
    plasticSavedPerUseGrams: 40,
    costUSD: 18.00,
    timesUsed: 50,
    dateAdded: '2026-03-12',
    iconName: 'Box'
  }
];

export const INITIAL_TIPS: EcoTip[] = [
  {
    id: 'tip_1',
    title: 'Store Produce in Damp Cloth Bags',
    category: 'Kitchen',
    description: 'Keep leafy greens fresh up to 2 weeks longer by wrapping them in a slightly damp cotton towel inside glass containers, skipping plastic bags entirely.',
    difficulty: 'Easy',
    impactRating: 'High Impact',
    estimatedCo2SavedKgYearly: 18,
    votesCount: 142,
    hasVoted: false,
    author: 'ZeroWasteElena',
    date: '2026-07-20'
  },
  {
    id: 'tip_2',
    title: 'The "BYO Container" Grocery Trick',
    category: 'Shopping',
    description: 'Tare weight your glass jars at customer service before filling up at bulk bins for grains, nuts, and coffee. Eliminates plastic packaging completely!',
    difficulty: 'Medium',
    impactRating: 'High Impact',
    estimatedCo2SavedKgYearly: 34,
    votesCount: 98,
    hasVoted: true,
    author: 'EcoPete',
    date: '2026-07-21'
  },
  {
    id: 'tip_3',
    title: 'DIY Multi-Purpose Vinegar Cleaner',
    category: 'Household' as any,
    description: 'Infuse leftover citrus peels in white vinegar for 2 weeks in a glass spray bottle. Replaces plastic-bottled chemical sprays at zero added cost.',
    difficulty: 'Easy',
    impactRating: 'Medium Impact',
    estimatedCo2SavedKgYearly: 12,
    votesCount: 76,
    hasVoted: false,
    author: 'GreenHomeGuru',
    date: '2026-07-19'
  }
];

export const INITIAL_LEADERBOARD: LeaderboardEntry[] = [
  {
    rank: 1,
    userId: 'usr_101',
    userName: 'Sophia Chen',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=120&auto=format&fit=crop&q=80',
    ecoLevel: 'Zero-Waste Hero',
    co2SavedKg: 124.2,
    plasticSavedGrams: 8450,
    streakDays: 45,
    badge: '🏆 Global #1'
  },
  {
    rank: 2,
    userId: 'usr_102',
    userName: 'Lucas Vance',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=120&auto=format&fit=crop&q=80',
    ecoLevel: 'Eco Guardian',
    co2SavedKg: 98.8,
    plasticSavedGrams: 6200,
    streakDays: 31,
    badge: '🌿 Master Swapper'
  },
  {
    rank: 3,
    userId: 'usr_001',
    userName: 'Maya Lin (You)',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80',
    ecoLevel: 'Eco Warrior',
    co2SavedKg: 48.5,
    plasticSavedGrams: 3420,
    streakDays: 12,
    badge: '🔥 12-Day Streak',
    isCurrentUser: true
  },
  {
    rank: 4,
    userId: 'usr_103',
    userName: 'Amara Okafor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80',
    ecoLevel: 'Sprout',
    co2SavedKg: 42.1,
    plasticSavedGrams: 2890,
    streakDays: 9,
    badge: '⚡ Rapid Riser'
  },
  {
    rank: 5,
    userId: 'usr_104',
    userName: 'Liam O’Connor',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&auto=format&fit=crop&q=80',
    ecoLevel: 'Seedling',
    co2SavedKg: 31.0,
    plasticSavedGrams: 1950,
    streakDays: 5,
    badge: '🌱 Fresh Start'
  }
];

export const INITIAL_BADGES: Badge[] = [
  {
    id: 'badge_1',
    title: 'First Scan Master',
    description: 'Scan your first grocery receipt with AI impact detection.',
    icon: 'Scan',
    unlocked: true,
    unlockedAt: '2026-07-01',
    progress: 100,
    reqCount: 1,
    currentCount: 1
  },
  {
    id: 'badge_2',
    title: 'Plastic Slayer',
    description: 'Eliminate over 1,000g of single-use plastic through reusable swaps.',
    icon: 'ShieldCheck',
    unlocked: true,
    unlockedAt: '2026-07-15',
    progress: 100,
    reqCount: 1000,
    currentCount: 3420
  },
  {
    id: 'badge_3',
    title: 'Carbon Neutralizer',
    description: 'Save 50 kg of CO2 emissions across your grocery purchases.',
    icon: 'Leaf',
    unlocked: false,
    progress: 97,
    reqCount: 50,
    currentCount: 48.5
  },
  {
    id: 'badge_4',
    title: '7-Day Eco Streak',
    description: 'Log reusables or receipts for 7 consecutive days.',
    icon: 'Flame',
    unlocked: true,
    unlockedAt: '2026-07-17',
    progress: 100,
    reqCount: 7,
    currentCount: 12
  },
  {
    id: 'badge_5',
    title: 'Community Champion',
    description: 'Share 3 eco tips or upvote 10 helpful sustainability hacks.',
    icon: 'HeartHandshake',
    unlocked: false,
    progress: 60,
    reqCount: 10,
    currentCount: 6
  },
  {
    id: 'badge_6',
    title: 'Leaderboard Contender',
    description: 'Reach the Top 3 on the global monthly sustainability ranking.',
    icon: 'Trophy',
    unlocked: true,
    unlockedAt: '2026-07-22',
    progress: 100,
    reqCount: 3,
    currentCount: 3
  }
];

export const INITIAL_REMINDERS: ReminderSetting[] = [
  {
    id: 'rem_1',
    title: 'Grocery Bag Check',
    time: '09:00 AM',
    enabled: true,
    description: 'Remind me to grab reusable canvas totes before leaving for grocery shopping.'
  },
  {
    id: 'rem_2',
    title: 'Water Bottle & Coffee Flask',
    time: '08:15 AM',
    enabled: true,
    description: 'Daily morning prompt to fill insulated hydro flask before commuting.'
  },
  {
    id: 'rem_3',
    title: 'Weekly Receipt Scan & Audit',
    time: '06:00 PM (Sunday)',
    enabled: true,
    description: 'Prompt to snap weekend grocery receipts to calculate weekly carbon footprint.'
  },
  {
    id: 'rem_4',
    title: 'Daily Sustainability Tip',
    time: '12:30 PM',
    enabled: false,
    description: 'Receive quick 1-minute zero-waste hacks during lunch break.'
  }
];
