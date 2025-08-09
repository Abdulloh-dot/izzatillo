import { RequestHandler } from "express";
import { ApiResponse, Transaction, User, PlatformRules } from "@shared/api";
import { storage, generateTransactionId } from "../storage";

// Professional Platform Rules - YANGILANGAN QOIDALAR
const platformRules: PlatformRules = {
  deposit: {
    minAmount: 80000, // 80,000 so'm
    maxAmount: 10000000, // 10,000,000 so'm
    fee: 0.01, // 1% komissiya
    processingTime: "30 daqiqadan 12 soatgacha",
    allowedMethods: ["humo", "paypal", "agrobank", "uzumbank", "anorbank", "payme", "click", "uzum"],
    rules: "💰 PUL SOLISH QOIDALARI\n\n• Minimal: 80,000 so'm\n• Komissiya: 1%\n• Balansga avtomatik tushadi\n• Vaqt: 30 daqiqadan 12 soatgacha\n• Rasmiy to'lov usullaridan foydalaning\n• Soxta chek yuborish taqiqlanadi"
  },
  withdrawal: {
    minAmount: 50000, // 50,000 so'm
    maxAmount: 500000, // 500,000 so'm
    fee: 0.08, // 8% komissiya
    processingTime: "1-72 soat",
    workingHours: {
      start: "11:00",
      end: "16:00",
      days: ["monday", "tuesday", "wednesday", "thursday"] // Dush-Payshanba
    },
    allowedMethods: ["humo", "paypal", "agrobank", "uzumbank", "anorbank", "payme", "click", "uzum"],
    rules: "💵 PUL YECHISH QOIDALARI\n\n• Minimal: 50,000 so'm\n• Maksimal: 500,000 so'm\n• Komissiya: 8%\n• Yechish kunlari: Dushanba–Payshanba\n• Soat: 11:00–16:00\n• To'lov vaqti: 1–72 soat\n• ⚠️ Bank yuklamasiga qarab kechikishi mumkin\n• 🚫 Firibgarlik holatida akkaunt bloklanadi"
  },
  referral: {
    level1Percentage: 5, // 5% - 1-daraja
    level2Percentage: 3, // 3% - 2-daraja
    level3Percentage: 0, // 0% - 3-daraja
    bonusAmount: 0 // Registration bonus o'chirildi
  }
};

// Payment providers with updated info
const paymentProviders = {
  humo: { name: "Humo Card", processingTime: "Darhol", fee: 0.01 },
  paypal: { name: "PayPal", processingTime: "1-2 daqiqa", fee: 0.025 },
  agrobank: { name: "Agrobank", processingTime: "Darhol", fee: 0.008 },
  uzumbank: { name: "Uzum Bank", processingTime: "Darhol", fee: 0.01 },
  anorbank: { name: "Anor Bank", processingTime: "Darhol", fee: 0.009 },
  payme: { name: "Payme", processingTime: "Darhol", fee: 0.01 },
  click: { name: "Click", processingTime: "Darhol", fee: 0.015 },
  uzum: { name: "Uzum Pay", processingTime: "Darhol", fee: 0.02 }
};

// Helper function to check working hours - DUSH-PAYSHANBA 11:00-16:00
const isWithinWorkingHours = (): boolean => {
  const now = new Date();
  const currentDay = now.toLocaleDateString('en-US', { weekday: 'lowercase' });
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTime = currentHour + currentMinutes / 60;

  // Dushanba-Payshanba (Monday-Thursday)
  const workingDays = ["monday", "tuesday", "wednesday", "thursday"];
  if (!workingDays.includes(currentDay)) {
    return false;
  }

  // 11:00 - 16:00 orasida
  const startTime = 11; // 11:00
  const endTime = 16; // 16:00

  return currentTime >= startTime && currentTime <= endTime;
};

export const createDepositRequest: RequestHandler = (req, res) => {
  try {
    const user = (req as any).user as User;
    const { amount, method } = req.body;

    // Professional validation
    if (!amount || amount <= 0) {
      return res.json({
        success: false,
        error: "Noto'g'ri summa"
      } as ApiResponse);
    }

    if (amount < platformRules.deposit.minAmount) {
      return res.json({
        success: false,
        error: `Minimal to'lov summasi: ${platformRules.deposit.minAmount.toLocaleString()} so'm`
      } as ApiResponse);
    }

    if (amount > platformRules.deposit.maxAmount) {
      return res.json({
        success: false,
        error: `Maksimal to'lov summasi: ${platformRules.deposit.maxAmount.toLocaleString()} so'm`
      } as ApiResponse);
    }

    if (!method || !platformRules.deposit.allowedMethods.includes(method)) {
      return res.json({
        success: false,
        error: "Noto'g'ri to'lov usuli"
      } as ApiResponse);
    }

    const provider = paymentProviders[method as keyof typeof paymentProviders];
    const fee = amount * platformRules.deposit.fee;
    const finalAmount = amount - fee;

    // Create transaction record with professional details
    const transaction: Transaction = {
      id: generateTransactionId('deposit'),
      userId: user.id,
      type: 'deposit',
      amount: amount,
      fee: fee,
      finalAmount: finalAmount,
      status: 'pending',
      method: method,
      description: `${provider.name} orqali to'lov`,
      estimatedProcessingTime: platformRules.deposit.processingTime,
      createdAt: new Date().toISOString()
    };

    storage.addTransaction(transaction);

    // Simulate payment processing (in production, redirect to payment gateway)
    setTimeout(() => {
      // Auto-approve deposits for demo (95% success rate)
      const success = Math.random() > 0.05;

      const updatedTransaction = storage.getTransactionById(transaction.id);
      if (updatedTransaction) {
        const updates: Partial<Transaction> = {
          status: success ? 'completed' : 'rejected',
          processedAt: new Date().toISOString()
        };

        if (success) {
          // Add balance to user
          const currentUser = storage.getUserById(user.id);
          if (currentUser) {
            currentUser.balance += finalAmount;
            storage.updateUser(currentUser);
          }
          console.log(`✅ Deposit approved: ${finalAmount} so'm for user ${user.username}`);
        } else {
          updates.description = updatedTransaction.description + ' (To\'lov muvaffaqiyatsiz)';
          console.log(`�� Deposit rejected for user ${user.username}`);
        }

        storage.updateTransaction(transaction.id, updates);
      }
    }, 5000); // 5 second delay to simulate processing

    res.json({
      success: true,
      data: {
        transactionId: transaction.id,
        amount: amount,
        fee: fee,
        finalAmount: finalAmount,
        method: provider.name,
        status: 'pending',
        processingTime: platformRules.deposit.processingTime,
        message: `💰 ${provider.name} orqali to'lov so'rovi yaratildi\n\n🔸 Summa: ${amount.toLocaleString()} so'm\n🔸 Komissiya: ${fee.toLocaleString()} so'm (${(platformRules.deposit.fee * 100).toFixed(1)}%)\n🔸 Hisobga o'tadi: ${finalAmount.toLocaleString()} so'm\n⏰ Kutish vaqti: ${platformRules.deposit.processingTime}`,
        // In production, return payment gateway URL
        paymentUrl: `https://demo-payment.com/pay/${transaction.id}`
      }
    } as ApiResponse);

  } catch (error) {
    res.json({
      success: false,
      error: "To'lov so'rovi yaratishda xatolik"
    } as ApiResponse);
  }
};

export const createWithdrawalRequest: RequestHandler = (req, res) => {
  try {
    const user = (req as any).user as User;
    const { amount, method, accountInfo } = req.body;

    // Professional withdrawal validation
    if (!amount || amount <= 0) {
      return res.json({
        success: false,
        error: "Noto'g'ri summa"
      } as ApiResponse);
    }

    if (amount < platformRules.withdrawal.minAmount) {
      return res.json({
        success: false,
        error: `Minimal yechish summasi: ${platformRules.withdrawal.minAmount.toLocaleString()} so'm`
      } as ApiResponse);
    }

    if (amount > platformRules.withdrawal.maxAmount) {
      return res.json({
        success: false,
        error: `Maksimal yechish summasi: ${platformRules.withdrawal.maxAmount.toLocaleString()} so'm`
      } as ApiResponse);
    }

    if (amount > user.balance) {
      return res.json({
        success: false,
        error: "Hisobingizda yetarli mablag' yo'q"
      } as ApiResponse);
    }

    // Check working hours
    if (!isWithinWorkingHours()) {
      return res.json({
        success: false,
        error: `Yechish faqat ish kunlarida (Dush-Juma) soat ${platformRules.withdrawal.workingHours.start}-${platformRules.withdrawal.workingHours.end} orasida mumkin`
      } as ApiResponse);
    }

    if (!method || !platformRules.withdrawal.allowedMethods.includes(method)) {
      return res.json({
        success: false,
        error: "Noto'g'ri yechish usuli"
      } as ApiResponse);
    }

    const provider = paymentProviders[method as keyof typeof paymentProviders];
    const fee = amount * platformRules.withdrawal.fee; // 8% fee
    const finalAmount = amount - fee;

    // Deduct amount from user balance immediately
    user.balance -= amount;

    // Create withdrawal transaction with professional details
    const transaction: Transaction = {
      id: generateTransactionId('withdrawal'),
      userId: user.id,
      type: 'withdrawal',
      amount: amount,
      fee: fee,
      finalAmount: finalAmount,
      status: 'pending',
      method: method,
      description: `${provider.name} orqali yechish`,
      estimatedProcessingTime: platformRules.withdrawal.processingTime,
      createdAt: new Date().toISOString()
    };

    storage.addTransaction(transaction);
    storage.updateUser(user);

    res.json({
      success: true,
      data: {
        transactionId: transaction.id,
        amount: amount,
        finalAmount: finalAmount,
        fee: fee,
        method: provider.name,
        status: 'pending',
        processingTime: platformRules.withdrawal.processingTime,
        message: `💵 Yechish so'rovi muvaffaqiyatli yuborildi\n\n🔻 Yechish summasi: ${amount.toLocaleString()} so'm\n�� Komissiya: ${fee.toLocaleString()} so'm (${(platformRules.withdrawal.fee * 100)}%)\n💰 Olasiz: ${finalAmount.toLocaleString()} so'm\n⏳ Kutish vaqti: ${platformRules.withdrawal.processingTime}\n\n📅 Yechish kunlari: Dush-Juma\n🕚 Soatlar: ${platformRules.withdrawal.workingHours.start}-${platformRules.withdrawal.workingHours.end}`,
        workingHours: platformRules.withdrawal.workingHours
      }
    } as ApiResponse);

  } catch (error) {
    res.json({
      success: false,
      error: "Yechish so'rovi yaratishda xatolik"
    } as ApiResponse);
  }
};

export const getTransactionHistory: RequestHandler = (req, res) => {
  try {
    const user = (req as any).user as User;
    const userTransactions = storage.getUserTransactions(user.id)
      .slice(0, 50); // Last 50 transactions

    res.json({
      success: true,
      data: userTransactions
    } as ApiResponse);

  } catch (error) {
    res.json({
      success: false,
      error: "Tranzaksiya tarixini olishda xatolik"
    } as ApiResponse);
  }
};

export const getPaymentMethods: RequestHandler = (req, res) => {
  try {
    const methods = Object.entries(paymentProviders).map(([key, value]) => ({
      id: key,
      name: value.name,
      fee: value.fee || 0.01,
      feePercent: `${((value.fee || 0.01) * 100).toFixed(1)}%`,
      available: true,
      processingTime: value.processingTime
    }));

    res.json({
      success: true,
      data: methods
    } as ApiResponse);

  } catch (error) {
    res.json({
      success: false,
      error: "To'lov usullarini olishda xatolik"
    } as ApiResponse);
  }
};

export const checkTransactionStatus: RequestHandler = (req, res) => {
  try {
    const { transactionId } = req.params;
    const user = (req as any).user as User;

    const transaction = storage.getTransactionById(transactionId);

    if (transaction && transaction.userId !== user.id) {
      return res.json({
        success: false,
        error: "Tranzaksiya topilmadi"
      } as ApiResponse);
    }

    if (!transaction) {
      return res.json({
        success: false,
        error: "Tranzaksiya topilmadi"
      } as ApiResponse);
    }

    res.json({
      success: true,
      data: transaction
    } as ApiResponse);

  } catch (error) {
    res.json({
      success: false,
      error: "Tranzaksiya holatini tekshirishda xatolik"
    } as ApiResponse);
  }
};

// Demo function to simulate daily earnings
export const processEarnings: RequestHandler = (req, res) => {
  try {
    const user = (req as any).user as User;
    
    // Simulate daily earnings from VIP packages
    const dailyEarning = 6000; // Demo: 6000 so'm per day
    
    user.balance += dailyEarning;
    user.totalEarnings += dailyEarning;

    // Create earning transaction
    const transaction: Transaction = {
      id: generateTransactionId('earning'),
      userId: user.id,
      type: 'earning',
      amount: dailyEarning,
      status: 'completed',
      description: 'VIP paket kunlik daromadi',
      createdAt: new Date().toISOString(),
      processedAt: new Date().toISOString()
    };

    storage.addTransaction(transaction);
    storage.updateUser(user);

    res.json({
      success: true,
      data: {
        earned: dailyEarning,
        newBalance: user.balance,
        message: `Tabriklaymiz! ${dailyEarning.toLocaleString()} so'm kunlik daromad qo'shildi!`
      }
    } as ApiResponse);

  } catch (error) {
    res.json({
      success: false,
      error: "Daromad hisoblashda xatolik"
    } as ApiResponse);
  }
};
