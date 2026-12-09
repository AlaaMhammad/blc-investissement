import { useNavigate } from 'react-router';
import { ArrowRight, Calendar, Clock, User, Tag, BookOpen } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import logoImage from 'figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png';

export function BlogPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-white" dir="rtl">
      {/* Navigation */}
      <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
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

            <button
              onClick={() => navigate('/')}
              className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-6 py-2.5 rounded-2xl font-bold hover:shadow-xl transition-all flex items-center gap-2"
            >
              <ArrowRight className="w-4 h-4" />
              العودة للرئيسية
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-md mb-6">
            <BookOpen className="w-4 h-4 text-[#f702c6]" />
            <span className="text-sm font-medium text-gray-700">مدونة التقنية</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
              مدونة البرمجة
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            مقالات تقنية متخصصة في تطوير الويب والتطبيقات من خبراء{' '}
            <a 
              href="https://hoskadev.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[#f702c6] hover:text-[#d801a7] font-bold transition-colors"
            >
              Hoska Dev
            </a>
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <article
                key={post.slug}
                className="bg-white rounded-3xl shadow-xl border-2 border-pink-100 overflow-hidden hover:scale-105 transition-all duration-300 cursor-pointer group"
                onClick={() => navigate(`/blog/${post.slug}`)}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <div className="flex flex-wrap gap-2">
                      {post.tags.slice(0, 2).map((tag, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-bold text-[#f702c6] rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h2 className="text-xl font-bold mb-3 text-gray-900 line-clamp-2 group-hover:text-[#f702c6] transition-colors">
                    {post.title}
                  </h2>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <User className="w-4 h-4 text-[#f702c6]" />
                      <span className="text-sm font-medium text-gray-700">{post.author}</span>
                    </div>
                    
                    <button className="text-[#f702c6] hover:text-[#d801a7] font-bold text-sm flex items-center gap-1 group-hover:gap-2 transition-all">
                      اقرأ المزيد
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-3xl p-12 text-center shadow-2xl">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            هل تحتاج لتطوير مشروعك؟
          </h2>
          <p className="text-white/90 text-lg mb-8">
            تواصل مع خبراء Hoska Dev للحصول على استشارة مجانية
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#f702c6] px-8 py-4 rounded-2xl font-bold hover:shadow-2xl transition-all"
            >
              زيارة Hoska Dev
            </a>
            <button
              onClick={() => navigate('/')}
              className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-[#f702c6] transition-all"
            >
              العودة للموقع
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center p-2">
              <img src={logoImage} alt="BLC" className="w-full h-full object-contain" />
            </div>
            <div className="text-right">
              <h3 className="font-bold">BLC INVESTISSEMENT</h3>
              <p className="text-xs text-gray-400">تنظيم المناسبات</p>
            </div>
          </div>
          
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
      </footer>
    </div>
  );
}
