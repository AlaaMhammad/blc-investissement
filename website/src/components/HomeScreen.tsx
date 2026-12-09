import { PartyPopper, Calendar, MapPin, Sparkles, TrendingUp, Clock } from 'lucide-react';
import { Order } from '../App';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  onViewProfile: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const inProgressOrders = orders.filter(order => order.status === 'in-progress');

  return (
    <div className="pb-24 bg-gradient-to-br from-pink-50 via-purple-50 to-white min-h-screen">
      {/* Hero Section - Modern Design */}
      <div className="relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#f702c6] via-[#d801a7] to-[#f702c6]">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full blur-3xl"></div>
          </div>
        </div>

        <div className="relative z-10 p-8">
          {/* Logo and Brand */}
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform">
              <img 
                src="figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png"
                alt="BLC INVESTISSEMENT"
                className="w-full h-full object-contain p-2"
              />
            </div>
            <div>
              <h1 className="text-white font-bold text-2xl">BLC INVESTISSEMENT</h1>
              <p className="text-white/90 text-sm">تنظيم المناسبات المنزلية</p>
            </div>
          </div>

          {/* CTA Card */}
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl p-6 shadow-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center">
                <PartyPopper className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                احجز مناسبتك الآن
              </h2>
            </div>
            <p className="text-gray-700 text-sm mb-5 leading-relaxed">
              نقدم خدمات تنظيم مناسبات منزلية متكاملة - من حفلات أعياد الميلاد إلى احتفالات التخرج
            </p>
            <button
              onClick={onSelectService}
              className="w-full bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-4 rounded-2xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] flex items-center justify-center gap-2"
            >
              <Sparkles className="w-5 h-5" />
              اختر نوع المناسبة
            </button>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-4 -mt-6 mb-8 relative z-20">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center mb-2 shadow-md">
                <Clock className="w-7 h-7 text-white" />
              </div>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent mb-1">
                {pendingOrders.length}
              </p>
              <p className="text-xs text-gray-600 text-center">قيد الانتظار</p>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center mb-2 shadow-md">
                <TrendingUp className="w-7 h-7 text-white" />
              </div>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent mb-1">
                {inProgressOrders.length}
              </p>
              <p className="text-xs text-gray-600 text-center">جاري التنفيذ</p>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl transition-all">
            <div className="flex flex-col items-center">
              <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center mb-2 shadow-md">
                <Calendar className="w-7 h-7 text-white" />
              </div>
              <p className="text-2xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent mb-1">
                {orders.length}
              </p>
              <p className="text-xs text-gray-600 text-center">إجمالي الحجوزات</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-4 mb-8">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <span className="w-1.5 h-8 bg-gradient-to-b from-[#f702c6] to-[#d801a7] rounded-full"></span>
            خدماتنا
          </h2>
          <Sparkles className="w-5 h-5 text-[#f702c6]" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="group bg-gradient-to-br from-white to-pink-50 rounded-3xl p-5 shadow-md hover:shadow-2xl transition-all hover:transform hover:scale-[1.03] border border-pink-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-2xl">🎂</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">أعياد الميلاد</h3>
            <p className="text-xs text-gray-600">حفلات منزلية مميزة</p>
          </div>
          
          <div className="group bg-gradient-to-br from-white to-purple-50 rounded-3xl p-5 shadow-md hover:shadow-2xl transition-all hover:transform hover:scale-[1.03] border border-purple-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-2xl">☕</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">حفلات الشاي</h3>
            <p className="text-xs text-gray-600">لقاءات عائلية راقية</p>
          </div>
          
          <div className="group bg-gradient-to-br from-white to-pink-50 rounded-3xl p-5 shadow-md hover:shadow-2xl transition-all hover:transform hover:scale-[1.03] border border-pink-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-2xl">👨‍👩‍👧</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">احتفالات العائلة</h3>
            <p className="text-xs text-gray-600">مناسبات عائلية خاصة</p>
          </div>
          
          <div className="group bg-gradient-to-br from-white to-purple-50 rounded-3xl p-5 shadow-md hover:shadow-2xl transition-all hover:transform hover:scale-[1.03] border border-purple-100">
            <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform">
              <span className="text-2xl">🎈</span>
            </div>
            <h3 className="font-bold text-gray-900 mb-1">حفلات الأطفال</h3>
            <p className="text-xs text-gray-600">أنشطة وألعاب ممتعة</p>
          </div>

          <div className="col-span-2 group bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-3xl p-6 shadow-lg hover:shadow-2xl transition-all hover:transform hover:scale-[1.02]">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                <span className="text-3xl">🎓</span>
              </div>
              <div>
                <h3 className="text-white font-bold text-lg mb-1">مناسبات التخرج</h3>
                <p className="text-white/90 text-sm">احتفالات التفوق والنجاح</p>
              </div>
              <Sparkles className="w-6 h-6 text-white ml-auto animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      {orders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold text-gray-900">آخر الحجوزات</h2>
            <button
              onClick={onViewHistory}
              className="text-sm font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent hover:opacity-80 transition-opacity"
            >
              عرض الكل ←
            </button>
          </div>
          
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-5 shadow-md hover:shadow-xl transition-all border border-pink-100"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 mb-2">{order.details}</p>
                    <p className="text-sm text-gray-600 flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#f702c6]" />
                      {order.address}
                    </p>
                  </div>
                  <div className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${
                    order.status === 'pending' ? 'bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white' :
                    order.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                    order.status === 'completed' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {order.status === 'pending' ? 'قيد الانتظار' :
                     order.status === 'in-progress' ? 'جاري التنفيذ' :
                     order.status === 'completed' ? 'مكتمل' : 'ملغي'}
                  </div>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <span className="text-sm text-gray-600 flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    {order.date} - {order.time}
                  </span>
                  <span className="font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                    {order.price} ر.س
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Section */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-6 border border-pink-200 shadow-md">
          <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#f702c6]" />
            لماذا BLC INVESTISSEMENT؟
          </h3>
          <ul className="space-y-3 text-sm text-gray-700">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-full"></span>
              تنظيم مناسبات منزلية احترافية
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-full"></span>
              ديكورات وتنسيقات مميزة
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-full"></span>
              فريق عمل محترف ومتخصص
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-full"></span>
              أسعار تنافسية وخدمة موثوقة
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}