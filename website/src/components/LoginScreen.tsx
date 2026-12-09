import { useState } from 'react';
import { User } from '../App';
import { Mail, Lock, Eye, EyeOff, AlertCircle, Sparkles } from 'lucide-react';
import logoImage from 'figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png';

interface LoginScreenProps {
  onLogin: (user: User) => void;
  onForgotPassword: () => void;
  onSignUp: () => void;
  onPrivacy?: () => void;
  onTerms?: () => void;
}

export function LoginScreen({ onLogin, onForgotPassword, onSignUp, onPrivacy, onTerms }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  // بيانات الحساب التجريبي
  const DEMO_EMAIL = 'demo@blcinvestissement.shop';
  const DEMO_PASSWORD = '123456';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!email || !password) {
      setError('يرجى إدخال البريد الإلكتروني وكلمة المرور');
      return;
    }

    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const user: User = {
        name: 'مستخدم تجريبي',
        email: DEMO_EMAIL,
        photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
      };
      onLogin(user);
    } else {
      setError('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-6">
            <div className="w-28 h-28 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform overflow-hidden p-3">
              <img 
                src={logoImage}
                alt="BLC INVESTISSEMENT"
                className="w-full h-full object-contain"
              />
            </div>
          </div>
          <h1 className="text-3xl mb-2 font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
            BLC INVESTISSEMENT
          </h1>
          <p className="text-gray-700 flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#f702c6]" />
            تنظيم المناسبات المنزلية
          </p>
          <p className="text-sm text-gray-500 mt-2">خدمات تنظيم مناسبات احترافية</p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-pink-100">
          <h2 className="text-2xl text-gray-900 mb-6 text-center font-bold">تسجيل الدخول</h2>
          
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
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pr-11 pl-11 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="bg-red-50 border-2 border-red-200 text-red-700 px-4 py-3 rounded-2xl flex items-center gap-2">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* Remember Me & Forgot Password */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300 text-[#f702c6] focus:ring-[#f702c6]"
                />
                <span className="text-gray-700 text-sm">تذكرني</span>
              </label>
              <button
                type="button"
                onClick={onForgotPassword}
                className="text-sm font-medium bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent hover:opacity-80 transition-opacity"
              >
                نسيت كلمة المرور؟
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-4 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              دخول
            </button>
          </form>

          {/* Demo Account Info */}
          <div className="mt-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-4 border border-pink-200">
            <p className="text-sm text-gray-700 text-center font-medium mb-2">
              🎉 حساب تجريبي للتجربة
            </p>
            <p className="text-xs text-gray-600 text-center">
              البريد: <span className="font-bold">{DEMO_EMAIL}</span><br/>
              كلمة المرور: <span className="font-bold">{DEMO_PASSWORD}</span>
            </p>
          </div>

          {/* Sign Up Link */}
          <div className="text-center mt-6">
            <span className="text-gray-700">ليس لديك حساب؟ </span>
            <button
              onClick={onSignUp}
              className="font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            >
              إنشاء حساب جديد
            </button>
          </div>

          {/* Privacy & Terms */}
          <div className="text-center mt-4 space-x-3 space-x-reverse text-xs text-gray-500">
            <button onClick={onPrivacy} className="hover:text-[#f702c6] transition-colors">
              سياسة الخصوصية
            </button>
            <span>•</span>
            <button onClick={onTerms} className="hover:text-[#f702c6] transition-colors">
              الشروط والأحكام
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}