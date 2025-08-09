import { User, Transaction, UserVipPackage } from "@shared/api";

// In-memory storage with persistence simulation
class ServerStorage {
  private users: Map<string, User> = new Map();
  private usersByEmail: Map<string, User> = new Map();
  private transactions: Map<string, Transaction[]> = new Map();
  private userVipPackages: Map<string, UserVipPackage[]> = new Map();
  private allTransactions: Transaction[] = [];

  constructor() {
    this.initializeData();
  }

  private initializeData() {
    // Create secure admin user - FAQAT ADMIN BILADI!
    const adminUser: User = {
      id: "secure_admin_" + Date.now(),
      username: "SystemAdministrator",
      email: process.env.ADMIN_EMAIL || "platform.admin.secure@system.uz",
      balance: 2450000, // Admin karta balansi (real vaqtda)
      totalEarnings: 0,
      referralCode: "ADMIN_SECURE_" + Math.random().toString(36).substr(2, 8).toUpperCase(),
      isActive: true,
      isAdmin: true,
      createdAt: new Date().toISOString(),
      lastLoginDate: null, // Kunlik bonus uchun
      consecutiveLoginDays: 0, // Kunlik bonus counter
      adminCardNumber: "5614686801945539" // Admin karta raqami
    };

    this.users.set(adminUser.id, adminUser);
    this.usersByEmail.set(adminUser.email, adminUser);

    // Server faqat admin credentials ko'rsatish (production da o'chiring!)
    console.log("🔐 ADMIN CREDENTIALS (FAQAT SIZGA):");
    console.log(`📧 Email: ${adminUser.email}`);
    console.log(`🔑 Password: istalgan parol (demo uchun)`);
    console.log(`👤 Username: ${adminUser.username}`);
    console.log("⚠️  Production da bu logni o'chiring!");

    // Create some demo transactions for admin
    const demoTransactions: Transaction[] = [
      {
        id: "tx_demo_1",
        userId: "admin_user",
        type: "deposit",
        amount: 500000,
        status: "completed",
        method: "payme",
        description: "Demo deposit via Payme",
        createdAt: new Date(Date.now() - 86400000).toISOString(),
        processedAt: new Date(Date.now() - 86400000 + 5000).toISOString()
      },
      {
        id: "tx_demo_2",
        userId: "admin_user",
        type: "earning",
        amount: 6000,
        status: "completed",
        description: "Daily VIP earnings",
        createdAt: new Date(Date.now() - 43200000).toISOString(),
        processedAt: new Date(Date.now() - 43200000).toISOString()
      }
    ];

    this.transactions.set("admin_user", demoTransactions);
    this.allTransactions.push(...demoTransactions);
  }

  // User management
  createUser(user: User): void {
    try {
      this.users.set(user.id, user);
      this.usersByEmail.set(user.email, user);
      this.transactions.set(user.id, []);
      this.userVipPackages.set(user.id, []);
    } catch (error) {
      console.error("Error creating user:", error);
      throw error;
    }
  }

  getUserById(id: string): User | undefined {
    return this.users.get(id);
  }

  getUserByEmail(email: string): User | undefined {
    return this.usersByEmail.get(email);
  }

  updateUser(user: User): void {
    try {
      if (!user || !user.id) {
        throw new Error("Invalid user data");
      }
      this.users.set(user.id, user);
      this.usersByEmail.set(user.email, user);
    } catch (error) {
      console.error("Error updating user:", error);
      throw error;
    }
  }

  getAllUsers(): User[] {
    return Array.from(this.users.values());
  }

  // Transaction management
  addTransaction(transaction: Transaction): void {
    const userTransactions = this.transactions.get(transaction.userId) || [];
    userTransactions.unshift(transaction);
    this.transactions.set(transaction.userId, userTransactions);
    this.allTransactions.unshift(transaction);
  }

  getUserTransactions(userId: string): Transaction[] {
    return this.transactions.get(userId) || [];
  }

  getAllTransactions(): Transaction[] {
    return this.allTransactions;
  }

  updateTransaction(transactionId: string, updates: Partial<Transaction>): boolean {
    // Update in user transactions
    for (const [userId, userTransactions] of this.transactions.entries()) {
      const transactionIndex = userTransactions.findIndex(t => t.id === transactionId);
      if (transactionIndex !== -1) {
        userTransactions[transactionIndex] = { ...userTransactions[transactionIndex], ...updates };
        this.transactions.set(userId, userTransactions);
        
        // Update in all transactions
        const allTransactionIndex = this.allTransactions.findIndex(t => t.id === transactionId);
        if (allTransactionIndex !== -1) {
          this.allTransactions[allTransactionIndex] = { ...this.allTransactions[allTransactionIndex], ...updates };
        }
        return true;
      }
    }
    return false;
  }

  getTransactionById(transactionId: string): Transaction | undefined {
    return this.allTransactions.find(t => t.id === transactionId);
  }

  // VIP Package management
  addUserVipPackage(userVipPackage: UserVipPackage): void {
    const userPackages = this.userVipPackages.get(userVipPackage.userId) || [];
    userPackages.push(userVipPackage);
    this.userVipPackages.set(userVipPackage.userId, userPackages);
  }

  getUserVipPackages(userId: string): UserVipPackage[] {
    return this.userVipPackages.get(userId) || [];
  }

  updateUserVipPackage(userId: string, packageId: string, updates: Partial<UserVipPackage>): boolean {
    const userPackages = this.userVipPackages.get(userId) || [];
    const packageIndex = userPackages.findIndex(p => p.id === packageId);
    if (packageIndex !== -1) {
      userPackages[packageIndex] = { ...userPackages[packageIndex], ...updates };
      this.userVipPackages.set(userId, userPackages);
      return true;
    }
    return false;
  }
}

// Global storage instance
export const storage = new ServerStorage();

// Helper functions
export const generateReferralCode = (username: string): string => {
  return username.toUpperCase() + Math.random().toString(36).substr(2, 6);
};

export const generateToken = (userId: string): string => {
  return `token_${userId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

export const generateTransactionId = (type: string): string => {
  return `${type}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};
