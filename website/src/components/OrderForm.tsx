import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { PartyPopper, Coffee, Users, Baby, GraduationCap, Minus, Plus, Calendar, Clock, FileText, Check, ChevronRight, MapPin, Sparkles } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 10,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'birthday-party' ? 'حفلة عيد ميلاد' : 
    serviceType === 'tea-coffee-party' ? 'حفلة شاي وقهوة' : 
    serviceType === 'family-celebration' ? 'احتفال عائلي' :
    serviceType === 'kids-party' ? 'حفلة أطفال' :
    'حفل تخرج';
    
  const serviceEmoji = 
    serviceType === 'birthday-party' ? '🎂' : 
    serviceType === 'tea-coffee-party' ? '☕' : 
    serviceType === 'family-celebration' ? '👨‍👩‍👧' :
    serviceType === 'kids-party' ? '🎈' :
    '🎓';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'birthday-party':
        return <PartyPopper className="w-8 h-8 text-white" />;
      case 'tea-coffee-party':
        return <Coffee className="w-8 h-8 text-white" />;
      case 'family-celebration':
        return <Users className="w-8 h-8 text-white" />;
      case 'kids-party':
        return <Baby className="w-8 h-8 text-white" />;
      case 'graduation-party':
        return <GraduationCap className="w-8 h-8 text-white" />;
    }
  };

  const durations = 
    serviceType === 'birthday-party' ? ['4 ساعات', '5 ساعات', '6 ساعات'] :
    serviceType === 'tea-coffee-party' ? ['3 ساعات', '4 ساعات', '5 ساعات'] :
    serviceType === 'family-celebration' ? ['4 ساعات', '5 ساعات', '6 ساعات'] :
    serviceType === 'kids-party' ? ['3 ساعات', '4 ساعات', '5 ساعات'] :
    ['5 ساعات', '6 ساعات', '8 ساعات'];

  const basePrice = 
    serviceType === 'birthday-party' ? 1500 :
    serviceType === 'tea-coffee-party' ? 1200 :
    serviceType === 'family-celebration' ? 1800 :
    serviceType === 'kids-party' ? 1000 :
    2000;

  useEffect(() => {
    let price = basePrice;
    
    if (formData.numberOfPeople > 10) {
      price += (formData.numberOfPeople - 10) * 50;
    }
    
    const durationMultiplier = 
      formData.duration === durations[1] ? 1.2 : 
      formData.duration === durations[2] ? 1.4 : 
      1;
    
    price = price * durationMultiplier;
    
    const finalPrice = price * 1.15;
    
    setFormData(prev => ({ ...prev, price: Math.round(finalPrice) }));
  }, [formData.numberOfPeople, formData.duration]);

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.duration !== '' && formData.numberOfPeople > 0;
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.address !== '' && formData.pickupLocation !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep)) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const handleSubmit = () => {
    const order = {
      serviceType,
      ...formData,
      tourDuration: formData.duration,
      specialRequests: formData.notes
    };
    onSubmit(order);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#f702c6] via-[#d801a7] to-[#f702c6] p-6 rounded-b-3xl shadow-2xl relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white rounded-full blur-3xl"></div>
        </div>
        
        <div className="max-w-md mx-auto relative z-10">
          <button
            onClick={onCancel}
            className="mb-4 text-white hover:text-white/80 flex items-center gap-2 transition-colors font-medium"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              {getServiceIcon()}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">حجز {serviceName}</h1>
              <p className="text-white/90 text-sm">املأ البيانات لإتمام الحجز</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center justify-center gap-2 mb-2">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={`h-2 rounded-full transition-all ${
                  step <= currentStep 
                    ? 'bg-white w-12' 
                    : 'bg-white/30 w-8'
                }`}
              />
            ))}
          </div>
          <p className="text-center text-white/80 text-sm">الخطوة {currentStep} من 4</p>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-100">
          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent mb-2">تفاصيل المناسبة</h2>
                <p className="text-gray-600 text-sm">اختر المدة وعدد الضيوف</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">مدة المناسبة</label>
                <div className="grid grid-cols-3 gap-3">
                  {durations.map((duration) => (
                    <button
                      key={duration}
                      type="button"
                      onClick={() => setFormData({ ...formData, duration })}
                      className={`p-3 rounded-2xl border-2 transition-all text-sm font-bold ${
                        formData.duration === duration
                          ? 'border-[#f702c6] bg-gradient-to-br from-[#f702c6] to-[#d801a7] text-white shadow-md'
                          : 'border-gray-200 hover:border-[#f702c6] hover:bg-pink-50'
                      }`}
                    >
                      {duration}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-3">عدد الضيوف</label>
                <div className="flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                    className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center hover:shadow-md transition-all shadow-sm"
                  >
                    <Minus className="w-5 h-5 text-white" />
                  </button>
                  <div className="text-center">
                    <p className="text-4xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">{formData.numberOfPeople}</p>
                    <p className="text-xs text-gray-600">ضيف</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, numberOfPeople: Math.min(100, formData.numberOfPeople + 1) })}
                    className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center hover:shadow-md transition-all shadow-sm"
                  >
                    <Plus className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">تفاصيل إضافية</label>
                <textarea
                  value={formData.details}
                  onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                  className="w-full p-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all resize-none hover:border-gray-300"
                  rows={3}
                  placeholder="مثال: حفلة عيد ميلاد 8 سنوات، ثيمة سوبر مان..."
                />
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent mb-2">التاريخ والوقت</h2>
                <p className="text-gray-600 text-sm">حدد موعد المناسبة</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">التاريخ</label>
                <div className="relative">
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all hover:border-gray-300"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">الوقت</label>
                <div className="relative">
                  <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-[#f702c6] w-5 h-5" />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all hover:border-gray-300"
                  />
                </div>
              </div>

              <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-4 border border-pink-200">
                <p className="text-sm text-gray-700 text-center font-medium flex items-center justify-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#f702c6]" />
                  يُنصح بالحجز قبل 48 ساعة على الأقل
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent mb-2">الموقع</h2>
                <p className="text-gray-600 text-sm">أين ستقام المناسبة؟</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">العنوان الكامل</label>
                <div className="relative">
                  <MapPin className="absolute right-3 top-3 text-[#f702c6] w-5 h-5" />
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all resize-none hover:border-gray-300"
                    rows={3}
                    placeholder="المدينة، الحي، الشارع، رقم المبنى..."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">الحي أو المنطقة</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all hover:border-gray-300"
                  placeholder="مثال: حي النرجس، الرياض"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-900 mb-2">ملاحظات إضافية</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-[#f702c6] focus:ring-2 focus:ring-[#f702c6]/20 transition-all resize-none hover:border-gray-300"
                  rows={3}
                  placeholder="أي معلومات أخرى أو طلبات خاصة..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <Check className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent mb-2">تأكيد الحجز</h2>
                <p className="text-gray-600 text-sm">راجع تفاصيل المناسبة</p>
              </div>

              <div className="space-y-3 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl p-4 border border-pink-200">
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600 text-sm">نوع المناسبة:</span>
                  <span className="font-bold text-gray-900 text-sm flex items-center gap-2">
                    <span>{serviceEmoji}</span> {serviceName}
                  </span>
                </div>
                <div className="h-px bg-pink-200"></div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600 text-sm">المدة:</span>
                  <span className="font-bold text-gray-900 text-sm">{formData.duration}</span>
                </div>
                <div className="h-px bg-pink-200"></div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600 text-sm">عدد الضيوف:</span>
                  <span className="font-bold text-gray-900 text-sm">{formData.numberOfPeople} ضيف</span>
                </div>
                <div className="h-px bg-pink-200"></div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600 text-sm">التاريخ:</span>
                  <span className="font-bold text-gray-900 text-sm">{formData.date}</span>
                </div>
                <div className="h-px bg-pink-200"></div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600 text-sm">الوقت:</span>
                  <span className="font-bold text-gray-900 text-sm">{formData.time}</span>
                </div>
                <div className="h-px bg-pink-200"></div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-gray-600 text-sm">المنطقة:</span>
                  <span className="font-bold text-gray-900 text-sm text-left">{formData.pickupLocation}</span>
                </div>
                <div className="flex items-center justify-between py-3 bg-gradient-to-r from-[#f702c6] to-[#d801a7] -mx-4 px-4 rounded-b-2xl mt-3">
                  <span className="text-white font-bold">الإجمالي (شامل الضريبة):</span>
                  <span className="text-2xl text-white font-bold">{formData.price} ر.س</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 border-2 border-pink-200">
                <p className="text-sm text-gray-700 leading-relaxed">
                  <span className="font-bold text-gray-900">ملاحظة:</span> سيتم التواصل معك خلال 24 ساعة لتأكيد الحجز وتفاصيل الدفع.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && currentStep < 4 && (
              <button
                onClick={handlePrevious}
                className="flex-1 border-2 border-pink-200 text-gray-700 font-bold py-3 rounded-2xl hover:bg-pink-50 transition-all"
              >
                السابق
              </button>
            )}
            {currentStep < 4 && (
              <button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                className={`flex-1 py-3 rounded-2xl transition-all font-bold ${
                  isStepValid(currentStep)
                    ? 'bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white hover:shadow-xl'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            )}
            {currentStep === 4 && (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-3 rounded-2xl hover:shadow-xl transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5" />
                تأكيد الحجز
              </button>
            )}
          </div>
        </div>

        {/* Price Preview */}
        {currentStep < 4 && (
          <div className="mt-4 bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-2xl p-4 flex items-center justify-between shadow-lg">
            <span className="text-white font-bold">التكلفة المتوقعة:</span>
            <span className="text-2xl text-white font-bold">{formData.price} ر.س</span>
          </div>
        )}
      </div>
    </div>
  );
}
