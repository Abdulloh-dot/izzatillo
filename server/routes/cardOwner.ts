import { RequestHandler } from "express";
import { ApiResponse, Transaction } from "@shared/api";
import { storage } from "../storage";

interface CardOwner {
  id: string;
  cardNumber: string;
  cardHolderName: string;
  pin: string;
  isActive: boolean;
  createdAt: string;
}

interface CardOwnerData {
  cardNumber: string;
  cardHolderName: string;
  totalReceived: number;
  monthlyReceived: number;
  todayReceived: number;
  transactionCount: number;
  recentTransactions: Transaction[];
  monthlyGrowth: number;
}

// Mock card owners database
const cardOwners: Map<string, CardOwner> = new Map();

// Admin karta ma'lumotlari (Foydalanuvchi bergan)
const demoCardOwner: CardOwner = {
  id: "card_owner_1",
  cardNumber: "5614686801945539", // Admin karta raqami
  cardHolderName: "Admin Karta Egasi",
  pin: "", // PIN talab qilinmaydi
  isActive: true,
  createdAt: new Date().toISOString()
};

cardOwners.set(demoCardOwner.cardNumber, demoCardOwner);

// Helper function to generate card owner token
const generateCardOwnerToken = (cardOwnerId: string): string => {
  return `card_owner_${cardOwnerId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const cardOwnerLogin: RequestHandler = (req, res) => {
  try {
    const { cardNumber } = req.body;

    if (!cardNumber) {
      return res.json({
        success: false,
        error: "Karta raqami talab qilinadi"
      } as ApiResponse);
    }

    const cardOwner = cardOwners.get(cardNumber);
    if (!cardOwner) {
      return res.json({
        success: false,
        error: "Karta topilmadi"
      } as ApiResponse);
    }

    if (!cardOwner.isActive) {
      return res.json({
        success: false,
        error: "Karta faol emas"
      } as ApiResponse);
    }

    const token = generateCardOwnerToken(cardOwner.id);

    res.json({
      success: true,
      data: {
        cardOwner: {
          id: cardOwner.id,
          cardNumber: cardOwner.cardNumber,
          cardHolderName: cardOwner.cardHolderName,
          isActive: cardOwner.isActive
        },
        token: token
      }
    } as ApiResponse);

  } catch (error) {
    console.error("Card owner login error:", error);
    res.json({
      success: false,
      error: "Kirishda xatolik yuz berdi"
    } as ApiResponse);
  }
};

export const getCardOwnerDashboard: RequestHandler = (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: "Token taqdim etilmagan"
      } as ApiResponse);
    }

    const token = authHeader.substring(7);

    // Validate card owner token format: card_owner_${cardOwnerId}_${timestamp}_${random}
    if (!token.startsWith('card_owner_')) {
      return res.status(401).json({
        success: false,
        error: "Noto'g'ri karta token formati"
      } as ApiResponse);
    }

    // Extract card owner ID from token
    const tokenBody = token.substring(11); // Remove 'card_owner_'
    const lastUnderscoreIndex = tokenBody.lastIndexOf('_');
    const secondLastUnderscoreIndex = tokenBody.lastIndexOf('_', lastUnderscoreIndex - 1);

    if (lastUnderscoreIndex === -1 || secondLastUnderscoreIndex === -1) {
      return res.status(401).json({
        success: false,
        error: "Noto'g'ri token tuzilishi"
      } as ApiResponse);
    }

    const cardOwnerId = tokenBody.substring(0, secondLastUnderscoreIndex);
    
    // Find card owner by ID
    const cardOwner = Array.from(cardOwners.values()).find(co => co.id === cardOwnerId);
    if (!cardOwner) {
      return res.status(401).json({
        success: false,
        error: "Karta egasi topilmadi"
      } as ApiResponse);
    }

    // Get all transactions to this card (deposits to the platform)
    const allTransactions = storage.getAllTransactions();
    const cardTransactions = allTransactions.filter(t => 
      t.type === 'deposit' && t.status === 'completed'
    );

    // Calculate statistics
    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1);
    const lastMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);

    const todayTransactions = cardTransactions.filter(t => 
      new Date(t.createdAt) >= todayStart
    );
    
    const monthTransactions = cardTransactions.filter(t => 
      new Date(t.createdAt) >= monthStart
    );
    
    const lastMonthTransactions = cardTransactions.filter(t => 
      new Date(t.createdAt) >= lastMonthStart && new Date(t.createdAt) <= lastMonthEnd
    );

    const totalReceived = cardTransactions.reduce((sum, t) => sum + t.amount, 0);
    const todayReceived = todayTransactions.reduce((sum, t) => sum + t.amount, 0);
    const monthlyReceived = monthTransactions.reduce((sum, t) => sum + t.amount, 0);
    const lastMonthReceived = lastMonthTransactions.reduce((sum, t) => sum + t.amount, 0);

    // Calculate monthly growth
    const monthlyGrowth = lastMonthReceived > 0 
      ? ((monthlyReceived - lastMonthReceived) / lastMonthReceived) * 100 
      : monthlyReceived > 0 ? 100 : 0;

    const cardOwnerData: CardOwnerData = {
      cardNumber: cardOwner.cardNumber,
      cardHolderName: cardOwner.cardHolderName,
      totalReceived: totalReceived,
      monthlyReceived: monthlyReceived,
      todayReceived: todayReceived,
      transactionCount: cardTransactions.length,
      recentTransactions: cardTransactions.slice(0, 20), // Last 20 transactions
      monthlyGrowth: monthlyGrowth
    };

    res.json({
      success: true,
      data: cardOwnerData
    } as ApiResponse<CardOwnerData>);

  } catch (error) {
    console.error("Card owner dashboard error:", error);
    res.json({
      success: false,
      error: "Dashboard ma'lumotlarini olishda xatolik"
    } as ApiResponse);
  }
};

// Function to record transaction to card (called when deposits are made)
export const recordCardTransaction = (transaction: Transaction): void => {
  // This function is called from payment routes when deposits are completed
  // All deposits go to the demo card for now
  // In production, you would route to different cards based on user selection
  console.log(`💳 Card transaction recorded: ${transaction.amount} so'm via ${transaction.method}`);
};
