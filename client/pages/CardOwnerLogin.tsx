import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { ApiResponse } from "@shared/api";
import { CreditCard, Eye, EyeOff, AlertCircle, CheckCircle } from "lucide-react";

interface CardOwnerLogin {
  cardNumber: string;
}

export default function CardOwnerLogin() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<CardOwnerLogin>({
    cardNumber: "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Validate card number format
    const cardNumberDigits = formData.cardNumber.replace(/\s/g, '');
    if (cardNumberDigits.length !== 16) {
      setError("Karta raqami 16 ta raqamdan iborat bo'lishi kerak");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("/api/card-owner/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cardNumber: cardNumberDigits
        }),
      });

      const result: ApiResponse = await response.json();

      if (result.success && result.data) {
        localStorage.setItem("cardOwnerToken", result.data.token);
        localStorage.setItem("cardOwner", JSON.stringify(result.data.cardOwner));
        navigate("/card-owner-dashboard");
      } else {
        setError(result.error || "Kirish muvaffaqiyatsiz");
      }
    } catch (err) {
      setError("Tarmoq xatosi. Qaytadan urinib ko'ring.");
    } finally {
      setLoading(false);
    }
  };

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '');
    const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted.slice(0, 19); // 16 digits + 3 spaces
  };

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setFormData(prev => ({ ...prev, cardNumber: formatted }));
  };


  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute -bottom-40 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl w-full">
          
          {/* Left Side - Information */}
          <div className="flex flex-col justify-center text-center lg:text-left">
            <div className="mb-8">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-full px-6 py-2 border border-blue-500/30 mb-6">
                <CreditCard className="w-5 h-5 text-blue-600" />
                <span className="text-sm font-medium text-blue-700">Karta Egasi Kabineti</span>
              </div>
              
              <h1 className="text-4xl lg:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent leading-tight">
                Kartangizga
                <br />
                Tushgan Pullarni
                <br />
                Kuzatib Turing
              </h1>
              
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Investitsiya platformasi orqali kartangizga tushayotgan barcha to'lovlarni real vaqtda kuzatib boring.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-gray-600">Real vaqtda to'lov kuzatuvi</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse animation-delay-1000"></div>
                  <span className="text-gray-600">Batafsil tranzaksiya tarixi</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse animation-delay-2000"></div>
                  <span className="text-gray-600">Oylik va kunlik hisobotlar</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-blue-600 mb-1">24/7</div>
                  <div className="text-gray-600 text-sm">Doimiy monitoring</div>
                </div>
                <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 border border-white/20">
                  <div className="text-2xl font-bold text-green-600 mb-1">100%</div>
                  <div className="text-gray-600 text-sm">Xavfsizlik</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Login Form */}
          <div className="flex items-center justify-center">
            <Card className="w-full max-w-md backdrop-blur-lg bg-white/90 border-white/20 shadow-2xl">
              <CardHeader className="text-center relative">
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                    <CreditCard className="w-8 h-8 text-white" />
                  </div>
                </div>
                <CardTitle className="text-2xl font-bold text-gray-900 mt-8">
                  Kartangizga Kirish
                </CardTitle>
                <CardDescription className="text-gray-600">
                  Karta raqami va PIN kodingizni kiriting
                </CardDescription>
              </CardHeader>

              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {error && (
                    <Alert className="border-red-200 bg-red-50">
                      <AlertCircle className="h-4 w-4 text-red-600" />
                      <AlertDescription className="text-red-700">{error}</AlertDescription>
                    </Alert>
                  )}
                  
                  <div className="space-y-2">
                    <Label htmlFor="cardNumber" className="text-gray-700 font-medium">
                      Karta Raqami
                    </Label>
                    <div className="relative">
                      <Input
                        id="cardNumber"
                        type="text"
                        value={formData.cardNumber}
                        onChange={handleCardNumberChange}
                        required
                        placeholder="1234 5678 9012 3456"
                        className="pl-12 text-lg tracking-widest font-mono"
                        maxLength={19}
                      />
                      <CreditCard className="absolute left-4 top-3 h-5 w-5 text-gray-400" />
                    </div>
                    <p className="text-xs text-gray-500">
                      16 raqamli karta raqamingizni kiriting
                    </p>
                  </div>

                  <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-4">
                    <div className="flex items-center space-x-2 mb-2">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <h4 className="font-semibold text-gray-800">Xavfsiz Kirish</h4>
                    </div>
                    <p className="text-sm text-gray-600">
                      Faqat karta raqami bilan xavfsiz kirishingiz mumkin. PIN kod talab qilinmaydi.
                    </p>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-3 rounded-xl text-lg font-semibold transform transition-all duration-300 hover:scale-105 shadow-lg" 
                    disabled={loading}
                  >
                    {loading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Tekshirilmoqda...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <CreditCard className="w-5 h-5" />
                        <span>Kabinetga Kirish</span>
                      </div>
                    )}
                  </Button>

                  <div className="text-center">
                    <p className="text-gray-600 text-sm">
                      Platformaga qaytish uchun{" "}
                      <Link 
                        to="/" 
                        className="font-medium text-blue-600 hover:text-blue-500 transition-colors"
                      >
                        bu yerni bosing
                      </Link>
                    </p>
                  </div>

                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <style>{`
        .animation-delay-1000 {
          animation-delay: 1s;
        }
        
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
