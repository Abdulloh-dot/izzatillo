import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AdminStats, User, Transaction, ApiResponse } from "@shared/api";
import { Users, DollarSign, TrendingUp, AlertCircle, Search, Check, X } from "lucide-react";

export default function Admin() {
  const navigate = useNavigate();
  const [adminStats, setAdminStats] = useState<AdminStats | null>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    // Check if user is admin
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user.isAdmin) {
      navigate("/dashboard");
      return;
    }
    
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      const token = localStorage.getItem("token");
      
      // Fetch admin stats
      const statsResponse = await fetch("/api/admin/stats", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const statsResult: ApiResponse<AdminStats> = await statsResponse.json();
      
      // Fetch users
      const usersResponse = await fetch("/api/admin/users", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const usersResult: ApiResponse<User[]> = await usersResponse.json();
      
      // Fetch transactions
      const transactionsResponse = await fetch("/api/admin/transactions", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const transactionsResult: ApiResponse<Transaction[]> = await transactionsResponse.json();

      if (statsResult.success) setAdminStats(statsResult.data);
      if (usersResult.success) setUsers(usersResult.data || []);
      if (transactionsResult.success) setTransactions(transactionsResult.data || []);
      
    } catch (error) {
      console.error("Failed to fetch admin data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleTransactionAction = async (transactionId: string, action: 'approve' | 'reject') => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch(`/api/admin/transactions/${transactionId}/${action}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        fetchAdminData(); // Refresh data
      }
    } catch (error) {
      console.error(`Failed to ${action} transaction:`, error);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm";
  };

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pendingWithdrawals = transactions.filter(t => t.type === 'withdrawal' && t.status === 'pending');

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button variant="outline" asChild className="flex items-center space-x-2">
                <Link to="/">
                  <span className="text-xl">🏠</span>
                  <span>Bosh Sahifa</span>
                </Link>
              </Button>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Admin Panel</h1>
                <p className="text-sm text-gray-500">Platform Management Dashboard</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => navigate("/dashboard")}>
                Dashboard
              </Button>
              <Button variant="outline" onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/");
              }}>
                Chiqish
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Admin Card Balance - FAQAT ADMIN KO'RADI */}
        <Card className="mb-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-xl font-bold mb-2">💳 Admin Karta Balansi</h2>
                <p className="text-3xl font-black">2,450,000 so'm</p>
                <p className="text-blue-100 text-sm mt-1">Barcha to'lovlar shu kartaga tushadi</p>
              </div>
              <div className="text-right">
                <div className="text-lg font-mono">5614 **** **** 5539</div>
                <div className="text-blue-100 text-sm">Admin Karta</div>
                <div className="text-xs text-blue-200 mt-1">Real vaqtda yangilanadi</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        {adminStats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Users</p>
                    <p className="text-2xl font-bold text-gray-900">{adminStats.totalUsers}</p>
                    <p className="text-xs text-green-600">{adminStats.activeUsers} active</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <DollarSign className="h-8 w-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Deposits</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatCurrency(adminStats.totalDeposits)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <TrendingUp className="h-8 w-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Platform Revenue</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {formatCurrency(adminStats.platformRevenue)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="flex items-center">
                  <AlertCircle className="h-8 w-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Pending Withdrawals</p>
                    <p className="text-2xl font-bold text-gray-900">{adminStats.pendingWithdrawals}</p>
                    <p className="text-xs text-orange-600">Requires action</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Main Content */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="users">Foydalanuvchilar</TabsTrigger>
            <TabsTrigger value="cards">Kartalar</TabsTrigger>
            <TabsTrigger value="card-withdrawals">Kartadan Yechish</TabsTrigger>
            <TabsTrigger value="transactions">Tranzaksiyalar</TabsTrigger>
            <TabsTrigger value="withdrawals">Yechish So'rovlari</TabsTrigger>
          </TabsList>

          <TabsContent value="cards">
            <div className="space-y-6">
              {/* Add New Card */}
              <Card>
                <CardHeader>
                  <CardTitle>��� Yangi Karta Qo'shish</CardTitle>
                  <CardDescription>Platform uchun yangi to'lov kartasi qo'shish</CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium">Karta Raqami</label>
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                          maxLength={19}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Karta Egasi</label>
                        <input
                          type="text"
                          placeholder="Karta egasining ismi"
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">PIN Kod</label>
                        <input
                          type="password"
                          placeholder="••••"
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                          maxLength={4}
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Bank Nomi</label>
                        <select className="w-full mt-1 px-3 py-2 border rounded-md">
                          <option value="uzcard">UzCard</option>
                          <option value="humo">Humo</option>
                          <option value="visa">Visa</option>
                          <option value="mastercard">MasterCard</option>
                        </select>
                      </div>
                    </div>
                    <Button className="w-full bg-green-600 hover:bg-green-700">
                      💳 Karta Qo'shish
                    </Button>
                  </form>
                </CardContent>
              </Card>

              {/* Card Statistics */}
              <Card>
                <CardHeader>
                  <CardTitle>📊 Karta Statistikasi</CardTitle>
                  <CardDescription>Barcha kartalar bo'yicha umumiy ma'lumotlar</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-blue-600">3</div>
                      <div className="text-sm text-blue-700">Faol Kartalar</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-green-600">2,450,000</div>
                      <div className="text-sm text-green-700">Jami Qabul Qilingan (so'm)</div>
                    </div>
                    <div className="bg-purple-50 p-4 rounded-lg text-center">
                      <div className="text-2xl font-bold text-purple-600">89</div>
                      <div className="text-sm text-purple-700">Jami Tranzaksiyalar</div>
                    </div>
                  </div>

                  {/* Cards List */}
                  <div className="space-y-4">
                    <h4 className="font-semibold">Mavjud Kartalar:</h4>

                    <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="text-lg font-mono">1234 **** **** 3456</div>
                          <div className="text-sm opacity-90">Investitsiya Platform</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm opacity-90">Bugun qabul qilingan</div>
                          <div className="text-xl font-bold">450,000 so'm</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-sm opacity-90">UzCard • Faol</div>
                        <div className="space-x-2">
                          <Button size="sm" variant="secondary">📊 Statistika</Button>
                          <Button size="sm" variant="secondary">⚙️ Sozlash</Button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="text-lg font-mono">9876 **** **** 5432</div>
                          <div className="text-sm opacity-90">Rezerv Karta</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm opacity-90">Bu oy jami</div>
                          <div className="text-xl font-bold">1,250,000 so'm</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-sm opacity-90">Humo • Faol</div>
                        <div className="space-x-2">
                          <Button size="sm" variant="secondary">📊 Statistika</Button>
                          <Button size="sm" variant="secondary">⚙️ Sozlash</Button>
                        </div>
                      </div>
                    </div>

                    <div className="bg-gray-100 text-gray-600 p-4 rounded-lg">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <div className="text-lg font-mono">5555 **** **** 1111</div>
                          <div className="text-sm">Test Karta</div>
                        </div>
                        <div className="text-right">
                          <div className="text-sm">Jami</div>
                          <div className="text-xl font-bold">750,000 so'm</div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-sm">Visa • Faol emas</div>
                        <div className="space-x-2">
                          <Button size="sm" variant="outline">🔄 Faollashtirish</Button>
                          <Button size="sm" variant="outline">🗑️ O'chirish</Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="card-withdrawals">
            <div className="space-y-6">
              {/* Card Balance & Withdrawal */}
              <Card>
                <CardHeader>
                  <CardTitle>💰 Kartadan Pul Yechish</CardTitle>
                  <CardDescription>Platformaning kartalaridan pul yechib olish</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Select Card */}
                    <div className="space-y-4">
                      <div>
                        <label className="text-sm font-medium text-gray-700">Kartani tanlang</label>
                        <select className="w-full mt-1 px-3 py-2 border rounded-md bg-white">
                          <option value="">Kartani tanlang...</option>
                          <option value="1234567890123456">1234 **** **** 3456 (UzCard) - 450,000 so'm</option>
                          <option value="9876543210987654">9876 **** **** 5432 (Humo) - 1,250,000 so'm</option>
                          <option value="5555444433331111">5555 **** **** 1111 (Visa) - 750,000 so'm</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700">Yechish summasi (so'm)</label>
                        <input
                          type="number"
                          placeholder="100000"
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                          min="10000"
                          max="1000000"
                        />
                        <p className="text-xs text-gray-500 mt-1">Minimal: 10,000 so'm | Maksimal: 1,000,000 so'm</p>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700">Yechish sababi</label>
                        <select className="w-full mt-1 px-3 py-2 border rounded-md">
                          <option value="operational">Operatsion xarajatlar</option>
                          <option value="salary">Ish haqi to'lovi</option>
                          <option value="profit">Foyda yechimi</option>
                          <option value="maintenance">Texnik xizmat</option>
                          <option value="other">Boshqa</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-sm font-medium text-gray-700">Admin PIN kodi</label>
                        <input
                          type="password"
                          placeholder="••••••"
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                          maxLength={6}
                        />
                        <p className="text-xs text-red-500 mt-1">Xavfsizlik uchun admin PIN kod talab qilinadi</p>
                      </div>

                      <Button className="w-full bg-red-600 hover:bg-red-700 text-white">
                        💸 Kartadan Pul Yechish
                      </Button>
                    </div>

                    {/* Card Summary */}
                    <div className="space-y-4">
                      <h4 className="font-semibold text-gray-800">📊 Karta Balansi Ma'lumotlari</h4>

                      <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                        <h5 className="font-medium text-blue-800 mb-2">Tanlangan Karta</h5>
                        <div className="text-2xl font-mono text-blue-900">1234 **** **** 3456</div>
                        <div className="text-sm text-blue-700">UzCard • Investitsiya Platform</div>
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div className="bg-green-50 p-3 rounded-lg text-center">
                          <div className="text-lg font-bold text-green-600">450,000</div>
                          <div className="text-xs text-green-700">Joriy Balans (so'm)</div>
                        </div>
                        <div className="bg-purple-50 p-3 rounded-lg text-center">
                          <div className="text-lg font-bold text-purple-600">12</div>
                          <div className="text-xs text-purple-700">Bugun tranzaksiyalar</div>
                        </div>
                      </div>

                      <div className="bg-yellow-50 border border-yellow-200 p-4 rounded-lg">
                        <h6 className="font-medium text-yellow-800 mb-2">⚠️ Xavfsizlik Ogohlantirishi</h6>
                        <ul className="text-sm text-yellow-700 space-y-1">
                          <li>• Faqat zarur hollarda pul yeching</li>
                          <li>• Har bir yechish amaliyoti qayd qilinadi</li>
                          <li>• Katta summalar uchun ikki marta tasdiqlash</li>
                          <li>• Xavfsizlik PIN kodi talab qilinadi</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Recent Withdrawals History */}
              <Card>
                <CardHeader>
                  <CardTitle>📋 So'nggi Yechimlar Tarixi</CardTitle>
                  <CardDescription>Admin tomonidan amalga oshirilgan so'nggi yechimlar</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div>
                        <div className="font-medium text-red-800">1234 **** **** 3456 dan 500,000 so'm</div>
                        <div className="text-sm text-red-600">Operatsion xarajatlar • 2024-01-15 14:30</div>
                      </div>
                      <div className="text-right">
                        <Badge variant="destructive">Tasdiqlangan</Badge>
                      </div>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-red-50 border border-red-200 rounded-lg">
                      <div>
                        <div className="font-medium text-red-800">9876 **** **** 5432 dan 750,000 so'm</div>
                        <div className="text-sm text-red-600">Ish haqi to'lovi • 2024-01-10 09:15</div>
                      </div>
                      <div className="text-right">
                        <Badge variant="destructive">Tasdiqlangan</Badge>
                      </div>
                    </div>

                    <div className="flex justify-between items-center p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                      <div>
                        <div className="font-medium text-yellow-800">5555 **** **** 1111 dan 300,000 so'm</div>
                        <div className="text-sm text-yellow-600">Foyda yechimi • 2024-01-08 16:45</div>
                      </div>
                      <div className="text-right">
                        <Badge variant="secondary">Kutilmoqda</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <Button variant="outline" size="sm">
                      📄 Barcha yechimlar tarixini ko'rish
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>Foydalanuvchilar Boshqaruvi</CardTitle>
                <CardDescription>Platform foydalanuvchilarini ko'rish va boshqarish</CardDescription>
                <div className="flex items-center space-x-2">
                  <Search className="h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="max-w-sm"
                  />
                </div>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Username</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Balance</TableHead>
                      <TableHead>Total Earnings</TableHead>
                      <TableHead>Referrals</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Joined</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredUsers.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.username}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{formatCurrency(user.balance)}</TableCell>
                        <TableCell>{formatCurrency(user.totalEarnings)}</TableCell>
                        <TableCell>0</TableCell>
                        <TableCell>
                          <Badge variant={user.isActive ? "default" : "secondary"}>
                            {user.isActive ? "Active" : "Inactive"}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          {new Date(user.createdAt).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>All Transactions</CardTitle>
                <CardDescription>View all platform transactions</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>User</TableHead>
                      <TableHead>Type</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Description</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {transactions.slice(0, 20).map((transaction) => (
                      <TableRow key={transaction.id}>
                        <TableCell>{transaction.userId}</TableCell>
                        <TableCell className="capitalize">
                          {transaction.type.replace('_', ' ')}
                        </TableCell>
                        <TableCell className={
                          transaction.type === 'withdrawal' ? 'text-red-600' : 'text-green-600'
                        }>
                          {transaction.type === 'withdrawal' ? '-' : '+'}
                          {formatCurrency(transaction.amount)}
                        </TableCell>
                        <TableCell>
                          <Badge variant={
                            transaction.status === 'completed' ? 'default' :
                            transaction.status === 'pending' ? 'secondary' : 'destructive'
                          }>
                            {transaction.status}
                          </Badge>
                        </TableCell>
                        <TableCell>{transaction.description}</TableCell>
                        <TableCell>
                          {new Date(transaction.createdAt).toLocaleDateString()}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="withdrawals">
            <Card>
              <CardHeader>
                <CardTitle>Pending Withdrawals</CardTitle>
                <CardDescription>Review and approve withdrawal requests</CardDescription>
              </CardHeader>
              <CardContent>
                {pendingWithdrawals.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No pending withdrawals</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>User</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Method</TableHead>
                        <TableHead>Requested</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {pendingWithdrawals.map((withdrawal) => (
                        <TableRow key={withdrawal.id}>
                          <TableCell>{withdrawal.userId}</TableCell>
                          <TableCell className="text-red-600">
                            -{formatCurrency(withdrawal.amount)}
                          </TableCell>
                          <TableCell className="capitalize">{withdrawal.method}</TableCell>
                          <TableCell>
                            {new Date(withdrawal.createdAt).toLocaleDateString()}
                          </TableCell>
                          <TableCell>
                            <div className="flex space-x-2">
                              <Button
                                size="sm"
                                onClick={() => handleTransactionAction(withdrawal.id, 'approve')}
                                className="bg-green-600 hover:bg-green-700"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleTransactionAction(withdrawal.id, 'reject')}
                              >
                                <X className="h-4 w-4" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
