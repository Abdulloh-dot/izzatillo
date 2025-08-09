import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";
import { useState } from "react";

export default function MobileHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Mobile Header */}
      <header className="lg:hidden bg-white/90 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="flex justify-between items-center px-4 py-3">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-gray-900">Platform</span>
          </Link>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 text-gray-600 hover:text-gray-900"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="bg-white border-t border-gray-200 px-4 py-3 space-y-2">
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                🔑 Kirish
              </Link>
            </Button>
            <Button className="w-full justify-start bg-gradient-to-r from-blue-600 to-purple-600" asChild>
              <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                🚀 Ro'yxatdan O'tish
              </Link>
            </Button>
            <Button variant="outline" className="w-full justify-start" asChild>
              <Link to="/card-owner-login" onClick={() => setIsMenuOpen(false)}>
                💳 Karta Kabineti
              </Link>
            </Button>
          </div>
        )}
      </header>

      {/* Desktop Header */}
      <header className="hidden lg:block container mx-auto px-4 py-6">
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
    </>
  );
}
