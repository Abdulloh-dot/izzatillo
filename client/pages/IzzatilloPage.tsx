import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, Users, Shield, DollarSign, Star, Zap, ArrowRight, Crown } from "lucide-react";

export default function IzzatilloPage() {
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is authenticated
    const token = localStorage.getItem("token");
    if (token) {
      // User is logged in, redirect to dashboard
      navigate("/dashboard");
      return;
    }
  }, [navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
      {/* Custom Background for Izzatillo */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-yellow-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      {/* Header */}
      <nav className="relative z-10 flex justify-between items-center p-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <Crown className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Izzatillo</h1>
            <p className="text-sm text-purple-200">Investment Platform</p>
          </div>
        </div>
        <div className="flex space-x-4">
          <Button variant="outline" className="border-white/20 text-white hover:bg-white/10" onClick={() => navigate("/login")}>
            Kirish
          </Button>
          <Button className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600" onClick={() => navigate("/register")}>
            Boshlash
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <Badge className="mb-6 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-300 border-yellow-500/30">
            <Star className="w-4 h-4 mr-2" />
            #1 Investitsiya Platformasi Izzatillo Uchun
          </Badge>

          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            <span className="bg-gradient-to-r from-white via-yellow-200 to-orange-300 bg-clip-text text-transparent">
              Izzatillo
            </span>
            <br />
            <span className="bg-gradient-to-r from-yellow-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
              Investment
            </span>
            <br />
            <span className="text-white">
              Platform
            </span>
          </h1>

          <p className="text-xl md:text-2xl mb-8 text-purple-200 leading-relaxed max-w-3xl mx-auto">
            Professional investitsiya platformasi - kunlik 
            <span className="text-yellow-400 font-bold"> 6,000-11,000 so'm </span>
            daromad oling va 
            <span className="text-orange-400 font-bold"> 230% gacha foyda </span>
            qiling.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-lg px-8 py-4 h-auto"
              onClick={() => navigate("/register")}
            >
              <Zap className="w-5 h-5 mr-2" />
              Bugun Investitsiya Qiling
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 text-white hover:bg-white/10 text-lg px-8 py-4 h-auto"
              onClick={() => navigate("/login")}
            >
              Hisobga Kirish
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-yellow-400 mb-2">150+</div>
                <div className="text-purple-200">Faol Investorlar</div>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-orange-400 mb-2">2.5M+</div>
                <div className="text-purple-200">So'm To'langan</div>
              </CardContent>
            </Card>
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardContent className="p-6 text-center">
                <div className="text-3xl font-bold text-red-400 mb-2">89</div>
                <div className="text-purple-200">Muvaffaqiyatli</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Features Preview */}
      <div className="relative z-10 py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            Nega Izzatillo Platform?
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border-yellow-500/30 backdrop-blur-lg">
              <CardHeader>
                <TrendingUp className="w-12 h-12 text-yellow-400 mb-4" />
                <CardTitle className="text-white">Yuqori Daromad</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-purple-200">
                  Kunlik 6,000-11,000 so'm barqaror daromad
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-500/30 backdrop-blur-lg">
              <CardHeader>
                <Shield className="w-12 h-12 text-blue-400 mb-4" />
                <CardTitle className="text-white">Xavfsizlik</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-purple-200">
                  Professional himoya va SSL shifrlash
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-500/30 backdrop-blur-lg">
              <CardHeader>
                <DollarSign className="w-12 h-12 text-green-400 mb-4" />
                <CardTitle className="text-white">Oson To'lov</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-purple-200">
                  8 ta to'lov usuli - barcha banklar
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-pink-500/20 to-red-500/20 border-pink-500/30 backdrop-blur-lg">
              <CardHeader>
                <Users className="w-12 h-12 text-pink-400 mb-4" />
                <CardTitle className="text-white">Jamoa</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-purple-200">
                  Professional support 24/7
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="relative z-10 py-20 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Bugun Boshlang!
          </h2>
          <p className="text-xl text-purple-200 mb-8">
            Professional investitsiya platformasi sizni kutmoqda. Faqat bir click bilan boshla!
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-xl px-12 py-6 h-auto"
            onClick={() => navigate("/register")}
          >
            <Crown className="w-6 h-6 mr-3" />
            Izzatillo Platform ga Qo'shiling
            <ArrowRight className="w-6 h-6 ml-3" />
          </Button>
        </div>
      </div>

      <style>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
