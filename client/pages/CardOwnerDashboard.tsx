import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { ApiResponse, Transaction } from "@shared/api";
import { CreditCard, DollarSign, TrendingUp, Calendar, Clock, Users, AlertCircle } from "lucide-react";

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

export default function CardOwnerDashboard() {
  const navigate = useNavigate();
  const [cardOwnerData, setCardOwnerData] = useState<CardOwnerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedPeriod, setSelectedPeriod] = useState<'today' | 'week' | 'month'>('today');

  useEffect(() => {
    fetchCardOwnerData();
  }, []);

  const fetchCardOwnerData = async () => {
    try {
      const token = localStorage.getItem("cardOwnerToken");
      if (!token) {
        navigate("/card-owner-login");
        return;
      }

      const response = await fetch("/api/card-owner/dashboard", {
        headers: { Authorization: `Bearer ${token}` },
      });

      // Check if response is ok before trying to parse JSON
      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("cardOwnerToken");
          navigate("/card-owner-login");
          return;
        }
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // Clone response to avoid "body stream already read" error
      const responseClone = response.clone();

      let result: ApiResponse<CardOwnerData>;
      try {
        result = await response.json();
      } catch (jsonError) {
        console.error("JSON parse error:", jsonError);
        // Try with cloned response
        result = await responseClone.json();
      }

      if (result.success && result.data) {
        setCardOwnerData(result.data);
      } else {
        console.error("Card owner API error:", result.error);
        localStorage.removeItem("cardOwnerToken");
        navigate("/card-owner-login");
      }
    } catch (error) {
      console.error("Failed to fetch card owner data:", error);
      navigate("/card-owner-login");
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm";
  };

  const maskCardNumber = (cardNumber: string) => {
    return cardNumber.replace(/(\d{4})(\d{4})(\d{4})(\d{4})/, "$1 **** **** $4");
  };

  const logout = () => {
    localStorage.removeItem("cardOwnerToken");
    navigate("/card-owner-login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-indigo-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Kartangiz ma'lumotlari yuklanmoqda...</p>
        </div>
      </div>
    );
  }

  if (!cardOwnerData) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Karta Egasi Kabineti</h1>
                <p className="text-sm text-gray-500">{cardOwnerData.cardHolderName}</p>
              </div>
            </div>
            <Button variant="outline" onClick={logout}>Chiqish</Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Card Info */}
        <Card className="mb-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
          <CardContent className="p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold mb-2">
                  {maskCardNumber(cardOwnerData.cardNumber)}
                </h2>
                <p className="text-blue-100">{cardOwnerData.cardHolderName}</p>
                <p className="text-blue-100 text-sm mt-1">Investitsiya Platform Kartasi</p>
              </div>
              <div className="text-right">
                <p className="text-blue-100 text-sm">Jami qabul qilingan</p>
                <p className="text-3xl font-bold">{formatCurrency(cardOwnerData.totalReceived)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center">
                  <DollarSign className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-green-700">Bugun</p>
                  <p className="text-2xl font-bold text-green-900">
                    {formatCurrency(cardOwnerData.todayReceived)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-blue-700">Bu oy</p>
                  <p className="text-2xl font-bold text-blue-900">
                    {formatCurrency(cardOwnerData.monthlyReceived)}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-purple-700">O'sish</p>
                  <p className="text-2xl font-bold text-purple-900">
                    +{cardOwnerData.monthlyGrowth.toFixed(1)}%
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200">
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div className="ml-4">
                  <p className="text-sm font-medium text-orange-700">Tranzaksiyalar</p>
                  <p className="text-2xl font-bold text-orange-900">
                    {cardOwnerData.transactionCount}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Period Selector */}
        <div className="flex justify-center mb-6">
          <div className="flex bg-white rounded-lg p-1 shadow-sm border">
            {(['today', 'week', 'month'] as const).map((period) => (
              <button
                key={period}
                onClick={() => setSelectedPeriod(period)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  selectedPeriod === period
                    ? 'bg-blue-500 text-white shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                {period === 'today' && 'Bugun'}
                {period === 'week' && 'Bu hafta'}
                {period === 'month' && 'Bu oy'}
              </button>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              So'nggi Tranzaksiyalar
            </CardTitle>
            <CardDescription>
              Kartangizga tushgan so'nggi to'lovlar ro'yxati
            </CardDescription>
          </CardHeader>
          <CardContent>
            {cardOwnerData.recentTransactions.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">Hozircha tranzaksiyalar yo'q</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cardOwnerData.recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div>
                      <p className="font-medium text-gray-900">
                        {transaction.description}
                      </p>
                      <p className="text-sm text-gray-600">
                        {transaction.method && (
                          <span className="capitalize">{transaction.method}</span>
                        )}
                        {transaction.method && " • "}
                        {new Date(transaction.createdAt).toLocaleDateString('uz-UZ', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-green-600">
                        +{formatCurrency(transaction.amount)}
                      </p>
                      <Badge 
                        variant={
                          transaction.status === 'completed' ? 'default' :
                          transaction.status === 'pending' ? 'secondary' : 'destructive'
                        }
                      >
                        {transaction.status === 'completed' && 'Tasdiqlangan'}
                        {transaction.status === 'pending' && 'Kutilmoqda'}
                        {transaction.status === 'rejected' && 'Rad etilgan'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Monthly Progress */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Oylik Maqsad</CardTitle>
            <CardDescription>
              Bu oyda qabul qilingan to'lovlar miqdori
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span>Joriy: {formatCurrency(cardOwnerData.monthlyReceived)}</span>
                <span>Maqsad: {formatCurrency(5000000)}</span>
              </div>
              <Progress 
                value={(cardOwnerData.monthlyReceived / 5000000) * 100} 
                className="h-3"
              />
              <p className="text-sm text-gray-600">
                Maqsadgacha: {formatCurrency(Math.max(0, 5000000 - cardOwnerData.monthlyReceived))}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Tezkor Harakatlar</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" variant="outline">
                📊 Batafsil Hisobot
              </Button>
              <Button className="w-full" variant="outline">
                📧 Oylik Hisobot Email
              </Button>
              <Button className="w-full" variant="outline">
                ⚙️ Bildirishnoma Sozlamalari
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Yordam</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full" variant="outline" asChild>
                <Link to="/support">
                  🆘 Texnik Yordam
                </Link>
              </Button>
              <Button className="w-full" variant="outline">
                📞 Qo'ng'iroq Qilish
              </Button>
              <Button className="w-full" variant="outline">
                💬 Chat Yordam
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
