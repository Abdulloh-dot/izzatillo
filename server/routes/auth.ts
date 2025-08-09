import { RequestHandler } from "express";
import { UserRegistration, UserLogin, ApiResponse, AuthResponse, User } from "@shared/api";
import { storage, generateReferralCode, generateToken } from "../storage";

export const registerUser: RequestHandler = (req, res) => {
  try {
    const registration: UserRegistration = req.body;

    // Validate input
    if (!registration.username || !registration.email || !registration.password) {
      return res.json({
        success: false,
        error: "Foydalanuvchi nomi, email va parol talab qilinadi"
      } as ApiResponse);
    }

    // Check if user already exists
    if (storage.getUserByEmail(registration.email)) {
      return res.json({
        success: false,
        error: "Bu email bilan foydalanuvchi allaqachon mavjud"
      } as ApiResponse);
    }

    // Validate referral code if provided
    let referredBy: string | undefined;
    if (registration.referralCode) {
      const allUsers = storage.getAllUsers();
      const referrer = allUsers.find(u => u.referralCode === registration.referralCode);
      if (!referrer) {
        return res.json({
          success: false,
          error: "Noto'g'ri taklif kodi"
        } as ApiResponse);
      }
      referredBy = referrer.id;
    }

    // Create new user
    const userId = `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    const referralCode = generateReferralCode(registration.username);

    const newUser: User = {
      id: userId,
      username: registration.username,
      email: registration.email,
      phone: registration.phone,
      balance: 500000, // Demo balance for testing
      totalEarnings: 0,
      referralCode: referralCode,
      referredBy: referredBy,
      isActive: true,
      isAdmin: false,
      createdAt: new Date().toISOString(),
    };

    storage.createUser(newUser);

    // Give registration referral bonus if applicable
    if (referredBy) {
      const referrer = storage.getUserById(referredBy);
      if (referrer) {
        const bonusAmount = 50000; // 50,000 so'm registration bonus
        referrer.balance += bonusAmount;
        storage.updateUser(referrer);

        // Create referral bonus transaction
        storage.addTransaction({
          id: `registration_bonus_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          userId: referredBy,
          type: 'referral_bonus',
          amount: bonusAmount,
          status: 'completed',
          description: `🎁 Ro'yxatdan o'tish bonusi: ${registration.username} platformaga qo'shilgani uchun`,
          createdAt: new Date().toISOString(),
          processedAt: new Date().toISOString()
        });
      }
    }

    const token = generateToken(userId);

    res.json({
      success: true,
      data: {
        user: newUser,
        token: token
      }
    } as ApiResponse<AuthResponse>);

  } catch (error) {
    console.error("Registration error:", error);
    res.json({
      success: false,
      error: "Ro'yxatdan o'tishda xatolik yuz berdi"
    } as ApiResponse);
  }
};

export const loginUser: RequestHandler = (req, res) => {
  try {
    const login: UserLogin = req.body;

    if (!login.email || !login.password) {
      return res.json({
        success: false,
        error: "Email va parol talab qilinadi"
      } as ApiResponse);
    }

    const user = storage.getUserByEmail(login.email);
    if (!user) {
      return res.json({
        success: false,
        error: "Noto'g'ri email yoki parol"
      } as ApiResponse);
    }

    // In production, verify password hash
    // For demo, we'll accept any password for existing users

    // Kunlik kirish bonusi tizimi
    const today = new Date().toDateString();
    const lastLoginDate = user.lastLoginDate ? new Date(user.lastLoginDate).toDateString() : null;

    if (lastLoginDate !== today) {
      // Foydalanuvchi bugun birinchi marta kirdi
      const dailyBonus = 2000; // 2 so'm = 2000 tiyin
      user.balance += dailyBonus;
      user.lastLoginDate = new Date().toISOString();
      user.consecutiveLoginDays = (user.consecutiveLoginDays || 0) + 1;

      // Kunlik bonus tranzaksiyasini saqlash
      storage.addTransaction({
        id: `daily_bonus_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        userId: user.id,
        type: 'daily_bonus',
        amount: dailyBonus,
        status: 'completed',
        description: `🎁 Kunlik kirish bonusi - ${user.consecutiveLoginDays}-kun`,
        createdAt: new Date().toISOString(),
        processedAt: new Date().toISOString()
      });
    }

    user.lastLogin = new Date().toISOString();
    storage.updateUser(user);

    const token = generateToken(user.id);

    res.json({
      success: true,
      data: {
        user: user,
        token: token
      }
    } as ApiResponse<AuthResponse>);

  } catch (error) {
    console.error("Login error:", error);
    res.json({
      success: false,
      error: "Kirishda xatolik yuz berdi"
    } as ApiResponse);
  }
};

// Middleware to verify token
export const verifyToken: RequestHandler = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        error: "Token taqdim etilmagan"
      } as ApiResponse);
    }

    const token = authHeader.substring(7);

    // In production, verify JWT token properly
    // For demo, extract user ID from token
    // Token format: token_${userId}_${timestamp}_${random}
    if (!token.startsWith('token_')) {
      return res.status(401).json({
        success: false,
        error: "Noto'g'ri token formati"
      } as ApiResponse);
    }

    // Remove 'token_' prefix and split to get userId
    const tokenBody = token.substring(6); // Remove 'token_'
    const lastUnderscoreIndex = tokenBody.lastIndexOf('_');
    const secondLastUnderscoreIndex = tokenBody.lastIndexOf('_', lastUnderscoreIndex - 1);

    if (lastUnderscoreIndex === -1 || secondLastUnderscoreIndex === -1) {
      return res.status(401).json({
        success: false,
        error: "Noto'g'ri token tuzilishi"
      } as ApiResponse);
    }

    const userId = tokenBody.substring(0, secondLastUnderscoreIndex);
    const user = storage.getUserById(userId);

    if (!user || !user.isActive) {
      return res.status(401).json({
        success: false,
        error: "Foydalanuvchi topilmadi yoki faol emas"
      } as ApiResponse);
    }

    (req as any).user = user;
    next();
  } catch (error) {
    console.error("Token verification error:", error);
    return res.status(401).json({
      success: false,
      error: "Token tekshirishda xatolik"
    } as ApiResponse);
  }
};
