import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Sparkles, Star, Download, Users, Calendar, Gift, Coffee, GraduationCap, Baby, PartyPopper, Mail, Phone, MapPin, Send, ArrowRight, CheckCircle, Facebook, Twitter, Instagram, Linkedin, Menu, X, BookOpen } from 'lucide-react';
import logoImage from 'figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png';

export function LandingPage() {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setContactForm({ name: '', email: '', phone: '', message: '' });
      setFormSubmitted(false);
    }, 3000);
  };

  const testimonials = [
    {
      name: 'سارة أحمد',
      role: 'أم لثلاثة أطفال',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      rating: 5,
      text: 'خدمة رائعة جداً! نظموا لي حفل عيد ميلاد ابنتي بشكل احترافي ومميز. كل التفاصيل كانت مثالية والديكورات كانت أجمل من المتوقع.'
    },
    {
      name: 'محمد العلي',
      role: 'مهندس برمجيات',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      rating: 5,
      text: 'احترافية عالية في التنظيم. نظموا لنا حفل تخرج ابني وكانت تجربة لا تنسى. الفريق متعاون جداً ويهتم بأدق التفاصيل.'
    },
    {
      name: 'نورة السالم',
      role: 'معلمة',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      rating: 5,
      text: 'أفضل تجربة تنظيم مناسبات! حفلة الشاي التي نظموها كانت راقية جداً وأعجبت كل الضيوف. أنصح الجميع بالتعامل معهم.'
    },
    {
      name: 'عبدالله الحربي',
      role: 'مدير تسويق',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      rating: 5,
      text: 'خدمة ممتازة وأسعار مناسبة. التطبيق سهل الاستخدام والحجز كان سريع جداً. شكراً BLC INVESTISSEMENT على الخدمة المميزة!'
    }
  ];

  const services = [
    {
      icon: Gift,
      title: 'حفلات أعياد الميلاد',
      description: 'نصمم لك حفل عيد ميلاد مميز بديكورات رائعة وألعاب مسلية',
      color: 'from-pink-500 to-purple-500'
    },
    {
      icon: Coffee,
      title: 'حفلات الشاي والقهوة',
      description: 'تنظيم حفلات شاي وقهوة راقية بأجواء مريحة وضيافة فاخرة',
      color: 'from-orange-500 to-red-500'
    },
    {
      icon: Users,
      title: 'الاحتفالات العائلية',
      description: 'احتفالات عائلية دافئة بلمسات خاصة تجمع الأحباب',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Baby,
      title: 'حفلات الأطفال',
      description: 'عالم من المرح والألوان لأطفالك بديكورات وألعاب مخصصة',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: GraduationCap,
      title: 'حفلات التخرج والنجاح',
      description: 'احتفل بإنجازاتك مع تنظيم مميز يليق بنجاحك',
      color: 'from-indigo-500 to-purple-500'
    }
  ];

  const stats = [
    { number: '500+', label: 'مناسبة منظمة' },
    { number: '450+', label: 'عميل سعيد' },
    { number: '5', label: 'سنوات خبرة' },
    { number: '98%', label: 'نسبة الرضا' }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-md shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-lg p-2">
                <img src={logoImage} alt="BLC" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="font-bold text-lg bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                  BLC INVESTISSEMENT
                </h1>
                <p className="text-xs text-gray-600">تنظيم المناسبات المنزلية</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-700 hover:text-[#f702c6] transition-colors font-medium">الرئيسية</a>
              <a href="#services" className="text-gray-700 hover:text-[#f702c6] transition-colors font-medium">الخدمات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#f702c6] transition-colors font-medium">آراء العملاء</a>
              <button 
                onClick={() => navigate('/blog')}
                className="text-gray-700 hover:text-[#f702c6] transition-colors font-medium flex items-center gap-2"
              >
                <BookOpen className="w-4 h-4" />
                المدونة
              </button>
              <a href="#contact" className="text-gray-700 hover:text-[#f702c6] transition-colors font-medium">تواصل معنا</a>
              <button
                onClick={() => navigate('/app')}
                className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-6 py-2.5 rounded-2xl font-bold hover:shadow-xl transition-all"
              >
                دخول التطبيق
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-gray-700"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
            <a href="#home" className="block text-gray-700 hover:text-[#f702c6] transition-colors font-medium py-2">الرئيسية</a>
            <a href="#services" className="block text-gray-700 hover:text-[#f702c6] transition-colors font-medium py-2">الخدمات</a>
            <a href="#testimonials" className="block text-gray-700 hover:text-[#f702c6] transition-colors font-medium py-2">آراء العملاء</a>
            <button 
              onClick={() => navigate('/blog')}
              className="block w-full text-right text-gray-700 hover:text-[#f702c6] transition-colors font-medium py-2"
            >
              المدونة
            </button>
            <a href="#contact" className="block text-gray-700 hover:text-[#f702c6] transition-colors font-medium py-2">تواصل معنا</a>
            <button
              onClick={() => navigate('/app')}
              className="w-full bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-6 py-2.5 rounded-2xl font-bold"
            >
              دخول التطبيق
            </button>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 bg-gradient-to-br from-pink-50 via-purple-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md">
                <Sparkles className="w-4 h-4 text-[#f702c6]" />
                <span className="text-sm font-medium text-gray-700">الحل الأمثل لتنظيم مناسباتك</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                  اجعل مناسبتك
                </span>
                <br />
                <span className="text-gray-900">لا تُنسى</span>
              </h1>
              
              <p className="text-xl text-gray-600 leading-relaxed">
                نقدم لك أفضل خدمات تنظيم المناسبات المنزلية بأحدث التصاميم والديكورات. فريقنا المحترف جاهز لتحويل مناسبتك إلى ذكرى جميلة.
              </p>

              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate('/app')}
                  className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all flex items-center gap-2 text-lg"
                >
                  ابدأ الآن
                  <ArrowRight className="w-5 h-5" />
                </button>
                <a
                  href="#services"
                  className="border-2 border-[#f702c6] text-[#f702c6] px-8 py-4 rounded-2xl font-bold hover:bg-[#f702c6] hover:text-white transition-all text-lg"
                >
                  استكشف الخدمات
                </a>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative z-10">
                <img
                  src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=800&h=600&fit=crop"
                  alt="Party celebration"
                  className="rounded-3xl shadow-2xl"
                />
              </div>
              <div className="absolute top-10 -right-10 w-72 h-72 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-full blur-3xl opacity-20"></div>
              <div className="absolute -bottom-10 -left-10 w-72 h-72 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full blur-3xl opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                خدماتنا المميزة
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              نقدم مجموعة متنوعة من خدمات تنظيم المناسبات لتناسب جميع احتياجاتك
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 border-2 border-pink-100 hover:scale-105"
                >
                  <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-900">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/app')}
              className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-8 py-4 rounded-2xl font-bold hover:shadow-xl transition-all inline-flex items-center gap-2"
            >
              احجز خدمتك الآن
              <Calendar className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 px-4 bg-gradient-to-br from-pink-50 via-purple-50 to-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                آراء عملائنا
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              اكتشف تجارب عملائنا السعداء معنا
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white rounded-3xl p-6 shadow-xl border-2 border-pink-100 hover:scale-105 transition-all"
              >
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full border-2 border-pink-200"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                    <p className="text-sm text-gray-600">{testimonial.role}</p>
                  </div>
                </div>
                
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                
                <p className="text-gray-700 text-sm leading-relaxed">{testimonial.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download App Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white">
        <div className="max-w-5xl mx-auto text-center">
          <PartyPopper className="w-16 h-16 mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            حمّل التطبيق الآن
          </h2>
          <p className="text-xl mb-8 opacity-90">
            احجز مناسبتك بسهولة من خلال تطبيقنا على الويب
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigate('/app')}
              className="bg-white text-[#f702c6] px-8 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all flex items-center gap-3 text-lg"
            >
              <Download className="w-6 h-6" />
              افتح التطبيق
            </button>
          </div>
          <p className="mt-6 text-sm opacity-75">متوفر كتطبيق ويب - لا يتطلب تحميل</p>
        </div>
      </section>

      {/* Contact Form Section */}
      <section id="contact" className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                  تواصل معنا
                </span>
              </h2>
              <p className="text-xl text-gray-600 mb-8">
                نحن هنا للإجابة على جميع استفساراتك ومساعدتك في تنظيم مناسبتك المثالية
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">الهاتف</h4>
                    <p className="text-gray-600" dir="ltr">+966 50 000 0000</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">البريد الإلكتروني</h4>
                    <p className="text-gray-600" dir="ltr">contact@blcinvestissement.shop</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">العنوان</h4>
                    <p className="text-gray-600">المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8">
                <h4 className="font-bold text-gray-900 mb-4">تابعنا على</h4>
                <div className="flex gap-3">
                  <a href="#" className="w-10 h-10 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl flex items-center justify-center hover:scale-110 transition-all border-2 border-pink-200">
                    <Facebook className="w-5 h-5 text-[#f702c6]" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl flex items-center justify-center hover:scale-110 transition-all border-2 border-pink-200">
                    <Twitter className="w-5 h-5 text-[#f702c6]" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl flex items-center justify-center hover:scale-110 transition-all border-2 border-pink-200">
                    <Instagram className="w-5 h-5 text-[#f702c6]" />
                  </a>
                  <a href="#" className="w-10 h-10 bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl flex items-center justify-center hover:scale-110 transition-all border-2 border-pink-200">
                    <Linkedin className="w-5 h-5 text-[#f702c6]" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-gradient-to-br from-pink-50 to-purple-50 rounded-3xl p-8 border-2 border-pink-100">
              {formSubmitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">شكراً لتواصلك!</h3>
                  <p className="text-gray-600">سنتواصل معك قريباً</p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">الاسم الكامل</label>
                    <input
                      type="text"
                      required
                      value={contactForm.name}
                      onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-[#f702c6] bg-white"
                      placeholder="أدخل اسمك الكامل"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      required
                      value={contactForm.email}
                      onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-[#f702c6] bg-white"
                      placeholder="example@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">رقم الهاتف</label>
                    <input
                      type="tel"
                      required
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-[#f702c6] bg-white"
                      placeholder="+966 5X XXX XXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-bold text-gray-900 mb-2">رسالتك</label>
                    <textarea
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      rows={5}
                      className="w-full px-4 py-3 border-2 border-pink-200 rounded-2xl focus:outline-none focus:border-[#f702c6] bg-white resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-4 rounded-2xl hover:shadow-xl transition-all flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    إرسال الرسالة
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center p-2">
                  <img src={logoImage} alt="BLC" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-bold">BLC INVESTISSEMENT</h3>
                  <p className="text-xs text-gray-400">تنظيم المناسبات</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">
                نقدم أفضل خدمات تنظيم المناسبات المنزلية بأحدث التصاميم
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">روابط سريعة</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#home" className="hover:text-white transition-colors">الرئيسية</a></li>
                <li><a href="#services" className="hover:text-white transition-colors">الخدمات</a></li>
                <li><a href="#testimonials" className="hover:text-white transition-colors">آراء العملاء</a></li>
                <li><button onClick={() => navigate('/blog')} className="hover:text-white transition-colors">المدونة</button></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">الخدمات</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>حفلات أعياد الميلاد</li>
                <li>حفلات الشاي والقهوة</li>
                <li>الاحتفالات العائلية</li>
                <li>حفلات الأطفال</li>
                <li>حفلات التخرج</li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">تواصل معنا</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li dir="ltr">+966 50 000 0000</li>
                <li dir="ltr">contact@blcinvestissement.shop</li>
                <li>المملكة العربية السعودية</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 text-sm mb-4">
              تطوير وتصميم بواسطة{' '}
              <a 
                href="https://hoskadev.com/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-[#f702c6] hover:text-[#d801a7] font-bold transition-colors"
              >
                Hoska Dev
              </a>
            </p>
            <p className="text-gray-500 text-xs">
              © 2026 BLC INVESTISSEMENT. جميع الحقوق محفوظة.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
