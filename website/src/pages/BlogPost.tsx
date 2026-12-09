import { useParams, useNavigate } from 'react-router';
import { ArrowRight, Calendar, Clock, User, Share2, Facebook, Twitter, Linkedin } from 'lucide-react';
import { blogPosts } from '../data/blogPosts';
import logoImage from 'figma:asset/bae127f3ffc74b43e1e853f564a0b3904ded454b.png';

export function BlogPost() {
  const { slug } = useParams();
  const navigate = useNavigate();
  
  const post = blogPosts.find(p => p.slug === slug);
  
  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">المقال غير موجود</h1>
          <button
            onClick={() => navigate('/blog')}
            className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-6 py-3 rounded-2xl font-bold"
          >
            العودة للمدونة
          </button>
        </div>
      </div>
    );
  }

  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';
  const shareText = post.title;

  // Convert markdown-style content to formatted text
  const renderContent = (content: string) => {
    const lines = content.split('\n');
    const elements: JSX.Element[] = [];
    let key = 0;

    lines.forEach((line, index) => {
      // Headings
      if (line.startsWith('# ')) {
        elements.push(
          <h1 key={key++} className="text-4xl font-bold mt-8 mb-4 bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
            {line.replace('# ', '')}
          </h1>
        );
      } else if (line.startsWith('## ')) {
        elements.push(
          <h2 key={key++} className="text-3xl font-bold mt-8 mb-4 text-gray-900">
            {line.replace('## ', '')}
          </h2>
        );
      } else if (line.startsWith('### ')) {
        elements.push(
          <h3 key={key++} className="text-2xl font-bold mt-6 mb-3 text-gray-900">
            {line.replace('### ', '')}
          </h3>
        );
      }
      // Code blocks
      else if (line.startsWith('```')) {
        // Skip code block markers
        return;
      }
      // Bold **text**
      else if (line.includes('**')) {
        const parts = line.split('**');
        const formatted = parts.map((part, i) => 
          i % 2 === 0 ? part : <strong key={i} className="font-bold">{part}</strong>
        );
        elements.push(
          <p key={key++} className="text-gray-700 leading-relaxed mb-4 text-lg">
            {formatted}
          </p>
        );
      }
      // Links [text](url)
      else if (line.includes('[') && line.includes('](')) {
        const regex = /\[([^\]]+)\]\(([^)]+)\)/g;
        const parts: (string | JSX.Element)[] = [];
        let lastIndex = 0;
        let match;

        while ((match = regex.exec(line)) !== null) {
          if (match.index > lastIndex) {
            parts.push(line.substring(lastIndex, match.index));
          }
          parts.push(
            <a
              key={key++}
              href={match[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#f702c6] hover:text-[#d801a7] font-bold underline transition-colors"
            >
              {match[1]}
            </a>
          );
          lastIndex = regex.lastIndex;
        }
        
        if (lastIndex < line.length) {
          parts.push(line.substring(lastIndex));
        }

        elements.push(
          <p key={key++} className="text-gray-700 leading-relaxed mb-4 text-lg">
            {parts}
          </p>
        );
      }
      // Regular paragraphs
      else if (line.trim() !== '' && !line.startsWith('-') && !line.startsWith('*')) {
        elements.push(
          <p key={key++} className="text-gray-700 leading-relaxed mb-4 text-lg">
            {line}
          </p>
        );
      }
      // Empty lines
      else if (line.trim() === '') {
        elements.push(<div key={key++} className="h-2"></div>);
      }
    });

    return elements;
  };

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
                <p className="text-xs text-gray-600">مدونة التقنية</p>
              </div>
            </div>

            <button
              onClick={() => navigate('/blog')}
              className="bg-gradient-to-r from-[#f702c6] to-[#d801a7] text-white px-6 py-2.5 rounded-2xl font-bold hover:shadow-xl transition-all flex items-center gap-2"
            >
              <ArrowRight className="w-4 h-4" />
              العودة للمدونة
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Image */}
      <div className="relative h-96 overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        
        {/* Tags */}
        <div className="absolute top-8 right-8 flex flex-wrap gap-2">
          {post.tags.map((tag, index) => (
            <span
              key={index}
              className="px-4 py-2 bg-white/90 backdrop-blur-sm text-sm font-bold text-[#f702c6] rounded-full shadow-lg"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Article Header */}
      <article className="max-w-4xl mx-auto px-4 -mt-32 relative z-10">
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 border-2 border-pink-100">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
            {post.title}
          </h1>

          {/* Meta Info */}
          <div className="flex flex-wrap items-center gap-6 mb-8 pb-8 border-b-2 border-pink-100">
            <div className="flex items-center gap-2">
              <User className="w-5 h-5 text-[#f702c6]" />
              <span className="font-medium text-gray-900">{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#f702c6]" />
              <span className="text-gray-600">{post.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#f702c6]" />
              <span className="text-gray-600">{post.readTime}</span>
            </div>
          </div>

          {/* Share Buttons */}
          <div className="mb-8 p-6 bg-gradient-to-br from-pink-50 to-purple-50 rounded-2xl border-2 border-pink-200">
            <div className="flex items-center gap-4 flex-wrap">
              <Share2 className="w-5 h-5 text-[#f702c6]" />
              <span className="font-bold text-gray-900">شارك المقال:</span>
              <div className="flex gap-2">
                <a
                  href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-xl flex items-center justify-center hover:scale-110 transition-all shadow-md"
                >
                  <Facebook className="w-5 h-5 text-blue-600" />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-xl flex items-center justify-center hover:scale-110 transition-all shadow-md"
                >
                  <Twitter className="w-5 h-5 text-sky-500" />
                </a>
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-white rounded-xl flex items-center justify-center hover:scale-110 transition-all shadow-md"
                >
                  <Linkedin className="w-5 h-5 text-blue-700" />
                </a>
              </div>
            </div>
          </div>

          {/* Article Content */}
          <div className="prose prose-lg max-w-none">
            {renderContent(post.content)}
          </div>
        </div>

        {/* Related Posts / CTA */}
        <div className="mt-12 bg-gradient-to-r from-[#f702c6] to-[#d801a7] rounded-3xl p-8 md:p-12 text-center shadow-2xl">
          <h3 className="text-3xl font-bold text-white mb-4">
            هل أعجبك المقال؟
          </h3>
          <p className="text-white/90 text-lg mb-6">
            تابع المزيد من المقالات التقنية من فريق Hoska Dev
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
              onClick={() => navigate('/blog')}
              className="border-2 border-white text-white px-8 py-4 rounded-2xl font-bold hover:bg-white hover:text-[#f702c6] transition-all"
            >
              المزيد من المقالات
            </button>
          </div>
        </div>

        {/* Author Bio */}
        <div className="mt-12 mb-12 bg-white rounded-3xl shadow-xl p-8 border-2 border-pink-100">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[#f702c6] to-[#d801a7] rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg p-4">
              <img src={logoImage} alt="Hoska Dev" className="w-full h-full object-contain" />
            </div>
            <div>
              <h4 className="font-bold text-xl mb-2 bg-gradient-to-r from-[#f702c6] to-[#d801a7] bg-clip-text text-transparent">
                فريق Hoska Dev
              </h4>
              <p className="text-gray-700 leading-relaxed mb-4">
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-[#f702c6] hover:text-[#d801a7] font-bold transition-colors"
                >
                  Hoska Dev
                </a>
                {' '}هي شركة متخصصة في تطوير تطبيقات الويب والموبايل الحديثة. نحن نقدم حلولاً برمجية مبتكرة وعالية الجودة لعملائنا حول العالم. تابعنا للحصول على محتوى تقني قيم ومفيد!
              </p>
              <div className="flex gap-3">
                <a 
                  href="https://hoskadev.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-[#f702c6] hover:text-[#d801a7] transition-colors"
                >
                  الموقع الرسمي →
                </a>
                <a 
                  href="https://www.linkedin.com/company/hoskadev" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-[#f702c6] hover:text-[#d801a7] transition-colors"
                >
                  LinkedIn →
                </a>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 mt-12">
        <div className="max-w-7xl mx-auto text-center">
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
