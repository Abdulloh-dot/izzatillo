import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

export default function MobileHero() {
  return (
    <section className="container mx-auto px-4 py-8 sm:py-16 text-center">
      {/* Mobile Badge */}
      <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-600/20 to-pink-600/20 backdrop-blur-sm rounded-full px-4 py-2 border border-purple-500/30 mb-6">
        <Star className="w-4 h-4 text-yellow-400" />
        <span className="text-xs sm:text-sm font-medium">✨ #1 Investitsiya Platformasi</span>
      </div>
      
      {/* Mobile Title */}
      <h1 className="text-3xl sm:text-4xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent leading-tight">
        Pulingizni
        <br />
        <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-400 bg-clip-text text-transparent">
          Ko'paytiring
        </span>
      </h1>
      
      {/* Mobile Description */}
      <p className="text-base sm:text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed px-4">
        VIP paketlarimiz orqali kunlik <span className="text-green-400 font-semibold">6,000-11,000 so'm</span> daromad oling.
        <br className="hidden sm:block" />
        <span className="text-yellow-400 font-semibold">230% gacha foyda</span> bilan investitsiya qiling.
      </p>
      
      {/* Mobile CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8 px-4">
        <Button 
          size="lg" 
          className="w-full sm:w-auto bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 text-white px-6 py-4 text-lg font-semibold rounded-2xl transform transition-all duration-300 hover:scale-105 shadow-2xl" 
          asChild
        >
          <Link to="/register" className="flex items-center justify-center space-x-2">
            <span>Investitsiya Qiling</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </Button>
        <Button 
          size="lg" 
          variant="outline" 
          className="w-full sm:w-auto border-2 border-purple-500 text-purple-300 hover:bg-purple-500/20 px-6 py-4 text-lg rounded-2xl transform transition-all duration-300 hover:scale-105" 
          asChild
        >
          <Link to="/register?m=DEMO">Taklif Kodi bilan</Link>
        </Button>
      </div>

      {/* Mobile Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto px-4">
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 transform transition-all duration-300 hover:scale-105">
          <div className="text-2xl sm:text-3xl font-bold text-green-400 mb-1">1500+</div>
          <div className="text-gray-300 text-sm">Faol Investorlar</div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 transform transition-all duration-300 hover:scale-105">
          <div className="text-2xl sm:text-3xl font-bold text-blue-400 mb-1">25M+</div>
          <div className="text-gray-300 text-sm">So'm To'langan</div>
        </div>
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 border border-white/20 transform transition-all duration-300 hover:scale-105">
          <div className="text-2xl sm:text-3xl font-bold text-purple-400 mb-1">5000+</div>
          <div className="text-gray-300 text-sm">Tranzaksiyalar</div>
        </div>
      </div>
    </section>
  );
}
