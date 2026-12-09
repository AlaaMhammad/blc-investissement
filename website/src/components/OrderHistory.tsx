import { Order } from '../App';
import { MapPin, Calendar, Clock, RotateCcw, PartyPopper, Coffee, Users, Baby, GraduationCap, Sparkles } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'birthday-party':
        return '🎂';
      case 'tea-coffee-party':
        return '☕';
      case 'family-celebration':
        return '👨‍👩‍👧';
      case 'kids-party':
        return '🎈';
      case 'graduation-party':
        return '🎓';
      default:
        return '🎉';
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'birthday-party':
        return 'حفلة عيد ميلاد';
      case 'tea-coffee-party':
        return 'حفلة شاي وقهوة';
      case 'family-celebration':
        return 'احتفال عائلي';
      case 'kids-party':
        return 'حفلة أطفال';
      case 'graduation-party':
        return 'حفل تخرج';
      default:
        return 'مناسبة خاصة';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: 'قيد الانتظار', color: 'bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white' };
      case 'in-progress':
        return { label: 'جاري التنفيذ', color: 'bg-yellow-100 text-yellow-800' };
      case 'completed':
        return { label: 'مكتمل', color: 'bg-green-100 text-green-800' };
      case 'cancelled':
        return { label: 'ملغي', color: 'bg-red-100 text-red-800' };
      default:
        return { label: 'غير معروف', color: 'bg-gray-100 text-gray-800' };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#f702c6] via-[#d801a7] to-[#f702c6] p-6 rounded-b-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-md mx-auto relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">سجل الحجوزات</h1>
              <p className="text-white/90 text-sm">جميع مناسباتك المحجوزة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        {orders.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 shadow-2xl text-center border-2 border-pink-100">
            <div className="w-20 h-20 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-full flex items-center justify-center mx-auto mb-4">
              <PartyPopper className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-xl mb-2 font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">لا توجد حجوزات</h3>
            <p className="text-gray-600 text-sm">ابدأ بحجز أول مناسبة الآن</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedOrders.map((order) => {
              const statusInfo = getStatusInfo(order.status);
              
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-3xl p-5 shadow-lg hover:shadow-2xl transition-all border-2 border-pink-100"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md flex-shrink-0">
                        <span className="text-2xl">{getServiceIcon(order.serviceType)}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-gray-900 mb-1">{getServiceName(order.serviceType)}</h3>
                        <p className="text-sm text-gray-600">{order.details}</p>
                      </div>
                    </div>
                    <div className={`px-3 py-1.5 rounded-full text-xs font-bold shadow-sm ${statusInfo.color}`}>
                      {statusInfo.label}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-4 border border-pink-200">
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <Calendar className="w-4 h-4 text-[#f702c6]" />
                      <span className="font-medium">{order.date} - {order.time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-700">
                      <MapPin className="w-4 h-4 text-[#f702c6]" />
                      <span className="font-medium">{order.address}</span>
                    </div>
                    {order.numberOfPeople && (
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Users className="w-4 h-4 text-[#f702c6]" />
                        <span className="font-medium">{order.numberOfPeople} ضيف</span>
                      </div>
                    )}
                    {order.tourDuration && (
                      <div className="flex items-center gap-2 text-sm text-gray-700">
                        <Clock className="w-4 h-4 text-[#f702c6]" />
                        <span className="font-medium">{order.tourDuration}</span>
                      </div>
                    )}
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t border-pink-200">
                    <div className="flex items-center gap-2">
                      <span className="text-sm text-gray-600">الإجمالي:</span>
                      <span className="text-lg font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                        {order.price} ر.س
                      </span>
                    </div>
                    {order.status === 'completed' && (
                      <button
                        onClick={() => onReorder(order)}
                        className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white rounded-2xl hover:shadow-lg transition-all text-sm font-bold"
                      >
                        <RotateCcw className="w-4 h-4" />
                        إعادة الحجز
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Info Card */}
        {orders.length > 0 && (
          <div className="mt-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-6 border border-pink-200">
            <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#f702c6]" />
              نصائح مهمة
            </h3>
            <ul className="space-y-2 text-sm text-gray-700">
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                <span>يمكنك إلغاء أو تعديل الحجز قبل 48 ساعة من الموعد</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                <span>سيتم التواصل معك لتأكيد جميع التفاصيل</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                <span>الدفع يتم عند إتمام الخدمة</span>
              </li>
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
