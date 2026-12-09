import { useState } from 'react';
import { User } from '../App';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff, Sparkles } from 'lucide-react';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمات المرور غير متطابقة');
      return;
    }

    if (!agreedToTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };

    onSignUp(newUser);
  };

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
          <h1 className="text-2xl mb-1 font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">إنشاء حساب جديد</h1>
          <p className="text-sm text-gray-600 font-medium flex items-center justify-center gap-2">
            <Sparkles className="w-4 h-4 text-[#f702c6]" />
            BLC INVESTISSEMENT
          </p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white rounded-3xl p-8 shadow-2xl border-2 border-pink-100">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">الاسم الكامل</label>
              <div className="relative">
                <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="اسمك الكامل"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="example@blcinvestissement.shop"
                  required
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
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pr-11 pl-11 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="••••••"
                  required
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

            {/* Confirm Password Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2 font-medium">تأكيد كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="••••••"
                  required
                />
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="w-4 h-4 rounded border-gray-300 text-[#f702c6] focus:ring-[#f702c6] mt-0.5"
              />
              <label className="text-sm text-gray-700">
                أوافق على{' '}
                <button type="button" onClick={onTerms} className="font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent hover:opacity-80">
                  الشروط والأحكام
                </button>
                {' '}و{' '}
                <button type="button" onClick={onPrivacy} className="font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent hover:opacity-80">
                  سياسة الخصوصية
                </button>
              </label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-4 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              إنشاء الحساب
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
