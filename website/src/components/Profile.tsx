import { User, LogOut, UserCircle, HelpCircle, Shield, FileText, Trash2, ChevronLeft } from 'lucide-react';
import { User as UserType } from '../App';
import logoImage from 'figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png';

interface ProfileProps {
  user: UserType;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms }: ProfileProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white pb-32" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#f702c6] via-[#d801a7] to-[#f702c6] text-white p-8 rounded-b-[2rem] shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-md mx-auto text-center relative z-10">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <img 
                src={user.photoURL} 
                alt={user.name}
                className="w-24 h-24 rounded-full border-4 border-white shadow-2xl"
              />
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg p-1">
                <img 
                  src={logoImage}
                  alt="BLC"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
          <h2 className="text-2xl mb-1 font-bold text-white">{user.name}</h2>
          <p className="text-white/90 text-sm font-medium">{user.email}</p>
        </div>
      </div>

      {/* Profile Options */}
      <div className="max-w-md mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <button
            onClick={onAccountInfo}
            className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors border-b border-gray-100 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
              <UserCircle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-gray-900 font-bold">معلومات الحساب</h3>
              <p className="text-sm text-gray-600">عرض وتعديل بياناتك الشخصية</p>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
          </button>

          <button
            onClick={onHelp}
            className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors border-b border-gray-100 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
              <HelpCircle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-gray-900 font-bold">المساعدة والدعم</h3>
              <p className="text-sm text-gray-600">احصل على المساعدة التي تحتاجها</p>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
          </button>

          <button
            onClick={onPrivacy}
            className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors border-b border-gray-100 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-gray-900 font-bold">سياسة الخصوصية</h3>
              <p className="text-sm text-gray-600">كيف نحمي بياناتك</p>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
          </button>

          <button
            onClick={onTerms}
            className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors border-b border-gray-100 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-gray-900 font-bold">الشروط والأحكام</h3>
              <p className="text-sm text-gray-600">شروط استخدام الخدمة</p>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
          </button>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-4 p-5 hover:bg-gray-50 transition-colors border-b border-gray-100 group"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all">
              <LogOut className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-gray-900 font-bold">تسجيل الخروج</h3>
              <p className="text-sm text-gray-600">الخروج من حسابك</p>
            </div>
            <ChevronLeft className="w-5 h-5 text-gray-400 group-hover:text-gray-900 transition-colors" />
          </button>

          <button
            onClick={onDeleteAccount}
            className="w-full flex items-center gap-4 p-5 hover:bg-red-50 transition-colors group"
          >
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center group-hover:bg-red-200 transition-colors">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-red-600 font-bold">حذف الحساب</h3>
              <p className="text-sm text-red-500">حذف حسابك بشكل نهائي</p>
            </div>
            <ChevronLeft className="w-5 h-5 text-red-400 group-hover:text-red-600 transition-colors" />
          </button>
        </div>

        {/* App Info */}
        <div className="mt-6 text-center pb-4">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg mx-auto mb-3">
            <img 
              src={logoImage}
              alt="BLC INVESTISSEMENT"
              className="w-full h-full object-contain p-2"
            />
          </div>
          <p className="font-bold text-lg mb-1 bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">BLC INVESTISSEMENT</p>
          <p className="text-gray-800 text-sm font-medium">تنظيم المناسبات المنزلية</p>
          <p className="text-gray-700 text-xs mt-2">الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}