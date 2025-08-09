import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState, useEffect } from "react";

export default function MobileVipPackages() {
  const [currentPackage, setCurrentPackage] = useState(0);

  const packages = [
    { name: "VIP 1", price: "80,000", daily: "6,000", total: "120,000", days: 20, profit: "50%" },
    { name: "VIP 2", price: "150,000", daily: "6,000", total: "300,000", days: 50, profit: "100%" },
    { name: "VIP 3", price: "300,000", daily: "8,000", total: "800,000", days: 100, profit: "167%" },
    { name: "VIP 4", price: "450,000", daily: "9,000", total: "1,080,000", days: 120, profit: "140%" },
    { name: "VIP 5", price: "600,000", daily: "11,000", total: "1,980,000", days: 180, profit: "230%" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPackage(prev => (prev + 1) % packages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {/* Featured Package - Mobile */}
      <section className="container mx-auto px-4 py-8 sm:py-16">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Eng Mashhur VIP Paket
          </h2>
          <p className="text-gray-300 text-sm sm:text-lg">Har 3 soniyada yangi paket ko'rsatiladi</p>
        </div>

        <div className="max-w-sm mx-auto mb-8">
          <Card className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 backdrop-blur-lg border-purple-500/30 text-white transform transition-all duration-500 hover:scale-105 shadow-2xl">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black font-bold px-3 py-1 text-xs">
                  🔥 {packages[currentPackage].profit} FOYDA
                </Badge>
              </div>
              <CardTitle className="text-2xl font-bold text-white">
                {packages[currentPackage].name}
              </CardTitle>
              <CardDescription className="text-xl font-bold text-purple-300">
                {packages[currentPackage].price} so'm
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-white/10 rounded-xl p-3">
                  <div className="text-green-400 font-bold text-lg">
                    {packages[currentPackage].daily} so'm
                  </div>
                  <div className="text-gray-300 text-xs">Kunlik Daromad</div>
                </div>
                <div className="bg-white/10 rounded-xl p-3">
                  <div className="text-blue-400 font-bold text-lg">
                    {packages[currentPackage].days} kun
                  </div>
                  <div className="text-gray-300 text-xs">Muddat</div>
                </div>
              </div>
              
              <div className="text-center">
                <div className="text-2xl font-bold text-yellow-400 mb-1">
                  {packages[currentPackage].total} so'm
                </div>
                <div className="text-gray-300 text-sm">Jami Daromad</div>
              </div>

              <Button className="w-full bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700 text-white py-3 rounded-xl text-base font-semibold transform transition-all duration-300 hover:scale-105" asChild>
                <Link to="/register">Hoziroq Boshlash</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Package Indicators */}
        <div className="flex justify-center space-x-2 mb-8">
          {packages.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                index === currentPackage ? 'bg-purple-400 w-6' : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
      </section>

      {/* All Packages - Mobile Swipeable */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
          Barcha VIP Paketlar
        </h2>
        
        {/* Mobile Horizontal Scroll */}
        <div className="sm:hidden overflow-x-auto pb-4">
          <div className="flex space-x-4 w-max">
            {packages.map((pkg, index) => (
              <Card key={index} className="w-64 bg-white/10 backdrop-blur-sm border border-white/20 text-white flex-shrink-0">
                {index === 2 && (
                  <div className="bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-3 py-1 text-xs font-bold text-center">
                    MASHHUR
                  </div>
                )}
                <CardHeader className="text-center pb-3">
                  <CardTitle className="text-lg font-bold">{pkg.name}</CardTitle>
                  <CardDescription className="text-xl font-bold text-purple-300">
                    {pkg.price} so'm
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="text-center space-y-2">
                    <div className="text-green-400 font-semibold text-sm">
                      {pkg.daily} so'm/kun
                    </div>
                    <div className="text-xs text-gray-300">
                      {pkg.days} kun davomida
                    </div>
                    <div className="text-base font-bold text-yellow-400">
                      {pkg.total} so'm
                    </div>
                    <Badge variant="secondary" className="bg-gradient-to-r from-green-600 to-blue-600 text-white text-xs">
                      +{pkg.profit} foyda
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Desktop Grid */}
        <div className="hidden sm:grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {packages.map((pkg, index) => (
            <Card key={index} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 relative overflow-hidden">
              {index === 2 && (
                <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-black px-2 py-1 text-xs font-bold rounded-bl-xl">
                  MASHHUR
                </div>
              )}
              <CardHeader className="text-center">
                <CardTitle className="text-lg font-bold">{pkg.name}</CardTitle>
                <CardDescription className="text-xl font-bold text-purple-300">
                  {pkg.price} so'm
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="text-center space-y-2">
                  <div className="text-green-400 font-semibold text-sm">
                    {pkg.daily} so'm/kun
                  </div>
                  <div className="text-xs text-gray-300">
                    {pkg.days} kun davomida
                  </div>
                  <div className="text-base font-bold text-yellow-400">
                    {pkg.total} so'm
                  </div>
                  <Badge variant="secondary" className="bg-gradient-to-r from-green-600 to-blue-600 text-white text-xs">
                    +{pkg.profit} foyda
                  </Badge>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </>
  );
}
