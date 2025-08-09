import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { DashboardData, ApiResponse, UserVipPackage, VipPackage, Transaction } from "@shared/api";
import { Copy, DollarSign, Users, TrendingUp, History, Package, CreditCard } from "lucide-react";
import CardPaymentModal from "@/components/CardPaymentModal";

export default function Dashboard() {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPackage, setSelectedPackage] = useState<VipPackage | null>(null);
  const [showCardModal, setShowCardModal] = useState(false);
  const [paymentLoading, setPaymentLoading] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        navigate("/login");
        return;
      }

      const response = await fetch("/api/dashboard", {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
      });

      // Check if response is ok before trying to parse JSON
      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Clone response to avoid "body stream already read" error
      const responseClone = response.clone();

      let result: ApiResponse<DashboardData>;
      try {
        result = await response.json();
      } catch (jsonError) {
        console.error("JSON parse error:", jsonError);
        // Try with cloned response
        result = await responseClone.json();
      }

      if (result.success && result.data) {
        setDashboardData(result.data);
      } else {
        console.error("Dashboard API error:", result.error);
        if (result.error?.includes("token") || result.error?.includes("auth")) {
          localStorage.removeItem("token");
          navigate("/login");
        }
      }
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error);
      // Only navigate to login for auth errors
      if (error instanceof Error && (error.message.includes("401") || error.message.includes("auth"))) {
        localStorage.removeItem("token");
        navigate("/login");
      }
    } finally {
      setLoading(false);
    }
  };

  const copyReferralLink = () => {
    const link = `${window.location.origin}/#/register?m=${dashboardData?.user.referralCode}`;
    navigator.clipboard.writeText(link);
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm";
  };

  const handleVipPurchaseClick = (packageId: string) => {
    const vipPackage = dashboardData?.availablePackages.find(pkg => pkg.id === packageId);
    if (vipPackage) {
      setSelectedPackage(vipPackage);
      setShowCardModal(true);
    }
  };

  const handleCardPayment = async (cardData: any) => {
    if (!selectedPackage) return;

    setPaymentLoading(true);
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/vip/purchase", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          packageId: selectedPackage.id,
          cardData: cardData
        }),
      });

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const responseClone = response.clone();
      let result: ApiResponse;
      try {
        result = await response.json();
      } catch (jsonError) {
        console.error("JSON parse error:", jsonError);
        result = await responseClone.json();
      }

      if (result.success) {
        setShowCardModal(false);
        setSelectedPackage(null);
        setShowSuccess(true);
        await fetchDashboardData();

        // Success notification
        setTimeout(() => setShowSuccess(false), 3000);
      } else {
        alert(result.error || "To'lov muvaffaqiyatsiz. Karta ma'lumotlaringizni tekshiring.");
      }
    } catch (error) {
      console.error("VIP purchase error:", error);
      alert("To'lov xatosi. Internetingizni tekshiring va qaytadan urinib ko'ring.");
    } finally {
      setPaymentLoading(false);
    }
  };

  const handleDeposit = async (method: string) => {
    try {
      const amountInput = document.getElementById("depositAmount") as HTMLInputElement;
      const amount = parseInt(amountInput?.value || "0");

      if (!amount || amount < 80000) {
        alert("Minimal to'lov summasi: 80,000 so'm");
        return;
      }

      if (amount > 10000000) {
        alert("Maksimal to'lov summasi: 10,000,000 so'm");
        return;
      }

      const token = localStorage.getItem("token");
      const response = await fetch("/api/deposit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ amount, method }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      if (result.success) {
        alert(result.data.message || "To'lov so'rovi yuborildi!");
        amountInput.value = "";

        // Refresh after 6 seconds to show updated balance
        setTimeout(async () => {
          await fetchDashboardData();
        }, 6000);
      } else {
        alert(result.error || "To'lov muvaffaqiyatsiz");
      }
    } catch (error) {
      console.error("Deposit error:", error);
      alert("Tarmoq xatosi. Qaytadan urinib ko'ring.");
    }
  };

  const handleWithdrawal = async () => {
    try {
      const amountInput = document.getElementById("withdrawAmount") as HTMLInputElement;
      const methodSelect = document.getElementById("withdrawMethod") as HTMLSelectElement;

      const amount = parseInt(amountInput?.value || "0");
      const method = methodSelect?.value;

      if (!amount || amount < 50000) {
        alert("Minimal yechish summasi: 50,000 so'm");
        return;
      }

      if (amount > 500000) {
        alert("Maksimal yechish summasi: 500,000 so'm");
        return;
      }

      if (amount > dashboardData!.user.balance) {
        alert("Hisobingizda yetarli mablag' yo'q");
        return;
      }

      const token = localStorage.getItem("token");
      const response = await fetch("/api/withdraw", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ amount, method }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      if (result.success) {
        alert(result.data.message || "Yechish so'rovi yuborildi!");
        amountInput.value = "";
        await fetchDashboardData(); // Refresh to show updated balance
      } else {
        alert(result.error || "Yechish muvaffaqiyatsiz");
      }
    } catch (error) {
      console.error("Withdrawal error:", error);
      alert("Tarmoq xatosi. Qaytadan urinib ko'ring.");
    }
  };

  const simulateEarnings = async () => {
    try {
      const token = localStorage.getItem("token");
      const response = await fetch("/api/process-earnings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const result: ApiResponse = await response.json();

      if (result.success) {
        alert(result.data.message || "Kunlik daromad qo'shildi!");
        await fetchDashboardData(); // Refresh to show updated balance
      } else {
        alert(result.error || "Daromad hisoblashda xatolik");
      }
    } catch (error) {
      console.error("Earnings simulation error:", error);
      alert("Tarmoq xatosi. Qaytadan urinib ko'ring.");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50">
        <div className="text-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl">💎</span>
            </div>
          </div>
          <p className="mt-6 text-gray-600 text-lg font-medium">Dashboard yuklanmoqda...</p>
          <p className="mt-2 text-gray-500 text-sm">Iltimos kuting</p>
        </div>
      </div>
    );
  }

  if (!dashboardData) return null;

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
                <h1 className="text-xl font-semibold text-gray-900">Investitsiya Platformasi</h1>
                <p className="text-sm text-gray-500">Xush kelibsiz, {dashboardData.user.username}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" asChild>
                <Link to="/card-owner-login">📱 Karta Kabineti</Link>
              </Button>
              {dashboardData.user.isAdmin && (
                <Button variant="outline" asChild>
                  <Link to="/admin">👨‍💼 Admin Panel</Link>
                </Button>
              )}
              <Button variant="outline" onClick={logout}>Chiqish</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <DollarSign className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-green-700">Joriy Balans</p>
                  <p className="text-2xl font-bold text-green-900">
                    {formatCurrency(dashboardData.user.balance)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-blue-50 to-cyan-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <span className="text-2xl">🎁</span>
                <div className="ml-4">
                  <p className="text-sm font-medium text-blue-700">Kunlik Bonus</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {dashboardData.user.consecutiveLoginDays || 1}-kun
                  </p>
                  <p className="text-xs text-blue-600">Har kun 2,000 so'm</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <TrendingUp className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Jami Daromad</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(dashboardData.user.totalEarnings)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-purple-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Takliflar</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {dashboardData.referralStats.totalReferrals}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Package className="h-8 w-8 text-orange-600" />
                <div className="ml-4">
                  <p className="text-sm font-medium text-gray-600">Faol VIPlar</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {dashboardData.vipPackages.filter(pkg => pkg.isActive).length}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="packages" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="packages">VIP Paketlar</TabsTrigger>
            <TabsTrigger value="referrals">Takliflar</TabsTrigger>
            <TabsTrigger value="transactions">Tranzaksiyalar</TabsTrigger>
            <TabsTrigger value="deposit">To'lov/Yechish</TabsTrigger>
          </TabsList>

          <TabsContent value="packages" className="space-y-6">
            {/* Available Packages */}
            <Card>
              <CardHeader>
                <CardTitle>Available VIP Packages</CardTitle>
                <CardDescription>Choose a package to start earning daily income</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {dashboardData.availablePackages.map((pkg, index) => {
                    const gradients = [
                      'from-orange-400 to-red-500', // VIP 1 - Orange/Red
                      'from-purple-400 to-pink-500', // VIP 2 - Purple/Pink
                      'from-blue-400 to-cyan-500', // VIP 3 - Blue/Cyan
                      'from-green-400 to-emerald-500', // VIP 4 - Green
                      'from-yellow-400 to-orange-500' // VIP 5 - Gold
                    ];
                    const shadowColors = [
                      'shadow-orange-200', 'shadow-purple-200', 'shadow-blue-200', 'shadow-green-200', 'shadow-yellow-200'
                    ];
                    return (
                      <Card key={pkg.id} className={`relative overflow-hidden border-0 shadow-2xl ${shadowColors[index]} transform hover:scale-105 hover:shadow-3xl transition-all duration-500 hover:-translate-y-2`}>
                        <div className={`absolute inset-0 bg-gradient-to-br ${gradients[index]} opacity-10`}></div>
                        <CardHeader className="relative">
                          <CardTitle className="text-xl font-bold text-gray-800 mb-2">
                            {pkg.name}
                          </CardTitle>
                          <div className={`text-3xl font-black bg-gradient-to-r ${gradients[index]} bg-clip-text text-transparent`}>
                            {formatCurrency(pkg.price)}
                          </div>
                          {pkg.isUnlimited && (
                            <Badge className="absolute top-4 right-4 bg-green-500 text-white">♾ Cheksiz</Badge>
                          )}
                          {pkg.limitedPurchases && (
                            <Badge className="absolute top-4 right-4 bg-red-500 text-white">⚠️ {pkg.limitedPurchases}x</Badge>
                          )}
                        </CardHeader>
                        <CardContent className="relative space-y-4">
                          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-4 space-y-3">
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div className="flex items-center space-x-2">
                                <span className="text-xl">📆</span>
                                <div>
                                  <p className="text-gray-600">Muddati</p>
                                  <p className="font-bold text-gray-800">{pkg.duration} kun</p>
                                </div>
                              </div>
                              <div className="flex items-center space-x-2">
                                <span className="text-xl">💵</span>
                                <div>
                                  <p className="text-gray-600">Kunlik</p>
                                  <p className="font-bold text-green-600">{formatCurrency(pkg.dailyIncome)}</p>
                                </div>
                              </div>
                            </div>
                            <div className="text-center border-t pt-3">
                              <div className="flex items-center justify-center space-x-2">
                                <span className="text-2xl">💎</span>
                                <div>
                                  <p className="text-gray-600 text-sm">Umumiy daromad</p>
                                  <p className="font-black text-xl text-green-600">{formatCurrency(pkg.totalReturn)}</p>
                                </div>
                              </div>
                            </div>
                          </div>

                          <div className="text-xs text-gray-600 bg-gray-50 rounded-lg p-3">
                            {pkg.description}
                          </div>

                          <Button
                            className={`w-full h-14 text-lg font-bold bg-gradient-to-r ${gradients[index]} hover:opacity-90 transform hover:scale-105 transition-all duration-200 shadow-lg`}
                            onClick={() => handleVipPurchaseClick(pkg.id)}
                          >
                            <div className="flex items-center space-x-2">
                              <CreditCard className="w-5 h-5" />
                              <span>Kartadan To'lash</span>
                            </div>
                          </Button>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Active Packages */}
            <Card>
              <CardHeader>
                <CardTitle>My Active VIP Packages</CardTitle>
              </CardHeader>
              <CardContent>
                {dashboardData.vipPackages.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No active VIP packages</p>
                ) : (
                  <div className="space-y-4">
                    {dashboardData.vipPackages.map((userPkg) => (
                      <Card key={userPkg.id}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="font-semibold">{userPkg.package.name}</h3>
                              <p className="text-sm text-gray-600">
                                Days remaining: {userPkg.daysRemaining}
                              </p>
                            </div>
                            <Badge variant={userPkg.isActive ? "default" : "secondary"}>
                              {userPkg.isActive ? "Active" : "Completed"}
                            </Badge>
                          </div>
                          <div className="mt-4">
                            <div className="flex justify-between text-sm mb-2">
                              <span>Progress</span>
                              <span>{userPkg.package.duration - userPkg.daysRemaining}/{userPkg.package.duration} days</span>
                            </div>
                            <Progress 
                              value={((userPkg.package.duration - userPkg.daysRemaining) / userPkg.package.duration) * 100} 
                              className="h-2"
                            />
                          </div>
                          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <span className="text-gray-600">Total Earned:</span>
                              <p className="font-medium text-green-600">{formatCurrency(userPkg.totalEarned)}</p>
                            </div>
                            <div>
                              <span className="text-gray-600">Daily Income:</span>
                              <p className="font-medium">{formatCurrency(userPkg.package.dailyIncome)}</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="referrals">
            <Card>
              <CardHeader>
                <CardTitle>🎁 REFERRAL TIZIMI</CardTitle>
                <CardDescription>Do'stlaringizni taklif qiling va passiv daromadga ega bo'ling!</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Professional Referral System Explanation */}
                <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200">
                  <h3 className="font-bold text-lg text-gray-800 mb-4">📌 Daraja Tizimi:</h3>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-white font-bold">1</div>
                      <div>
                        <p className="font-semibold">🥇 1-daraja (bevosita taklif):</p>
                        <p className="text-sm text-gray-600">Siz taklif qilgan foydalanuvchining har bir sarmoyasidan <span className="font-bold text-green-600">5% daromad</span> olasiz.</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white font-bold">2</div>
                      <div>
                        <p className="font-semibold">🥈 2-daraja (do'stingizning taklif qilgani):</p>
                        <p className="text-sm text-gray-600">U orqali kelgan foydalanuvchidan <span className="font-bold text-blue-600">3% daromad</span> olasiz.</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-white font-bold">3</div>
                      <div>
                        <p className="font-semibold">🥉 3-daraja:</p>
                        <p className="text-sm text-gray-600">Ushbu darajadan foiz olinmaydi (0%).</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 p-3 bg-green-100 rounded-lg">
                    <p className="text-sm"><span className="font-bold">💡 Misol:</span> Siz do'stingizni taklif qildingiz – u 1,000,000 so'm sarmoya kiritdi. Siz avtomatik ravishda <span className="font-bold text-green-700">50,000 so'm (5%)</span> olasiz!</p>
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <h3 className="font-semibold mb-2">🔗 Sizning Referral Havolangiz</h3>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={`${window.location.origin}/#/register?m=${dashboardData.user.referralCode}`}
                      readOnly
                      className="flex-1 px-3 py-2 bg-white border rounded-md text-sm"
                    />
                    <Button size="sm" onClick={copyReferralLink}>
                      <Copy className="h-4 w-4" />
                    </Button>
                  </div>
                  <p className="text-xs text-gray-600 mt-2">✅ Har bir referal foyda avtomatik hisoblanadi va balansingizga tushadi</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">
                        {dashboardData.referralStats.totalReferrals}
                      </div>
                      <p className="text-sm text-gray-600">Total Referrals</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">
                        {dashboardData.referralStats.activeReferrals}
                      </div>
                      <p className="text-sm text-gray-600">Active Referrals</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {formatCurrency(dashboardData.referralStats.totalCommissions)}
                      </div>
                      <p className="text-sm text-gray-600">Total Commissions</p>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="transactions">
            <Card>
              <CardHeader>
                <CardTitle>Transaction History</CardTitle>
              </CardHeader>
              <CardContent>
                {dashboardData.recentTransactions.length === 0 ? (
                  <p className="text-gray-500 text-center py-8">No transactions yet</p>
                ) : (
                  <div className="space-y-4">
                    {dashboardData.recentTransactions.map((transaction) => (
                      <div key={transaction.id} className="flex justify-between items-center p-4 border rounded-lg">
                        <div>
                          <p className="font-medium capitalize">{transaction.type.replace('_', ' ')}</p>
                          <p className="text-sm text-gray-600">{transaction.description}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(transaction.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className={`font-medium ${
                            transaction.type === 'withdrawal' ? 'text-red-600' : 'text-green-600'
                          }`}>
                            {transaction.type === 'withdrawal' ? '-' : '+'}
                            {formatCurrency(transaction.amount)}
                          </p>
                          <Badge variant={
                            transaction.status === 'completed' ? 'default' :
                            transaction.status === 'pending' ? 'secondary' : 'destructive'
                          }>
                            {transaction.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="deposit">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CreditCard className="h-5 w-5" />
                    Hisobni To'ldirish
                  </CardTitle>
                  <CardDescription>Hisobingizga pul qo'shing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium">Summa (so'm)</label>
                      <input
                        type="number"
                        placeholder="100000"
                        min="10000"
                        className="w-full mt-1 px-3 py-2 border rounded-md"
                        id="depositAmount"
                      />
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-blue-50 border border-green-200 rounded-xl p-4 mb-4">
                    <h4 className="font-bold text-green-800 mb-3 flex items-center">
                      <span className="text-xl mr-2">💰</span>
                      PUL SOLISH QOIDALARI
                    </h4>
                    <div className="space-y-2 text-sm text-green-700">
                      <div className="flex items-center space-x-2">
                        <span className="text-green-500">•</span>
                        <span><strong>Minimal:</strong> 80,000 so'm</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-green-500">•</span>
                        <span><strong>Komissiya:</strong> 1%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-green-500">•</span>
                        <span><strong>Balansga avtomatik tushadi</strong></span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-green-500">•</span>
                        <span><strong>Vaqt:</strong> 30 daqiqadan 12 soatgacha</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-green-500">✅</span>
                        <span><strong>Rasmiy to'lov usullaridan foydalaning</strong></span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">🚫</span>
                        <span className="text-red-600"><strong>Soxta chek yuborish taqiqlanadi</strong></span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <Button
                      variant="outline"
                      className="h-16 flex-col bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200 hover:from-blue-100 hover:to-blue-200"
                      onClick={() => handleDeposit('humo')}
                    >
                      <span className="text-lg font-semibold text-blue-700">💳 Humo</span>
                      <span className="text-xs text-blue-600">1% fee</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col bg-gradient-to-r from-indigo-50 to-indigo-100 border-indigo-200 hover:from-indigo-100 hover:to-indigo-200"
                      onClick={() => handleDeposit('paypal')}
                    >
                      <span className="text-lg font-semibold text-indigo-700">🅿️ PayPal</span>
                      <span className="text-xs text-indigo-600">2.5% fee</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col bg-gradient-to-r from-green-50 to-green-100 border-green-200 hover:from-green-100 hover:to-green-200"
                      onClick={() => handleDeposit('agrobank')}
                    >
                      <span className="text-lg font-semibold text-green-700">🌾 Agrobank</span>
                      <span className="text-xs text-green-600">0.8% fee</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col bg-gradient-to-r from-purple-50 to-purple-100 border-purple-200 hover:from-purple-100 hover:to-purple-200"
                      onClick={() => handleDeposit('uzumbank')}
                    >
                      <span className="text-lg font-semibold text-purple-700">🍇 Uzum Bank</span>
                      <span className="text-xs text-purple-600">1% fee</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col bg-gradient-to-r from-orange-50 to-orange-100 border-orange-200 hover:from-orange-100 hover:to-orange-200"
                      onClick={() => handleDeposit('anorbank')}
                    >
                      <span className="text-lg font-semibold text-orange-700">🍎 Anor Bank</span>
                      <span className="text-xs text-orange-600">0.9% fee</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col bg-gradient-to-r from-cyan-50 to-cyan-100 border-cyan-200 hover:from-cyan-100 hover:to-cyan-200"
                      onClick={() => handleDeposit('payme')}
                    >
                      <span className="text-lg font-semibold text-cyan-700">💰 Payme</span>
                      <span className="text-xs text-cyan-600">1% fee</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col bg-gradient-to-r from-teal-50 to-teal-100 border-teal-200 hover:from-teal-100 hover:to-teal-200"
                      onClick={() => handleDeposit('click')}
                    >
                      <span className="text-lg font-semibold text-teal-700">📱 Click</span>
                      <span className="text-xs text-teal-600">1.5% fee</span>
                    </Button>
                    <Button
                      variant="outline"
                      className="h-16 flex-col bg-gradient-to-r from-pink-50 to-pink-100 border-pink-200 hover:from-pink-100 hover:to-pink-200"
                      onClick={() => handleDeposit('uzum')}
                    >
                      <span className="text-lg font-semibold text-pink-700">🛒 Uzum Pay</span>
                      <span className="text-xs text-pink-600">2% fee</span>
                    </Button>
                  </div>

                  <div className="mt-4 bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-4">
                    <h4 className="font-bold text-purple-800 mb-2 flex items-center">
                      <span className="text-xl mr-2">🎁</span>
                      Kunlik Bonuslar
                    </h4>
                    <div className="text-sm text-purple-700 space-y-1">
                      <p>• Har kuni birinchi kirganingizda 2,000 so'm bonus olasiz</p>
                      <p>• VIP paketlaringiz avtomatik kunlik daromad beradi</p>
                      <p>• Bonuslar avtomatik hisobingizga qo'shiladi</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Pul Yechish</CardTitle>
                  <CardDescription>Daromadingizni yechib oling</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium">Yechish summasi (so'm)</label>
                      <input
                        type="number"
                        placeholder="50000"
                        min="50000"
                        max={dashboardData.user.balance}
                        className="w-full mt-1 px-3 py-2 border rounded-md"
                        id="withdrawAmount"
                      />
                    </div>

                    <div>
                      <label className="text-sm font-medium">Yechish usuli</label>
                      <select
                        className="w-full mt-1 px-3 py-2 border rounded-md"
                        id="withdrawMethod"
                      >
                        <option value="humo">💳 Humo Card (8% fee)</option>
                        <option value="paypal">🅿️ PayPal (8% fee)</option>
                        <option value="agrobank">🌾 Agrobank (8% fee)</option>
                        <option value="uzumbank">🍇 Uzum Bank (8% fee)</option>
                        <option value="anorbank">🍎 Anor Bank (8% fee)</option>
                        <option value="payme">💰 Payme (8% fee)</option>
                        <option value="click">📱 Click (8% fee)</option>
                        <option value="uzum">🛒 Uzum Pay (8% fee)</option>
                      </select>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-200 rounded-xl p-4 space-y-3">
                    <h4 className="font-bold text-red-800 mb-3 flex items-center">
                      <span className="text-xl mr-2">💵</span>
                      PUL YECHISH QOIDALARI
                    </h4>
                    <div className="space-y-2 text-sm text-red-700">
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">•</span>
                        <span><strong>Minimal:</strong> 50,000 so'm</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">•</span>
                        <span><strong>Maksimal:</strong> 500,000 so'm</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">•</span>
                        <span><strong>Komissiya:</strong> 8%</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">•</span>
                        <span><strong>Yechish kunlari:</strong> Dushanba–Payshanba</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">•</span>
                        <span><strong>Soat:</strong> 11:00–16:00</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">•</span>
                        <span><strong>To'lov vaqti:</strong> 1–72 soat</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-yellow-500">⚠️</span>
                        <span><strong>Bank yuklamasiga qarab kechikishi mumkin</strong></span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-red-500">🚫</span>
                        <span className="text-red-600"><strong>Firibgarlik holatida akkaunt bloklanadi</strong></span>
                      </div>
                    </div>
                    <div className="bg-white rounded-lg p-3 border-l-4 border-blue-500">
                      <p className="font-bold text-blue-600 flex items-center">
                        <span className="text-xl mr-2">💰</span>
                        Mavjud balans: {formatCurrency(dashboardData.user.balance)}
                      </p>
                    </div>
                  </div>

                  <Button
                    className="w-full"
                    disabled={dashboardData.user.balance < 50000}
                    onClick={handleWithdrawal}
                  >
                    {dashboardData.user.balance < 50000 ? 'Yetarli Balans Yo\'q' : 'Yechish So\'rovi'}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Success Notification */}
      {showSuccess && (
        <div className="fixed top-4 right-4 z-50 animate-bounce">
          <div className="bg-green-500 text-white px-6 py-4 rounded-lg shadow-2xl flex items-center space-x-3">
            <span className="text-2xl">🎉</span>
            <div>
              <h4 className="font-bold">Muvaffaqiyatli!</h4>
              <p className="text-sm">VIP paket sotib olindi</p>
            </div>
          </div>
        </div>
      )}

      {/* Card Payment Modal */}
      {selectedPackage && (
        <CardPaymentModal
          isOpen={showCardModal}
          onClose={() => {
            setShowCardModal(false);
            setSelectedPackage(null);
          }}
          onConfirm={handleCardPayment}
          packageName={selectedPackage.name}
          packagePrice={selectedPackage.price}
          loading={paymentLoading}
        />
      )}
    </div>
  );
}
