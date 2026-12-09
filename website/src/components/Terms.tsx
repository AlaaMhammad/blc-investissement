import { ChevronRight, FileText, CheckCircle, XCircle, AlertCircle, Scale, Clock, Sparkles } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">الشروط والأحكام</h1>
              <p className="text-white/90 text-sm">شروط استخدام الخدمة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Terms Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-100 mb-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                <FileText className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">مرحباً بك في BLC INVESTISSEMENT</h2>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              باستخدامك لخدمات تنظيم المناسبات المنزلية، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">الخدمات المقدمة</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نقدم خدمات تنظيم المناسبات المنزلية التالية:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>حفلات أعياد الميلاد</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>حفلات الشاي والقهوة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الاحتفالات العائلية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>حفلات الأطفال</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>حفلات التخرج والنجاح</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <Clock className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">الحجز والإلغاء</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يجب الحجز قبل 48 ساعة على الأقل من موعد المناسبة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يمكن إلغاء أو تعديل الحجز قبل 48 ساعة دون رسوم</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الإلغاء بعد 48 ساعة قد يترتب عليه رسوم إلغاء 30%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>سيتم تأكيد جميع الحجوزات خلال 24 ساعة</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <Scale className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">الأسعار والدفع</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>جميع الأسعار شاملة ضريبة القيمة المضافة 15%</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الدفع يتم بعد إتمام الخدمة نقداً أو تحويل بنكي</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد تتغير الأسعار بناءً على الطلبات الخاصة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>سيتم إعلامك بأي رسوم إضافية قبل تأكيد الحجز</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <AlertCircle className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">مسؤوليات العميل</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير معلومات دقيقة عن المناسبة والموقع</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التأكد من توفر مساحة كافية ومناسبة للمناسبة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إخطارنا بأي تغييرات في التفاصيل</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الالتزام بآداب السلوك مع فريق العمل</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <XCircle className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">حدود المسؤولية</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نحن غير مسؤولين عن أي أضرار للممتلكات الشخصية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نحتفظ بالحق في رفض الخدمة لأي سبب</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الظروف الخارجة عن إرادتنا قد تؤثر على الخدمة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نوصي بالتأمين على المناسبات الكبيرة</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <CheckCircle className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">ضمان الجودة</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نضمن جودة عالية في جميع خدماتنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>فريق عمل محترف ومدرب</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>استخدام مواد وديكورات عالية الجودة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>رضاك هو أولويتنا الأولى</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Acceptance Section */}
        <div className="bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-3xl p-6 shadow-lg mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-white" />
            <h3 className="text-white font-bold">قبول الشروط</h3>
          </div>
          <p className="text-sm text-white/90 leading-relaxed">
            باستخدامك لخدماتنا، فإنك توافق على جميع الشروط والأحكام المذكورة أعلاه. نحتفظ بالحق في تعديل هذه الشروط في أي وقت.
          </p>
        </div>

        {/* Contact */}
        <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-6 shadow-lg border-2 border-pink-200 mb-6">
          <h3 className="font-bold mb-3 bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">للاستفسارات</h3>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            إذا كان لديك أي أسئلة حول الشروط والأحكام، تواصل معنا:
          </p>
          <div className="space-y-2 text-sm text-gray-900">
            <p className="flex items-center gap-2">
              <span>📧</span>
              terms@blcinvestissement.shop
            </p>
            <p className="flex items-center gap-2">
              <span>🌐</span>
              http://blcinvestissement.site
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="text-center">
          <p className="text-xs text-gray-500">آخر تحديث: 21 فبراير 2026</p>
        </div>
      </div>
    </div>
  );
}
