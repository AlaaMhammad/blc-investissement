import { User } from '../App';
import { useState } from 'react';
import { ChevronRight, Camera, User as UserIcon, Mail, Phone, Save, Shield, Sparkles } from 'lucide-react';

interface AccountInfoProps {
  user: User;
  onBack: () => void;
  onUpdateUser: (user: User) => void;
}

export function AccountInfo({ user, onBack, onUpdateUser }: AccountInfoProps) {
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    photoURL: user.photoURL,
    phone: '',
    birthDate: ''
  });

  const avatarOptions = [
    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop'
  ];

  const handleImageSelect = (imageUrl: string) => {
    setFormData({ ...formData, photoURL: imageUrl });
    setShowImagePicker(false);
  };

  const handleSave = () => {
    const updatedUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: formData.photoURL
    };
    onUpdateUser(updatedUser);
    onBack();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#f702c6] via-[#d801a7] to-[#f702c6] text-white p-6 rounded-b-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-md mx-auto relative z-10">
          <button
            onClick={onBack}
            className="mb-4 text-white/90 hover:text-white flex items-center gap-2 transition-colors font-medium"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <UserIcon className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">معلومات الحساب</h1>
              <p className="text-white/90 text-sm">تعديل بياناتك الشخصية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-100">
          {/* Profile Picture Section */}
          <div className="flex flex-col items-center mb-6">
            <div className="relative mb-3">
              <img
                src={formData.photoURL}
                alt={formData.name}
                className="w-24 h-24 rounded-full border-4 border-pink-200 shadow-lg"
              />
              <button
                onClick={() => setShowImagePicker(!showImagePicker)}
                className="absolute bottom-0 right-0 w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all"
              >
                <Camera className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-gray-600">انقر على الكاميرا لتغيير الصورة</p>
          </div>

          {/* Image Picker */}
          {showImagePicker && (
            <div className="mb-6 p-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl border-2 border-pink-200">
              <h3 className="text-sm font-bold mb-3 text-gray-900">اختر صورة جديدة</h3>
              <div className="grid grid-cols-4 gap-3">
                {avatarOptions.map((url, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageSelect(url)}
                    className={`aspect-square rounded-2xl overflow-hidden border-2 transition-all hover:scale-105 ${
                      formData.photoURL === url
                        ? 'border-[#f702c6] shadow-lg'
                        : 'border-gray-200 hover:border-pink-300'
                    }`}
                  >
                    <img src={url} alt={`Avatar ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Form Fields */}
          <div className="space-y-5">
            {/* Name Input */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">الاسم الكامل</label>
              <div className="relative">
                <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="example@blcinvestissement.shop"
                />
              </div>
            </div>

            {/* Phone Input */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">رقم الهاتف</label>
              <div className="relative">
                <Phone className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
                  placeholder="+966 5X XXX XXXX"
                />
              </div>
            </div>

            {/* Birth Date Input */}
            <div>
              <label className="block text-sm font-bold text-gray-900 mb-2">تاريخ الميلاد (اختياري)</label>
              <input
                type="date"
                value={formData.birthDate}
                onChange={(e) => setFormData({ ...formData, birthDate: e.target.value })}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all bg-gray-50 hover:bg-white"
              />
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="w-full bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-4 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Save className="w-5 h-5" />
              حفظ التغييرات
            </button>
          </div>
        </div>

        {/* Security Notice */}
        <div className="mt-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-6 shadow-lg border-2 border-pink-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md">
              <Shield className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold mb-2 bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">أمان بياناتك</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                جميع بياناتك محمية بأحدث تقنيات التشفير. نحن لا نشارك معلوماتك مع أي طرف ثالث دون موافقتك الصريحة.
              </p>
            </div>
          </div>
        </div>

        {/* Tips */}
        <div className="mt-6 bg-white rounded-3xl p-6 shadow-lg border-2 border-pink-100">
          <h3 className="font-bold mb-3 flex items-center gap-2 text-gray-900">
            <Sparkles className="w-5 h-5 text-[#f702c6]" />
            نصائح للحساب
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>استخدم بريد إلكتروني صحيح لتلقي تأكيدات الحجز</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>أضف رقم هاتف للتواصل السريع</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>حدّث معلوماتك بانتظام للحصول على أفضل خدمة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
