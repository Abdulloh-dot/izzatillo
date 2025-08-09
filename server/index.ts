import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import { registerUser, loginUser, verifyToken } from "./routes/auth";
import { getDashboardData, purchaseVipPackage } from "./routes/dashboard";
import {
  requireAdmin,
  getAdminStats,
  getAllUsers,
  getAllTransactions,
  approveTransaction,
  rejectTransaction,
  updateUserStatus
} from "./routes/admin";
import {
  createDepositRequest,
  createWithdrawalRequest,
  getTransactionHistory,
  getPaymentMethods,
  checkTransactionStatus,
  processEarnings
} from "./routes/payment";
import {
  cardOwnerLogin,
  getCardOwnerDashboard
} from "./routes/cardOwner";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Custom Izzatillo endpoint - redirect to main platform
  app.get("/izzatillo", (_req, res) => {
    res.redirect('/');
  });

  // Izzatillo dashboard direct access
  app.get("/izzatillo/dashboard", (_req, res) => {
    res.redirect('/dashboard');
  });

  // Izzatillo admin direct access
  app.get("/izzatillo/admin", (_req, res) => {
    res.redirect('/admin');
  });

  // Authentication routes
  app.post("/api/auth/register", registerUser);
  app.post("/api/auth/login", loginUser);

  // Protected routes
  app.get("/api/dashboard", verifyToken, getDashboardData);
  app.post("/api/vip/purchase", verifyToken, purchaseVipPackage);
  app.post("/api/purchase-vip", verifyToken, purchaseVipPackage); // Alternative endpoint

  // Payment routes
  app.post("/api/deposit", verifyToken, createDepositRequest);
  app.post("/api/withdraw", verifyToken, createWithdrawalRequest);
  app.get("/api/transactions", verifyToken, getTransactionHistory);
  app.get("/api/payment-methods", verifyToken, getPaymentMethods);
  app.get("/api/transaction/:transactionId", verifyToken, checkTransactionStatus);
  app.post("/api/process-earnings", verifyToken, processEarnings);

  // Card Owner routes
  app.post("/api/card-owner/login", cardOwnerLogin);
  app.get("/api/card-owner/dashboard", getCardOwnerDashboard);

  // Admin routes
  app.get("/api/admin/stats", verifyToken, requireAdmin, getAdminStats);
  app.get("/api/admin/users", verifyToken, requireAdmin, getAllUsers);
  app.get("/api/admin/transactions", verifyToken, requireAdmin, getAllTransactions);
  app.post("/api/admin/transactions/:transactionId/approve", verifyToken, requireAdmin, approveTransaction);
  app.post("/api/admin/transactions/:transactionId/reject", verifyToken, requireAdmin, rejectTransaction);
  app.put("/api/admin/users/:userId/status", verifyToken, requireAdmin, updateUserStatus);

  return app;
}
