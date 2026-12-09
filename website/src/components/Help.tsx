import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle, Sparkles } from 'lucide-react';
import { useState } from 'react';
import logoImage from 'figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز خدمة تنظيم مناسبة؟',
      answer: 'يمكنك حجز خدمة تنظيم المناسبة بسهولة عن طريق اختيار نوع المناسبة من الصفحة الرئيسية، ثم تعبئة معلومات الحجز واختيار الموعد المناسب وعدد الضيوف. سيتم التواصل معك خلال 24 ساعة لتأكيد الحجز.'
    },
    {
      question: 'ما هي أنواع المناسبات التي تنظمونها؟',
      answer: 'نقدم خدمات تنظيم حفلات أعياد الميلاد، حفلات الشاي والقهوة، الاحتفالات العائلية، حفلات الأطفال، وحفلات التخرج والنجاح. جميع المناسبات في بيئة منزلية مريحة.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'نقبل الدفع نقداً أو تحويل بنكي بعد إتمام المناسبة. جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة 15%.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل موعد المناسبة؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الحجز قبل 48 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'هل توفرون الديكورات والمستلزمات؟',
      answer: 'نعم، نوفر جميع الديكورات والبالونات والمستلزمات اللازمة للمناسبة حسب نوعها. نستخدم أفضل المواد وأحدث التصاميم لجعل مناسبتك مميزة.'
    },
    {
      question: 'كم عدد الضيوف الذي يمكنكم استيعابه؟',
      answer: 'نقدم خدماتنا للمناسبات من 10 إلى 100 ضيف. يمكننا تنسيق المناسبة بما يتناسب مع عدد ضيوفك ومساحة منزلك.'
    }
  ];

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
              <HelpCircle className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">المساعدة والدعم</h1>
              <p className="text-white/90 text-sm">نحن هنا للمساعدة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-100 mb-6">
          <h2 className="text-lg mb-4 flex items-center gap-2 font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
            <MessageSquare className="w-5 h-5 text-[#f702c6]" />
            تواصل معنا
          </h2>

          <div className="space-y-3">
            <a
              href="tel:+966500000000"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-2xl hover:shadow-xl transition-all"
            >
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-md">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-white/90">الهاتف</p>
                <p className="text-white font-bold" dir="ltr">+966 50 000 0000</p>
              </div>
            </a>

            <a
              href="mailto:contact@blcinvestissement.shop"
              className="flex items-center gap-4 p-4 bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-pink-200 rounded-2xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-600">البريد الإلكتروني</p>
                <p className="text-gray-900 font-bold text-sm" dir="ltr">contact@blcinvestissement.shop</p>
              </div>
            </a>

            <a
              href="http://blcinvestissement.site"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-gradient-to-br from-pink-50 to-purple-50 border-2 border-pink-200 rounded-2xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-600">الموقع الإلكتروني</p>
                <p className="text-gray-900 font-bold text-sm">blcinvestissement.site</p>
              </div>
            </a>
          </div>
        </div>

        {/* Working Hours */}
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-6 shadow-lg border-2 border-pink-200 mb-6">
          <h2 className="text-lg mb-4 flex items-center gap-2 font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
            <Clock className="w-5 h-5 text-[#f702c6]" />
            ساعات العمل
          </h2>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between items-center p-3 bg-white rounded-2xl shadow-sm">
              <span className="text-gray-700">السبت - الخميس</span>
              <span className="font-bold text-gray-900">9:00 صباحاً - 9:00 مساءً</span>
            </div>
            <div className="flex justify-between items-center p-3 bg-white rounded-2xl shadow-sm">
              <span className="text-gray-700">الجمعة</span>
              <span className="font-bold text-gray-900">2:00 ظهراً - 9:00 مساءً</span>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-100 mb-6">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg p-2">
              <img 
                src={logoImage}
                alt="BLC INVESTISSEMENT"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <h3 className="font-bold mb-2 bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">BLC INVESTISSEMENT</h3>
              <p className="text-sm text-gray-800 leading-relaxed mb-3 font-medium">
                نحن متخصصون في تنظيم المناسبات المنزلية الصغيرة بأحدث الأساليب والتصاميم. ريقنا المحترف جاهز لجعل مناسبتك لا تُنسى.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Sparkles className="w-4 h-4 text-[#f702c6]" />
                <span>نقدم خدماتنا في جميع أنحاء المملكة</span>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-100">
          <h2 className="text-lg mb-4 font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">الأسئلة الشائعة</h2>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border-2 border-pink-100 rounded-2xl overflow-hidden hover:border-pink-200 transition-all"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full p-4 text-right flex items-center justify-between hover:bg-pink-50 transition-colors"
                >
                  <span className="font-bold text-gray-900 text-sm pr-2">{faq.question}</span>
                  <div className={`w-6 h-6 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-full flex items-center justify-center transform transition-transform flex-shrink-0 ${
                    openFaq === index ? 'rotate-180' : ''
                  }`}>
                    <ChevronRight className="w-4 h-4 text-white rotate-90" />
                  </div>
                </button>
                {openFaq === index && (
                  <div className="px-4 pb-4 bg-gradient-to-br from-pink-50 to-purple-50">
                    <p className="text-sm text-gray-700 leading-relaxed">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Support Message */}
        <div className="mt-6 bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-3xl p-6 text-center shadow-lg">
          <Sparkles className="w-12 h-12 text-white mx-auto mb-3" />
          <h3 className="text-white font-bold text-lg mb-2">هل تحتاج مساعدة إضافية؟</h3>
          <p className="text-white/90 text-sm mb-4">
            فريق الدعم جاهز للإجابة على جميع استفساراتك
          </p>
          <a
            href="mailto:support@blcinvestissement.shop"
            className="inline-block bg-white text-[#f702c6] font-bold px-6 py-3 rounded-2xl hover:shadow-xl transition-all"
          >
            راسلنا الآن
          </a>
        </div>
      </div>
    </div>
  );
}