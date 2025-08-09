import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { TrendingUp, Users, Shield, DollarSign, ArrowRight } from "lucide-react";
import MobileHeader from "@/components/MobileHeader";
import MobileHero from "@/components/MobileHero";
import MobileVipPackages from "@/components/MobileVipPackages";

export default function MobileIndex() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-800 text-white overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
      </div>

      <div className="relative">
        <MobileHeader />
        <MobileHero />
        <MobileVipPackages />

        {/* Mobile Features */}
        <section className="container mx-auto px-4 py-8 sm:py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Nima uchun Bizni Tanlaysiz?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-white">Kunlik Daromad</h3>
              <p className="text-gray-300 text-sm">VIP paketlaringizdan barqaror kunlik daromad oling</p>
            </div>
            
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="bg-gradient-to-r from-green-600 to-blue-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-white">5% Referral</h3>
              <p className="text-gray-300 text-sm">Do'stlaringizni taklif qiling va 5% bonus oling</p>
            </div>
            
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="bg-gradient-to-r from-purple-600 to-pink-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <Shield className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-white">100% Xavfsiz</h3>
              <p className="text-gray-300 text-sm">Bank darajasidagi xavfsizlik bilan himoyalangan</p>
            </div>
            
            <div className="text-center bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
              <div className="bg-gradient-to-r from-yellow-600 to-orange-600 rounded-full p-4 w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <DollarSign className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3 text-white">Ko'p To'lov</h3>
              <p className="text-gray-300 text-sm">Payme, Click, Uzum, Crypto to'lov usullari</p>
            </div>
          </div>
        </section>

        {/* Mobile CTA Section */}
        <section className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 backdrop-blur-sm py-12 sm:py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-2xl sm:text-4xl font-bold mb-4 text-white">
              Bugun Daromad Olishni Boshlang!
            </h2>
            <p className="text-lg sm:text-xl mb-8 opacity-90 text-gray-200 max-w-2xl mx-auto">
              Minglab muvaffaqiyatli investorlar safiga qo'shiling
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <Button size="lg" className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-8 py-4 text-lg font-bold rounded-2xl transform transition-all duration-300 hover:scale-105 shadow-2xl" asChild>
                <Link to="/register" className="flex items-center justify-center space-x-2">
                  <span>Hoziroq Boshlash</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Mobile Footer */}
        <footer className="bg-black/50 backdrop-blur-sm py-8">
          <div className="container mx-auto px-4 text-center">
            <div className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-4">
              Investitsiya Platformasi
            </div>
            <p className="text-gray-400 text-sm mb-6">
              Xavfsiz, ishonchli va foydali investitsiya yechimlari
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-2 sm:space-y-0 sm:space-x-6 text-xs text-gray-400">
              <span>© 2024 Investitsiya Platformasi</span>
              <span className="hidden sm:inline">•</span>
              <span>Barcha huquqlar himoyalangan</span>
            </div>

            {/* Quick Access Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row gap-2 justify-center">
              <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10" asChild>
                <Link to="/card-owner-login">💳 Karta Kabineti</Link>
              </Button>
              <Button variant="outline" size="sm" className="text-white border-white/20 hover:bg-white/10" asChild>
                <Link to="/login">👨‍💼 Admin Panel</Link>
              </Button>
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
