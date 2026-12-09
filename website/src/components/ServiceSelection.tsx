import { ServiceType } from '../App';
import { PartyPopper, Coffee, Users, Baby, GraduationCap, Sparkles } from 'lucide-react';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: 'birthday-party' as ServiceType,
      icon: PartyPopper,
      name: 'حفلات أعياد الميلاد',
      description: 'تنظيم احتفالات أعياد الميلاد المنزلية',
      details: 'ديكور، كعكة عيد الميلاد، ألعاب وأنشطة، تنسيق الضيافة، تصوير',
      price: 'من 1500',
      emoji: '🎂',
      image: 'https://images.unsplash.com/photo-1760115090655-9ca46694d97a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ0aGRheSUyMHBhcnR5JTIwaG9tZSUyMGNlbGVicmF0aW9ufGVufDF8fHx8MTc3MTcwNzE4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'tea-coffee-party' as ServiceType,
      icon: Coffee,
      name: 'حفلات الشاي والقهوة',
      description: 'تنظيم حفلات الشاي والقهوة الراقية',
      details: 'تنسيق طاولة الشاي، حلويات فاخرة، ديكور أنيق، خدمة ضيافة',
      price: 'من 1200',
      emoji: '☕',
      image: 'https://images.unsplash.com/photo-1531767078529-5a086917f555?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjB0ZWElMjBwYXJ0eSUyMGVsZWdhbnR8ZW58MXx8fHwxNzcxNzA3MTg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'family-celebration' as ServiceType,
      icon: Users,
      name: 'احتفالات العائلة',
      description: 'تنظيم مناسبات عائلية خاصة',
      details: 'ديكور عائلي، وجبات عائلية، أنشطة للجميع، تصوير اللحظات',
      price: 'من 1800',
      emoji: '👨‍👩‍👧',
      image: 'https://images.unsplash.com/photo-1767082237514-c886edaa32f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYW1pbHklMjBjZWxlYnJhdGlvbiUyMGhvbWV8ZW58MXx8fHwxNzcxNzA3MTg0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'kids-party' as ServiceType,
      icon: Baby,
      name: 'حفلات الأطفال',
      description: 'حفلات مرحة للأطفال',
      details: 'ألعاب تفاعلية، مهرج أو شخصيات كرتونية، ديكور ملون، حلويات للأطفال',
      price: 'من 1000',
      emoji: '🎈',
      image: 'https://images.unsplash.com/photo-1627278564229-905bebd3f41e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraWRzJTIwcGFydHklMjBob21lJTIwZnVufGVufDF8fHx8MTc3MTcwNzE4NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    },
    {
      id: 'graduation-party' as ServiceType,
      icon: GraduationCap,
      name: 'مناسبات التخرج والنجاح',
      description: 'احتفالات التخرج والإنجازات',
      details: 'ديكور فخم، كعكة التخرج، جلسة تصوير احترافية، هدايا تذكارية',
      price: 'من 2000',
      emoji: '🎓',
      isSpecial: true,
      image: 'https://images.unsplash.com/photo-1758682016284-78f5266d5743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2VsZWJyYXRpb24lMjBwYXJ0eXxlbnwxfHx8fDE3NzE3MDcxODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#f702c6] via-[#d801a7] to-[#f702c6] p-6 rounded-b-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-md mx-auto relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center shadow-2xl">
              <Sparkles className="w-7 h-7 text-[#f702c6]" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">اختر نوع المناسبة</h1>
              <p className="text-sm text-white/90">خدمات تنظيم مناسبات احترافية</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="space-y-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                onClick={() => onSelectService(service.id)}
                className={`group w-full bg-gradient-to-br from-white to-pink-50 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-[1.02] ${
                  service.isSpecial ? 'border-2 border-[#f702c6]' : 'border border-pink-100'
                }`}
              >
                {/* Service Image */}
                <div className="relative h-36 overflow-hidden">
                  <img 
                    src={service.image} 
                    alt={service.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                        <span className="text-2xl">{service.emoji}</span>
                      </div>
                    </div>
                    <span className="text-sm font-bold text-white bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
                      {service.price} ر.س
                    </span>
                  </div>
                </div>

                {/* Service Info */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {service.name}
                  </h3>
                  <p className="text-sm text-gray-700 mb-3 font-medium">
                    {service.description}
                  </p>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {service.details}
                  </p>

                  {service.isSpecial && (
                    <div className="mt-4 pt-4 border-t border-pink-200">
                      <div className="flex items-center justify-center gap-2 text-sm font-bold">
                        <Sparkles className="w-4 h-4 text-[#f702c6] animate-pulse" />
                        <span className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                          الباقة الأكثر شمولاً
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-3xl p-6 shadow-xl">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <PartyPopper className="w-5 h-5" />
            معلومات مهمة
          </h3>
          <ul className="space-y-3 text-sm text-white">
            <li className="flex items-start gap-3 bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
              <span className="w-2 h-2 bg-white rounded-full mt-1.5 flex-shrink-0"></span>
              <span className="font-medium">الأسعار شاملة ضريبة القيمة المضافة</span>
            </li>
            <li className="flex items-start gap-3 bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
              <span className="w-2 h-2 bg-white rounded-full mt-1.5 flex-shrink-0"></span>
              <span className="font-medium">تنفيذ احترافي في الموعد المحدد</span>
            </li>
            <li className="flex items-start gap-3 bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
              <span className="w-2 h-2 bg-white rounded-full mt-1.5 flex-shrink-0"></span>
              <span className="font-medium">الدفع نقداً عند الانتهاء من التنظيم</span>
            </li>
            <li className="flex items-start gap-3 bg-white/20 backdrop-blur-sm p-3 rounded-2xl">
              <span className="w-2 h-2 bg-white rounded-full mt-1.5 flex-shrink-0"></span>
              <span className="font-medium">إمكانية إلغاء الحجز قبل 48 ساعة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
