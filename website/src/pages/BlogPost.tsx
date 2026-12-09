import { useParams, Link, Navigate } from 'react-router';
import { ArrowRight, Calendar, Clock, Tag, Share2, ExternalLink, Twitter, Facebook, Linkedin } from 'lucide-react';
import { motion } from 'motion/react';
import { blogPosts } from '../data/blogPosts';

export function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const otherPosts = blogPosts.filter(p => p.slug !== slug);

  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#f5daf2] hover:text-white mb-6 transition"
          >
            <ArrowRight className="w-5 h-5" />
            العودة للمدونة
          </Link>

          <div className="flex items-center gap-4 text-sm text-[#f5daf2] mb-4">
            <div className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              <span>{post.date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{post.readTime}</span>
            </div>
            <div className="flex items-center gap-1">
              <Tag className="w-4 h-4" />
              <span>{post.category}</span>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">{post.title}</h1>
          <p className="text-xl text-[#f5daf2]">{post.excerpt}</p>

          <div className="flex items-center justify-between mt-6">
            <span className="text-sm">{post.author}</span>
            <div className="flex gap-2">
              <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/20 transition">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl overflow-hidden shadow-2xl"
        >
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-96 object-cover"
          />
        </motion.div>
      </div>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
          <div 
            className="prose prose-lg max-w-none"
            style={{
              direction: 'rtl',
              textAlign: 'right'
            }}
          >
            {post.content.split('\n').map((paragraph, index) => {
              // Handle headings
              if (paragraph.startsWith('# ')) {
                return (
                  <h1 key={index} className="text-4xl font-bold text-[#8b5a8f] mt-8 mb-4">
                    {paragraph.replace('# ', '')}
                  </h1>
                );
              }
              if (paragraph.startsWith('## ')) {
                return (
                  <h2 key={index} className="text-3xl font-bold text-[#8b5a8f] mt-8 mb-4">
                    {paragraph.replace('## ', '')}
                  </h2>
                );
              }
              if (paragraph.startsWith('### ')) {
                return (
                  <h3 key={index} className="text-2xl font-bold text-[#8b5a8f] mt-6 mb-3">
                    {paragraph.replace('### ', '')}
                  </h3>
                );
              }

              // Handle links with special styling for Hoska Dev
              if (paragraph.includes('[Hoska Dev](https://hoskadev.com/)')) {
                const parts = paragraph.split(/(\*\*\[Hoska Dev\]\(https:\/\/hoskadev\.com\/\)\*\*)/g);
                return (
                  <p key={index} className="text-gray-700 leading-relaxed mb-4">
                    {parts.map((part, i) => {
                      if (part === '**[Hoska Dev](https://hoskadev.com/)**') {
                        return (
                          <a
                            key={i}
                            href="https://hoskadev.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#8b5a8f] hover:text-[#6d4570] transition inline-flex items-center gap-1 underline decoration-2 decoration-[#f5f4da]"
                          >
                            Hoska Dev
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        );
                      }
                      return <span key={i}>{part}</span>;
                    })}
                  </p>
                );
              }

              // Handle other links
              if (paragraph.includes('[LinkedIn]') || paragraph.includes('[Twitter]') || paragraph.includes('[Facebook]')) {
                const linkedinMatch = paragraph.match(/\[LinkedIn\]\((.*?)\)/);
                const twitterMatch = paragraph.match(/\[Twitter\]\((.*?)\)/);
                const facebookMatch = paragraph.match(/\[Facebook\]\((.*?)\)/);
                const hoskaMatch = paragraph.match(/\[hoskadev\.com\]\((.*?)\)/);

                return (
                  <p key={index} className="text-gray-700 leading-relaxed mb-4">
                    {paragraph.split(/(\[.*?\]\(.*?\))/g).map((part, i) => {
                      if (linkedinMatch && part === `[LinkedIn](${linkedinMatch[1]})`) {
                        return (
                          <a
                            key={i}
                            href={linkedinMatch[1]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8b5a8f] hover:text-[#6d4570] underline"
                          >
                            LinkedIn
                          </a>
                        );
                      }
                      if (twitterMatch && part === `[Twitter](${twitterMatch[1]})`) {
                        return (
                          <a
                            key={i}
                            href={twitterMatch[1]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8b5a8f] hover:text-[#6d4570] underline"
                          >
                            Twitter
                          </a>
                        );
                      }
                      if (facebookMatch && part === `[Facebook](${facebookMatch[1]})`) {
                        return (
                          <a
                            key={i}
                            href={facebookMatch[1]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#8b5a8f] hover:text-[#6d4570] underline"
                          >
                            Facebook
                          </a>
                        );
                      }
                      if (hoskaMatch && part === `[hoskadev.com](${hoskaMatch[1]})`) {
                        return (
                          <a
                            key={i}
                            href={hoskaMatch[1]}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-bold text-[#8b5a8f] hover:text-[#6d4570] underline"
                          >
                            hoskadev.com
                          </a>
                        );
                      }
                      return <span key={i}>{part}</span>;
                    })}
                  </p>
                );
              }

              // Handle regular paragraphs
              if (paragraph.trim() && !paragraph.startsWith('#')) {
                return (
                  <p key={index} className="text-gray-700 leading-relaxed mb-4">
                    {paragraph}
                  </p>
                );
              }

              return null;
            })}
          </div>

          {/* Hoska Dev CTA */}
          <div className="mt-12 bg-gradient-to-br from-[#f5daf2] to-[#f5f4da] rounded-2xl p-8">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-[#8b5a8f] to-[#6d4570] rounded-2xl flex items-center justify-center text-white text-2xl">
                💻
              </div>
              <div>
                <h3 className="text-2xl font-bold text-[#8b5a8f]">هل تحتاج لخدمات تطوير؟</h3>
                <p className="text-gray-700">Hoska Dev جاهزة لمساعدتك في مشروعك القادم</p>
              </div>
            </div>
            <p className="text-gray-700 mb-6">
              نحن في **Hoska Dev** نقدم خدمات تطوير تطبيقات الويب والموبايل باستخدام أحدث التقنيات.
              سواء كنت تحتاج لتطبيق React، نظام backend متقدم، أو استشارات تقنية، فريقنا هنا لمساعدتك.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white px-6 py-3 rounded-full font-bold hover:shadow-xl transition inline-flex items-center gap-2"
              >
                زر موقعنا
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/company/hoskadev"
                target="_blank"
                rel="noopener noreferrer"
                className="border-2 border-[#8b5a8f] text-[#8b5a8f] px-6 py-3 rounded-full font-bold hover:bg-[#8b5a8f] hover:text-white transition inline-flex items-center gap-2"
              >
                تواصل معنا
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Social Share */}
          <div className="mt-8 flex items-center justify-between pt-8 border-t border-gray-200">
            <span className="text-gray-600 font-medium">شارك المقال:</span>
            <div className="flex gap-3">
              <button className="w-10 h-10 bg-[#f5daf2] rounded-full flex items-center justify-center text-[#8b5a8f] hover:bg-[#8b5a8f] hover:text-white transition">
                <Twitter className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-[#f5f4da] rounded-full flex items-center justify-center text-[#8b5a8f] hover:bg-[#8b5a8f] hover:text-white transition">
                <Facebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-[#f5daf2] rounded-full flex items-center justify-center text-[#8b5a8f] hover:bg-[#8b5a8f] hover:text-white transition">
                <Linkedin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Related Posts */}
      {otherPosts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <h2 className="text-3xl font-bold text-[#8b5a8f] mb-8">مقالات ذات صلة</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {otherPosts.slice(0, 2).map((relatedPost) => (
              <Link
                key={relatedPost.slug}
                to={`/blog/${relatedPost.slug}`}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={relatedPost.image}
                    alt={relatedPost.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{relatedPost.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{relatedPost.readTime}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#8b5a8f] mb-2 line-clamp-2">
                    {relatedPost.title}
                  </h3>
                  <p className="text-gray-600 line-clamp-2">{relatedPost.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-[#f5daf2]">
            © 2026 SOCIETE SATRALOM SARL. جميع الحقوق محفوظة
          </p>
          <p className="mt-2 text-sm">
            مدونة مطورة بواسطة{' '}
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-bold hover:underline"
            >
              Hoska Dev
            </a>
          </p>
          <div className="mt-4 flex justify-center gap-4 text-sm">
            <Link to="/" className="hover:text-white transition">
              الموقع الرئيسي
            </Link>
            <Link to="/blog" className="hover:text-white transition">
              المدونة
            </Link>
            <Link to="/app" className="hover:text-white transition">
              التطبيق
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
