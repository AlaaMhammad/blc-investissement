import { ChevronRight, Shield, Eye, Lock, UserCheck, Database, AlertCircle, Sparkles } from 'lucide-react';

interface PrivacyProps {
  onBack: () => void;
}

export function Privacy({ onBack }: PrivacyProps) {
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
              <Shield className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">سياسة الخصوصية</h1>
              <p className="text-white/90 text-sm">حماية بياناتك أولويتنا</p>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-3xl p-6 shadow-2xl border-2 border-pink-100 mb-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-lg font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">التزامنا بخصوصيتك</h2>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              في BLC INVESTISSEMENT، نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية. توضح هذه السياسة كيفية جمعنا واستخدامنا وحماية معلوماتك في خدمات تنظيم المناسبات المنزلية.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <Database className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">المعلومات التي نجمعها</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نقوم بجمع المعلومات التالية:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>المعلومات الشخصية: الاسم، البريد الإلكتروني، رقم الهاتف</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الحجز: نوع المناسبة، عدد الضيوف، المواعيد، العناوين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>معلومات الاستخدام: كيفية استخدامك للتطبيق</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <Eye className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">كيف نستخدم معلوماتك</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نستخدم معلوماتك للأغراض التالية:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تقديم خدمات تنظيم المناسبات المنزلية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>إدارة وتأكيد الحجوزات</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>التواصل معك بخصوص مناسباتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تحسين جودة خدماتنا</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <Lock className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">حماية معلوماتك</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نتخذ تدابير أمنية صارمة لحماية بياناتك:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تشفير البيانات أثناء النقل والتخزين</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>خوادم آمنة محمية بجدران نارية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول المحدود للبيانات للموظفين المصرح لهم فقط</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مراجعة وتحديث إجراءات الأمان بشكل منتظم</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <UserCheck className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">حقوقك</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>لديك الحق في:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الوصول إلى بياناتك الشخصية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصحيح أو تحديث معلوماتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>طلب حذف حسابك وبياناتك</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الاعتراض على معالجة بياناتك</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-md">
                  <AlertCircle className="w-4 h-4 text-white" />
                </div>
                <h3 className="text-gray-900 font-bold">مشاركة المعلومات</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نحن لا نبيع أو نؤجر معلوماتك الشخصية لأطراف ثالثة. قد نشارك معلوماتك فقط في الحالات التالية:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>مع موافقتك الصريحة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لتلبية متطلبات قانونية</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#f702c6] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>لحماية حقوقنا وممتلكاتنا</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-3xl p-6 shadow-lg mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-white" />
            <h3 className="text-white font-bold">اتصل بنا</h3>
          </div>
          <p className="text-sm text-white/90 leading-relaxed mb-3">
            إذا كان لديك أي أسئلة حول سياسة الخصوصية، يرجى التواصل معنا:
          </p>
          <div className="space-y-2 text-sm text-white">
            <p className="flex items-center gap-2">
              <span>📧</span>
              privacy@blcinvestissement.shop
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
