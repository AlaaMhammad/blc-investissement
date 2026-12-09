import { Mail, Phone, Globe, Facebook, Twitter, Instagram, Linkedin, Youtube } from 'lucide-react';
import { Link } from 'react-router';
import logoImage from 'figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png';

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white pt-16 pb-8" dir="rtl">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-lg p-2">
                <img src={logoImage} alt="BLC" className="w-full h-full object-contain" />
              </div>
              <div>
                <h3 className="font-bold text-white">BLC INVESTISSEMENT</h3>
                <p className="text-xs text-gray-400">تنظيم المناسبات المنزلية</p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              نحن متخصصون في تنظيم المناسبات المنزلية الصغيرة بأحدث الأساليب والتصاميم العصرية.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-lg mb-4">روابط سريعة</h4>
            <ul className="space-y-2 text-gray-300 text-sm">
              <li>
                <Link to="/" className="hover:text-[#f702c6] transition-colors">
                  الرئيسية
                </Link>
              </li>
              <li>
                <a href="#services" className="hover:text-[#f702c6] transition-colors">
                  خدماتنا
                </a>
              </li>
              <li>
                <a href="#reviews" className="hover:text-[#f702c6] transition-colors">
                  آراء العملاء
                </a>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#f702c6] transition-colors">
                  المدونة
                </Link>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#f702c6] transition-colors">
                  اتصل بنا
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">تواصل معنا</h4>
            <ul className="space-y-3 text-gray-300 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#f702c6]" />
                <span dir="ltr">+966 50 000 0000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#f702c6]" />
                <span>contact@blcinvestissement.shop</span>
              </li>
              <li className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#f702c6]" />
                <span>blcinvestissement.site</span>
              </li>
            </ul>
          </div>

          {/* Partner Info - Hoska Dev */}
          <div>
            <h4 className="font-bold text-lg mb-4">شريكنا التقني</h4>
            <div className="bg-white/10 rounded-2xl p-4 border border-white/20">
              <p className="text-sm text-gray-300 mb-3">
                تم تطوير هذا التطبيق بواسطة
              </p>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="block bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white font-bold py-2 px-4 rounded-xl text-center hover:shadow-xl transition-all"
              >
                Hoska Dev
              </a>
              <p className="text-xs text-gray-400 mt-2">
                شركة رائدة في تطوير حلول الويب والتطبيقات
              </p>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-700 pt-8 mb-8">
          <h4 className="font-bold text-center mb-4">تابعنا على</h4>
          <div className="flex justify-center gap-4">
            <a
              href="https://facebook.com/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f702c6] transition-all"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f702c6] transition-all"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://instagram.com/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f702c6] transition-all"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com/company/hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f702c6] transition-all"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://youtube.com/@hoskadev"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-[#f702c6] transition-all"
            >
              <Youtube className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p className="mb-2">
            © 2026 BLC INVESTISSEMENT. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs">
            تم التطوير والتصميم بواسطة{' '}
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f702c6] hover:underline font-bold"
            >
              Hoska Dev
            </a>
            {' '}- الشريك التقني الموثوق
          </p>
        </div>
      </div>
    </footer>
  );
}
