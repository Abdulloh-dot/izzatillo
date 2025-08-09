// User Types
export interface User {
  id: string;
  username: string;
  email: string;
  phone?: string;
  balance: number;
  totalEarnings: number;
  referralCode: string;
  referredBy?: string;
  isActive: boolean;
  isAdmin: boolean;
  createdAt: string;
  lastLogin?: string;
}

export interface UserRegistration {
  username: string;
  email: string;
  password: string;
  phone?: string;
  referralCode?: string;
}

export interface UserLogin {
  email: string;
  password: string;
}

// VIP Package Types
export interface VipPackage {
  id: string;
  name: string;
  price: number;
  duration: number; // days
  dailyIncome: number;
  totalReturn: number;
  isUnlimited: boolean;
  isActive: boolean;
}

export interface UserVipPackage {
  id: string;
  userId: string;
  packageId: string;
  package: VipPackage;
  startDate: string;
  endDate: string;
  dailyIncomeEarned: number;
  totalEarned: number;
  isActive: boolean;
  daysRemaining: number;
}

// Referral Types
export interface ReferralStats {
  totalReferrals: number;
  activeReferrals: number;
  totalCommissions: number;
  directReferrals: User[];
  recentCommissions: ReferralCommission[];
}

export interface ReferralCommission {
  id: string;
  fromUserId: string;
  toUserId: string;
  amount: number;
  packageId: string;
  packageName: string;
  createdAt: string;
}

// Transaction Types
export interface Transaction {
  id: string;
  userId: string;
  type: 'deposit' | 'withdrawal' | 'earning' | 'referral_bonus';
  amount: number;
  fee?: number;
  finalAmount?: number;
  status: 'pending' | 'completed' | 'rejected';
  method?: 'payme' | 'click' | 'uzum' | 'crypto';
  description: string;
  createdAt: string;
  processedAt?: string;
  estimatedProcessingTime?: string;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface DashboardData {
  user: User;
  vipPackages: UserVipPackage[];
  referralStats: ReferralStats;
  recentTransactions: Transaction[];
  availablePackages: VipPackage[];
}

// Platform Rules
export interface PlatformRules {
  deposit: {
    minAmount: number;
    maxAmount: number;
    fee: number; // percentage
    processingTime: string;
    allowedMethods: string[];
  };
  withdrawal: {
    minAmount: number;
    maxAmount: number;
    fee: number; // percentage
    processingTime: string;
    workingHours: {
      start: string;
      end: string;
      days: string[];
    };
    allowedMethods: string[];
  };
  referral: {
    level1Percentage: number;
    level2Percentage: number;
    level3Percentage: number;
    bonusAmount: number;
  };
}

// Admin Types
export interface AdminStats {
  totalUsers: number;
  activeUsers: number;
  totalDeposits: number;
  totalWithdrawals: number;
  pendingWithdrawals: number;
  totalVipSales: number;
  platformRevenue: number;
}
