import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CreditCard, Lock, CheckCircle, X } from "lucide-react";

interface CardPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (cardData: CardData) => void;
  packageName: string;
  packagePrice: number;
  loading?: boolean;
}

interface CardData {
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  cardHolderName: string;
}

export default function CardPaymentModal({ 
  isOpen, 
  onClose, 
  onConfirm, 
  packageName, 
  packagePrice,
  loading = false 
}: CardPaymentModalProps) {
  const [cardData, setCardData] = useState<CardData>({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardHolderName: ""
  });
  const [errors, setErrors] = useState<string[]>([]);

  if (!isOpen) return null;

  const formatCardNumber = (value: string) => {
    const digits = value.replace(/\D/g, '');
    const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    return formatted.slice(0, 19); // 16 digits + 3 spaces
  };

  const formatExpiryDate = (value: string) => {
    const digits = value.replace(/\D/g, '');
    if (digits.length >= 2) {
      return digits.slice(0, 2) + '/' + digits.slice(2, 4);
    }
    return digits;
  };

  const validateCard = (): boolean => {
    const newErrors: string[] = [];

    if (cardData.cardNumber.replace(/\s/g, '').length !== 16) {
      newErrors.push("Karta raqami 16 ta raqamdan iborat bo'lishi kerak");
    }

    if (cardData.expiryDate.length !== 5) {
      newErrors.push("Amal qilish muddati MM/YY formatida bo'lishi kerak");
    }

    if (cardData.cvv.length !== 3) {
      newErrors.push("CVV 3 ta raqamdan iborat bo'lishi kerak");
    }

    if (!cardData.cardHolderName.trim()) {
      newErrors.push("Karta egasining ismini kiriting");
    }

    setErrors(newErrors);
    return newErrors.length === 0;
  };

  const handleSubmit = () => {
    if (validateCard()) {
      onConfirm(cardData);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("uz-UZ").format(amount) + " so'm";
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-md bg-white shadow-2xl">
        <CardHeader className="relative">
          <div className="absolute right-4 top-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              disabled={loading}
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
          <div className="flex items-center space-x-2 mb-2">
            <CreditCard className="w-6 h-6 text-blue-600" />
            <CardTitle className="text-xl">To'lov Ma'lumotlari</CardTitle>
          </div>
          <CardDescription>
            <div className="bg-blue-50 p-3 rounded-lg">
              <p><strong>Paket:</strong> {packageName}</p>
              <p><strong>Summa:</strong> {formatCurrency(packagePrice)}</p>
            </div>
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {errors.length > 0 && (
            <Alert className="border-red-200 bg-red-50">
              <AlertDescription>
                <ul className="text-red-700 text-sm space-y-1">
                  {errors.map((error, index) => (
                    <li key={index}>• {error}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          )}

          <div className="space-y-4">
            <div>
              <Label htmlFor="cardNumber">Karta Raqami</Label>
              <div className="relative">
                <Input
                  id="cardNumber"
                  type="text"
                  value={cardData.cardNumber}
                  onChange={(e) => setCardData(prev => ({ 
                    ...prev, 
                    cardNumber: formatCardNumber(e.target.value) 
                  }))}
                  placeholder="1234 5678 9012 3456"
                  className="pl-10 font-mono text-lg tracking-wider"
                  maxLength={19}
                  disabled={loading}
                />
                <CreditCard className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="expiryDate">Amal Qilish Muddati</Label>
                <Input
                  id="expiryDate"
                  type="text"
                  value={cardData.expiryDate}
                  onChange={(e) => setCardData(prev => ({ 
                    ...prev, 
                    expiryDate: formatExpiryDate(e.target.value) 
                  }))}
                  placeholder="MM/YY"
                  className="font-mono text-center"
                  maxLength={5}
                  disabled={loading}
                />
              </div>
              <div>
                <Label htmlFor="cvv">CVV</Label>
                <Input
                  id="cvv"
                  type="text"
                  value={cardData.cvv}
                  onChange={(e) => setCardData(prev => ({ 
                    ...prev, 
                    cvv: e.target.value.replace(/\D/g, '').slice(0, 3) 
                  }))}
                  placeholder="123"
                  className="font-mono text-center"
                  maxLength={3}
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <Label htmlFor="cardHolderName">Karta Egasining Ismi</Label>
              <Input
                id="cardHolderName"
                type="text"
                value={cardData.cardHolderName}
                onChange={(e) => setCardData(prev => ({ 
                  ...prev, 
                  cardHolderName: e.target.value.toUpperCase() 
                }))}
                placeholder="JOHN SMITH"
                className="uppercase"
                disabled={loading}
              />
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-2">
              <Lock className="w-4 h-4 text-green-600" />
              <span className="text-sm font-medium text-green-800">Xavfsiz To'lov</span>
            </div>
            <p className="text-xs text-green-700">
              Sizning karta ma'lumotlaringiz 256-bit SSL shifrlash bilan himoyalangan.
            </p>
          </div>

          <div className="flex space-x-3">
            <Button
              variant="outline"
              onClick={onClose}
              className="flex-1"
              disabled={loading}
            >
              Bekor Qilish
            </Button>
            <Button
              onClick={handleSubmit}
              className="flex-1 bg-green-600 hover:bg-green-700"
              disabled={loading}
            >
              {loading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Tekshirilmoqda...</span>
                </div>
              ) : (
                <div className="flex items-center space-x-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>To'lash</span>
                </div>
              )}
            </Button>
          </div>

          <p className="text-xs text-gray-500 text-center">
            To'lash tugmasini bosish orqali siz{" "}
            <a href="#" className="text-blue-600 underline">Foydalanish shartlari</a>{" "}
            va{" "}
            <a href="#" className="text-blue-600 underline">Maxfiylik siyosati</a>{" "}
            bilan rozilik bildirasiz.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
