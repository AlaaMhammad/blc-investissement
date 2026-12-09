import { Menu, X, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router';
import logoImage from 'figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-md z-50" dir="rtl">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <div className="w-12 h-12 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center shadow-lg p-2">
              <img src={logoImage} alt="BLC" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="font-bold bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                BLC INVESTISSEMENT
              </h1>
              <p className="text-xs text-gray-600">تنظيم المناسبات المنزلية</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link to="/" className="text-gray-700 hover:text-[#f702c6] font-medium transition-colors">
              الرئيسية
            </Link>
            <a href="#services" className="text-gray-700 hover:text-[#f702c6] font-medium transition-colors">
              خدماتنا
            </a>
            <a href="#reviews" className="text-gray-700 hover:text-[#f702c6] font-medium transition-colors">
              آراء العملاء
            </a>
            <Link to="/blog" className="text-gray-700 hover:text-[#f702c6] font-medium transition-colors">
              المدونة
            </Link>
            <a href="#contact" className="text-gray-700 hover:text-[#f702c6] font-medium transition-colors">
              اتصل بنا
            </a>
            <Link
              to="/app"
              className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-6 py-2 rounded-2xl font-bold hover:shadow-xl transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" />
              دخول التطبيق
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-[#f702c6] transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t border-gray-200 pt-4 space-y-3">
            <Link
              to="/"
              className="block text-gray-700 hover:text-[#f702c6] font-medium transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              الرئيسية
            </Link>
            <a
              href="#services"
              className="block text-gray-700 hover:text-[#f702c6] font-medium transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              خدماتنا
            </a>
            <a
              href="#reviews"
              className="block text-gray-700 hover:text-[#f702c6] font-medium transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              آراء العملاء
            </a>
            <Link
              to="/blog"
              className="block text-gray-700 hover:text-[#f702c6] font-medium transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              المدونة
            </Link>
            <a
              href="#contact"
              className="block text-gray-700 hover:text-[#f702c6] font-medium transition-colors"
              onClick={() => setIsMenuOpen(false)}
            >
              اتصل بنا
            </a>
            <Link
              to="/app"
              className="block bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-6 py-3 rounded-2xl font-bold text-center"
              onClick={() => setIsMenuOpen(false)}
            >
              دخول التطبيق
            </Link>
          </nav>
        )}
      </div>
    </header>
  );
}
