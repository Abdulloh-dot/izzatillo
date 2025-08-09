import { RequestHandler } from "express";
import { DashboardData, ApiResponse, VipPackage, UserVipPackage, ReferralStats, Transaction, User } from "@shared/api";
import { storage } from "../storage";

// VIP packages configuration - YANGILANgAN BO'YICHA
const vipPackages: VipPackage[] = [
  {
    id: "vip1",
    name: "🔥 VIP 1 – Boshlang'ich daraja",
    price: 80000,
    duration: 20,
    dailyIncome: 6000,
    totalReturn: 120000,
    isUnlimited: false,
    isActive: true,
    description: "💰 Sarmoya: 80,000 so'm | 📆 Muddati: 20 kun | 💵 Kunlik daromad: 6,000 so'm | 💎 Umumiy daromad: 120,000 so'm | ⚠️ Faqat 1 marta",
    limitedPurchases: 1
  },
  {
    id: "vip2",
    name: "⚡ VIP 2 – Tezkor foyda",
    price: 150000,
    duration: 50,
    dailyIncome: 6000,
    totalReturn: 300000,
    isUnlimited: false,
    isActive: true,
    description: "💰 150,000 so'm | 📆 50 kun | 💵 6,000 so'm | 💎 300,000 so'm | ⚠️ 1 marta",
    limitedPurchases: 1
  },
  {
    id: "vip3",
    name: "🚀 VIP 3 – Barqaror daromad",
    price: 300000,
    duration: 180,
    dailyIncome: 6000,
    totalReturn: 1080000,
    isUnlimited: true,
    isActive: true,
    description: "💰 300,000 so'm | 📆 180 kun | 💵 6,000 so'm | 💎 1,080,000 so'm | ♾ Cheksiz",
    limitedPurchases: 0
  },
  {
    id: "vip4",
    name: "💥 VIP 4 – Katta kuch",
    price: 450000,
    duration: 180,
    dailyIncome: 8000,
    totalReturn: 1440000,
    isUnlimited: true,
    isActive: true,
    description: "💰 450,000 so'm | 📆 180 kun | 💵 8,000 so'm | 💎 1,440,000 so'm | ♾ Cheksiz",
    limitedPurchases: 0
  },
  {
    id: "vip5",
    name: "👑 VIP 5 – Maksimal daromad",
    price: 600000,
    duration: 180,
    dailyIncome: 11000,
    totalReturn: 1980000,
    isUnlimited: true,
    isActive: true,
    description: "💰 600,000 so'm | 📆 180 kun | 💵 11,000 so'm | 💎 1,980,000 so'm | ♾ Cheksiz",
    limitedPurchases: 0
  }
];

export const getDashboardData: RequestHandler = (req, res) => {
  try {
    const user = (req as any).user as User;

    // Get user's VIP packages
    const userPackages = storage.getUserVipPackages(user.id);

    // Calculate referral stats (exclude admin from user lists)
    const allUsers = storage.getAllUsers().filter(u => !u.isAdmin);
    const directReferrals = allUsers.filter(u => u.referredBy === user.id);
    const userTransactions = storage.getUserTransactions(user.id);
    const referralCommissions = userTransactions.filter(t => t.type === 'referral_bonus');
    const totalCommissions = referralCommissions.reduce((sum, t) => sum + t.amount, 0);

    const referralStats: ReferralStats = {
      totalReferrals: directReferrals.length,
      activeReferrals: directReferrals.filter(u => u.isActive).length,
      totalCommissions: totalCommissions,
      directReferrals: directReferrals.slice(0, 10), // First 10 referrals
      recentCommissions: referralCommissions.slice(0, 5) // Last 5 commissions
    };

    // Get recent transactions
    const recentTransactions = userTransactions.slice(0, 10); // Last 10 transactions

    const dashboardData: DashboardData = {
      user: user,
      vipPackages: userPackages,
      referralStats: referralStats,
      recentTransactions: recentTransactions,
      availablePackages: vipPackages
    };

    res.json({
      success: true,
      data: dashboardData
    } as ApiResponse<DashboardData>);

  } catch (error) {
    console.error("Dashboard error:", error);
    res.json({
      success: false,
      error: "Dashboard ma'lumotlarini olishda xatolik"
    } as ApiResponse);
  }
};

export const purchaseVipPackage: RequestHandler = (req, res) => {
  try {
    const user = (req as any).user as User;
    const { packageId, cardData } = req.body;

    const vipPackage = vipPackages.find(p => p.id === packageId);
    if (!vipPackage) {
      return res.json({
        success: false,
        error: "VIP paket topilmadi"
      } as ApiResponse);
    }

    // Validate card data if provided
    if (cardData) {
      const { cardNumber, expiryDate, cvv, cardHolderName } = cardData;

      if (!cardNumber || !expiryDate || !cvv || !cardHolderName) {
        return res.json({
          success: false,
          error: "Karta ma'lumotlari to'liq emas"
        } as ApiResponse);
      }

      // Simulate card validation (in production, use real payment gateway)
      const cleanCardNumber = cardNumber.replace(/\s/g, '');
      if (cleanCardNumber.length !== 16) {
        return res.json({
          success: false,
          error: "Noto'g'ri karta raqami"
        } as ApiResponse);
      }

      // Simulate card processing delay
      console.log(`💳 Processing card payment: ${cleanCardNumber.slice(0, 4)} **** **** ${cleanCardNumber.slice(-4)}`);
      console.log(`💰 Amount: ${vipPackage.price} so'm for ${vipPackage.name}`);
      console.log(`👤 Cardholder: ${cardHolderName}`);
    } else {
      // Fallback to balance check for backward compatibility
      if (user.balance < vipPackage.price) {
        return res.json({
          success: false,
          error: "Hisobingizda yetarli mablag' yo'q"
        } as ApiResponse);
      }
    }

    // Check purchase limits for VIP 1 and VIP 2
    if (vipPackage.limitedPurchases && vipPackage.limitedPurchases > 0) {
      const userPackages = storage.getUserVipPackages(user.id);
      const purchaseCount = userPackages.filter(p => p.packageId === packageId).length;

      if (purchaseCount >= vipPackage.limitedPurchases) {
        return res.json({
          success: false,
          error: `${vipPackage.name} paketini faqat ${vipPackage.limitedPurchases} marta sotib olish mumkin`
        } as ApiResponse);
      }
    }

    // Process payment
    if (cardData) {
      // Card payment - add to balance instead of deducting
      user.balance += vipPackage.price;
      console.log(`✅ Card payment processed successfully for ${user.username}`);
    } else {
      // Balance payment - deduct from balance
      user.balance -= vipPackage.price;
    }
    storage.updateUser(user);

    // Create user VIP package
    const userVipPackage: UserVipPackage = {
      id: `user_vip_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      packageId: packageId,
      package: vipPackage,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + vipPackage.duration * 24 * 60 * 60 * 1000).toISOString(),
      dailyIncomeEarned: 0,
      totalEarned: 0,
      isActive: true,
      daysRemaining: vipPackage.duration
    };

    storage.addUserVipPackage(userVipPackage);

    // Add transaction record
    const paymentMethod = cardData ? `Karta (${cardData.cardNumber.slice(-4)})` : 'Balans';
    storage.addTransaction({
      id: `vip_purchase_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      type: cardData ? 'card_payment' : 'vip_purchase',
      amount: vipPackage.price,
      status: 'completed',
      description: `${vipPackage.name} paketi sotib olindi (${paymentMethod})`,
      method: cardData ? 'card' : 'balance',
      createdAt: new Date().toISOString(),
      processedAt: new Date().toISOString()
    });

    // Process multi-level referral system
    if (user.referredBy) {
      // Level 1 referral (5%)
      const level1Referrer = storage.getUserById(user.referredBy);
      if (level1Referrer) {
        const level1Bonus = Math.floor(vipPackage.price * 0.05); // 5% for level 1
        level1Referrer.balance += level1Bonus;
        storage.updateUser(level1Referrer);

        storage.addTransaction({
          id: `referral_l1_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          userId: level1Referrer.id,
          type: 'referral_bonus',
          amount: level1Bonus,
          status: 'completed',
          description: `🥇 1-daraja referral: ${user.username} dan ${vipPackage.name} uchun 5% bonus`,
          createdAt: new Date().toISOString(),
          processedAt: new Date().toISOString()
        });

        // Level 2 referral (3%) - if level 1 referrer was also referred
        if (level1Referrer.referredBy) {
          const level2Referrer = storage.getUserById(level1Referrer.referredBy);
          if (level2Referrer) {
            const level2Bonus = Math.floor(vipPackage.price * 0.03); // 3% for level 2
            level2Referrer.balance += level2Bonus;
            storage.updateUser(level2Referrer);

            storage.addTransaction({
              id: `referral_l2_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              userId: level2Referrer.id,
              type: 'referral_bonus',
              amount: level2Bonus,
              status: 'completed',
              description: `🥈 2-daraja referral: ${user.username} dan ${vipPackage.name} uchun 3% bonus`,
              createdAt: new Date().toISOString(),
              processedAt: new Date().toISOString()
            });
          }
        }
      }
    }

    res.json({
      success: true,
      data: { 
        message: "VIP paket muvaffaqiyatli sotib olindi!",
        userVipPackage: userVipPackage
      }
    } as ApiResponse);

  } catch (error) {
    console.error("VIP purchase error:", error);
    res.json({
      success: false,
      error: "VIP paket sotib olishda xatolik"
    } as ApiResponse);
  }
};
