import { useState } from 'react';
import { ChevronRight, Mail, CheckCircle, Sparkles } from 'lucide-react';

interface ForgotPasswordProps {
  onBack: () => void;
}

export function ForgotPassword({ onBack }: ForgotPasswordProps) {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white flex items-center justify-center p-4" dir="rtl">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl p-8 shadow-2xl text-center border-2 border-pink-100">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle className="w-12 h-12 text-white" />
              </div>
            </div>
            <h2 className="text-2xl mb-4 font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">تم إرسال الرابط!</h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني. يرجى التحقق من صندوق الوارد الخاص بك.
            </p>
            <button
              onClick={onBack}
              className="w-full bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-4 rounded-2xl hover:shadow-xl transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              العودة لتسجيل الدخول
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        <button
          onClick={onBack}
          className="mb-6 text-gray-700 hover:text-[#f702c6] flex items-center gap-2 transition-colors bg-white rounded-2xl px-4 py-2 shadow-md font-medium"
        >
          <ChevronRight className="w-5 h-5" />
          <span>رجوع</span>
        </button>

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-24 h-24 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-3xl flex items-center justify-center shadow-2xl p-3">
              <img 
                src="figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png"
                alt="BLC INVESTISSEMENT"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <h1 className="text-2xl mb-1 font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">استعادة كلمة المرور</h1>
          <p className="text-sm text-gray-600 font-medium flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#f702c6]" />
            BLC INVESTISSEMENT
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-pink-100">
          <p className="text-gray-600 mb-6 text-center">
            أدخل بريدك الإلكتروني وسنرسل لك رابطاً لإعادة تعيين كلمة المرور
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="example@blcinvestissement.shop"
                  required
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-4 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              إرسال رابط الاستعادة
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
