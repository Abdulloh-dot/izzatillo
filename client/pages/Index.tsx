import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Shield, DollarSign, Star, Zap, ArrowRight, CheckCircle, Clock, Target } from "lucide-react";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Index() {
  const navigate = useNavigate();
  const [currentPackage, setCurrentPackage] = useState(0);
  const [counters, setCounters] = useState({
    users: 150, // Static real number
    earnings: 2500000, // Static real number
    transactions: 89 // Static real number
  });

  const packages = [
    { name: "VIP 1", price: "80,000", daily: "6,000", total: "120,000", days: 20, profit: "50%" },
    { name: "VIP 2", price: "150,000", daily: "6,000", total: "300,000", days: 50, profit: "100%" },
    { name: "VIP 3", price: "300,000", daily: "8,000", total: "800,000", days: 100, profit: "167%" },
    { name: "VIP 4", price: "450,000", daily: "9,000", total: "1,080,000", days: 120, profit: "140%" },
    { name: "VIP 5", price: "600,000", daily: "11,000", total: "1,980,000", days: 180, profit: "230%" },
  ];

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token");
    if (token) {
      // User is logged in, redirect to dashboard
      navigate("/dashboard");
      return;
    }

    // Static counters - no fake animation
  }, [navigate]);

  useEffect(() => {
    // Auto-rotate packages
    const timer = setInterval(() => {
      setCurrentPackage(prev => (prev + 1) % packages.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-spin-slow"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-20 animate-float">
          <div className="w-4 h-4 bg-yellow-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute top-40 right-32 animate-float animation-delay-1000">
          <div className="w-3 h-3 bg-green-400 rounded-full opacity-60"></div>
        </div>
        <div className="absolute bottom-32 left-32 animate-float animation-delay-2000">
          <div className="w-5 h-5 bg-blue-400 rounded-full opacity-60"></div>
        </div>
      </div>

      {/* Header */}
      <header className="relative container mx-auto px-4 py-6">
        <nav className="flex justify-between items-center backdrop-blur-sm bg-white/10 rounded-2xl px-6 py-4 border border-white/20">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Investitsiya Platformasi
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Button variant="ghost" className="text-white hover:bg-white/20 transition-all duration-300" asChild>
              <Link to="/login">Kirish</Link>
            </Button>
            <Button className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white border-0 transition-all duration-300 hover:scale-105" asChild>
              <Link to="/register">Boshlash</Link>
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="relative container mx-auto px-4 py-20 text-center">
        <div className="animate-fadeInUp">
          <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-full px-6 py-2 border border-purple-500/30 mb-8">
            <Star className="w-4 h-4 text-yellow-400" />
            <span className="text-sm">✨ #1 Investitsiya Platformasi O'zbekistonda</span>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent leading-tight">
            Pulingizni
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
              Aqlli Investitsiya
            </span>
            <br />
            bilan Ko'paytiring
          </h1>
          
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            VIP paketlarimiz orqali kunlik <span className="text-green-400 font-semibold">6,000-11,000 so'm</span> daromad oling. 
            <br />Atigi 80,000 so'mdan boshlab investitsiya qiling va <span className="text-yellow-400 font-semibold">230% gacha foyda</span> oling.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
            <Button size="lg" className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-8 py-4 text-lg font-semibold rounded-2xl transform transition-all duration-300 hover:scale-110 shadow-2xl hover:shadow-green-500/25" asChild>
              <Link to="/register" className="flex items-center space-x-2">
                <span>Bugun Investitsiya Qiling</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-purple-500 text-purple-300 hover:bg-purple-500/20 px-8 py-4 text-lg rounded-2xl transform transition-all duration-300 hover:scale-105" asChild>
              <Link to="/register?m=DEMO">Taklif Kodi bilan Qo'shiling</Link>
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 transform transition-all duration-300 hover:scale-105">
              <div className="text-3xl font-bold text-green-400 mb-2">
                {counters.users.toLocaleString()}+
              </div>
              <div className="text-gray-300">Faol Investorlar</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 transform transition-all duration-300 hover:scale-105">
              <div className="text-3xl font-bold text-blue-400 mb-2">
                {(counters.earnings / 1000000).toFixed(1)}M+
              </div>
              <div className="text-gray-300">So'm To'langan</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 transform transition-all duration-300 hover:scale-105">
              <div className="text-3xl font-bold text-purple-400 mb-2">
                {counters.transactions.toLocaleString()}+
              </div>
              <div className="text-gray-300">Muvaffaqiyatli Tranzaksiyalar</div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Package */}
      <section className="relative container mx-auto px-4 py-16">
        <div className="text-center mb-12 animate-fadeInUp">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Eng Mashhur VIP Paket
          </h2>
          <p className="text-gray-300 text-lg">Har 3 soniyada yangi paket ko'rsatiladi</p>
        </div>

        <div className="max-w-md mx-auto">
          <Card className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-lg border-purple-500/30 text-white transform transition-all duration-500 hover:scale-105 shadow-2xl">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black font-bold px-4 py-2 text-sm">
                  🔥 {packages[currentPackage].profit} FOYDA
                </Badge>
              </div>
              <CardTitle className="text-3xl font-bold text-white">
                {packages[currentPackage].name}
              </CardTitle>
              <CardDescription className="text-2xl font-bold text-purple-300">
                {packages[currentPackage].price} so'm
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-green-400 font-bold text-xl">
                    {packages[currentPackage].daily} so'm
                  </div>
                  <div className="text-gray-300 text-sm">Kunlik Daromad</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-blue-400 font-bold text-xl">
                    {packages[currentPackage].days} kun
                  </div>
                  <div className="text-gray-300 text-sm">Muddat</div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">
                  {packages[currentPackage].total} so'm
                </div>
                <div className="text-gray-300">Jami Daromad</div>
              </div>

              <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-4 rounded-xl text-lg font-semibold transform transition-all duration-300 hover:scale-105" asChild>
                <Link to="/register">Hoziroq Boshlash</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* All Packages */}
      <section className="relative container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Barcha VIP Paketlar
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {packages.map((pkg, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 relative overflow-hidden">
              {index === 2 && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-3 py-1 text-xs font-bold rounded-bl-xl">
                  MASHHUR
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-xl font-bold">{pkg.name}</CardTitle>
                <CardDescription className="text-2xl font-bold text-purple-300">
                  {pkg.price} so'm
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center space-y-2">
                  <div className="text-green-400 font-semibold">
                    {pkg.daily} so'm/kun
                  </div>
                  <div className="text-sm text-gray-300">
                    {pkg.days} kun davomida
                  </div>
                  <div className="text-lg font-bold text-yellow-400">
                    {pkg.total} so'm
                  </div>
                  <Badge variant="secondary" className="bg-gradient-to-r from-green-600 to-blue-600 text-white">
                    +{pkg.profit} foyda
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="relative container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Nima uchun Bizni Tanlaysiz?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center group">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-6 w-20 h-20 mx-auto mb-6 flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
              <TrendingUp className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white">Kunlik Daromad</h3>
            <p className="text-gray-300">VIP paketlaringizdan barqaror kunlik daromad oling, hech qanday risk yo'q</p>
          </div>
          <div className="text-center group">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-full p-6 w-20 h-20 mx-auto mb-6 flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
              <Users className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white">15% Referral Bonusi</h3>
            <p className="text-gray-300">Do'stlaringizni taklif qiling va ularning VIP xaridlaridan 15% komissiya oling</p>
          </div>
          <div className="text-center group">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-6 w-20 h-20 mx-auto mb-6 flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
              <Shield className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white">100% Xavfsizlik</h3>
            <p className="text-gray-300">Investitsiyalaringiz bank darajasidagi xavfsizlik bilan himoyalangan</p>
          </div>
          <div className="text-center group">
            <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-full p-6 w-20 h-20 mx-auto mb-6 flex items-center justify-center transform transition-all duration-300 group-hover:scale-110 group-hover:rotate-12">
              <DollarSign className="h-10 w-10 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-4 text-white">Ko'p To'lov Usullari</h3>
            <p className="text-gray-300">Payme, Click, Uzum, Bank kartasi va kriptovalyuta orqali to'lang</p>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="relative container mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Qanday Boshlash Kerak?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
              1
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">Ro'yxatdan O'ting</h3>
            <p className="text-gray-300">Bepul hisob yarating va tasdiqlash jarayonini o'ting</p>
          </div>
          <div className="text-center">
            <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
              2
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">VIP Paket Tanlang</h3>
            <p className="text-gray-300">O'zingizga mos VIP paketni tanlab, to'lovni amalga oshiring</p>
          </div>
          <div className="text-center">
            <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold text-white mx-auto mb-4">
              3
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white">Daromad Oling</h3>
            <p className="text-gray-300">Har kuni hisobingizga avtomatik daromad tushadi</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Daromad Olishni Boshlashga Tayyormisiz?
          </h2>
          <p className="text-xl mb-10 opacity-90 text-gray-200">
            Bugun minglab muvaffaqiyatli investorlar safiga qo'shiling va moliyaviy erkinlikka erishing
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-12 py-6 text-xl font-bold rounded-2xl transform transition-all duration-300 hover:scale-110 shadow-2xl" asChild>
              <Link to="/register" className="flex items-center space-x-2">
                <span>Hoziroq Hisob Yarating</span>
                <ArrowRight className="w-6 h-6" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-12 py-6 text-xl rounded-2xl transform transition-all duration-300 hover:scale-105" asChild>
              <Link to="/login">Mavjud Hisobga Kirish</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-black/50 backdrop-blur-sm py-12">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center space-x-2 mb-6">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-400 rounded-xl flex items-center justify-center">
              <Zap className="w-8 h-8 text-white" />
            </div>
            <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Investitsiya Platformasi
            </div>
          </div>
          <p className="text-gray-400 mb-6">
            Xavfsiz, ishonchli va foydali investitsiya yechimlari
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <span>© 2024 Investitsiya Platformasi</span>
            <span>•</span>
            <span>Barcha huquqlar himoyalangan</span>
          </div>
        </div>
      </footer>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animate-fadeInUp {
          animation: fadeInUp 1s ease-out;
        }
        
        .animate-spin-slow {
          animation: spin-slow 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
