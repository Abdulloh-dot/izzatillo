import { RequestHandler } from "express";
import { AdminStats, ApiResponse, User, Transaction } from "@shared/api";
import { storage } from "../storage";

// Middleware to check admin access
export const requireAdmin: RequestHandler = (req, res, next) => {
  const user = (req as any).user as User;
  if (!user.isAdmin) {
    return res.status(403).json({
      success: false,
      error: "Admin access required"
    } as ApiResponse);
  }
  next();
};

export const getAdminStats: RequestHandler = (req, res) => {
  try {
    const allUsers = storage.getAllUsers();
    const allTransactions = storage.getAllTransactions();

    const deposits = allTransactions.filter(t => t.type === 'deposit' && t.status === 'completed');
    const withdrawals = allTransactions.filter(t => t.type === 'withdrawal');
    const pendingWithdrawals = withdrawals.filter(t => t.status === 'pending');

    const totalDeposits = deposits.reduce((sum, t) => sum + t.amount, 0);
    const totalWithdrawals = withdrawals.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.amount, 0);

    const adminStats: AdminStats = {
      totalUsers: allUsers.length,
      activeUsers: allUsers.filter(u => u.isActive).length,
      totalDeposits: totalDeposits,
      totalWithdrawals: totalWithdrawals,
      pendingWithdrawals: pendingWithdrawals.length,
      totalVipSales: deposits.reduce((sum, t) => sum + t.amount, 0),
      platformRevenue: Math.floor(totalDeposits * 0.1) // 10% platform fee
    };

    res.json({
      success: true,
      data: adminStats
    } as ApiResponse<AdminStats>);
  } catch (error) {
    res.json({
      success: false,
      error: "Admin statistikalarini olishda xatolik"
    } as ApiResponse);
  }
};

export const getAllUsers: RequestHandler = (req, res) => {
  try {
    // Admin foydalanuvchilarni ko'rmaydi - faqat oddiy userlar
    const users = storage.getAllUsers().filter(user => !user.isAdmin);
    res.json({
      success: true,
      data: users
    } as ApiResponse<User[]>);
  } catch (error) {
    res.json({
      success: false,
      error: "Foydalanuvchilarni olishda xatolik"
    } as ApiResponse);
  }
};

export const getAllTransactions: RequestHandler = (req, res) => {
  try {
    const transactions = storage.getAllTransactions().slice(0, 100); // Last 100
    res.json({
      success: true,
      data: transactions
    } as ApiResponse<Transaction[]>);
  } catch (error) {
    res.json({
      success: false,
      error: "Tranzaksiyalarni olishda xatolik"
    } as ApiResponse);
  }
};

export const approveTransaction: RequestHandler = (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = storage.getTransactionById(transactionId);
    if (!transaction) {
      return res.json({
        success: false,
        error: "Tranzaksiya topilmadi"
      } as ApiResponse);
    }

    // If withdrawal, add money back to user
    if (transaction.type === 'withdrawal' && transaction.status === 'pending') {
      // Money was already deducted, no need to add back
    }

    const updates = {
      status: 'completed' as const,
      processedAt: new Date().toISOString()
    };

    storage.updateTransaction(transactionId, updates);

    res.json({
      success: true,
      data: { message: "Tranzaksiya tasdiqlandi" }
    } as ApiResponse);
  } catch (error) {
    res.json({
      success: false,
      error: "Tranzaksiyani tasdiqlashda xatolik"
    } as ApiResponse);
  }
};

export const rejectTransaction: RequestHandler = (req, res) => {
  try {
    const { transactionId } = req.params;

    const transaction = storage.getTransactionById(transactionId);
    if (!transaction) {
      return res.json({
        success: false,
        error: "Tranzaksiya topilmadi"
      } as ApiResponse);
    }

    // If withdrawal was rejected, return money to user
    if (transaction.type === 'withdrawal' && transaction.status === 'pending') {
      const user = storage.getUserById(transaction.userId);
      if (user) {
        user.balance += transaction.amount; // Return the money
        storage.updateUser(user);
      }
    }

    const updates = {
      status: 'rejected' as const,
      processedAt: new Date().toISOString(),
      description: transaction.description + ' (Admin tomonidan rad etildi)'
    };

    storage.updateTransaction(transactionId, updates);

    res.json({
      success: true,
      data: { message: "Tranzaksiya rad etildi" }
    } as ApiResponse);
  } catch (error) {
    res.json({
      success: false,
      error: "Tranzaksiyani rad etishda xatolik"
    } as ApiResponse);
  }
};

export const updateUserStatus: RequestHandler = (req, res) => {
  try {
    const { userId } = req.params;
    const { isActive } = req.body;

    const user = storage.getUserById(userId);
    if (!user) {
      return res.json({
        success: false,
        error: "Foydalanuvchi topilmadi"
      } as ApiResponse);
    }

    user.isActive = isActive;
    storage.updateUser(user);

    res.json({
      success: true,
      data: { message: "Foydalanuvchi holati yangilandi" }
    } as ApiResponse);
  } catch (error) {
    res.json({
      success: false,
      error: "Foydalanuvchi holatini yangilashda xatolik"
    } as ApiResponse);
  }
};
