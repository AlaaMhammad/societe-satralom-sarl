import { Link } from 'react-router';
import { ArrowRight, Calendar, Clock, Tag, ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { blogPosts } from '../data/blogPosts';

export function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50" dir="rtl">
      {/* Header */}
      <header className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[#f5daf2] hover:text-white mb-6 transition"
          >
            <ArrowRight className="w-5 h-5" />
            العودة للموقع
          </Link>
          <h1 className="text-5xl font-bold mb-4">مدونة SOCIETE SATRALOM SARL</h1>
          <p className="text-xl text-[#f5daf2]">
            مقالات تقنية ومعرفة برمجية من فريق خبراء التطوير
          </p>
        </div>
      </header>

      {/* Blog Posts Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <motion.article
              key={post.slug}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition group"
            >
              <Link to={`/blog/${post.slug}`} className="block">
                <div className="relative overflow-hidden h-48">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#f5f4da] text-[#8b5a8f] px-4 py-2 rounded-full font-bold text-sm">
                    {post.category}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>

                  <h2 className="text-xl font-bold text-[#8b5a8f] mb-3 line-clamp-2 group-hover:text-[#6d4570] transition">
                    {post.title}
                  </h2>

                  <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-500">{post.author}</span>
                    <span className="text-[#8b5a8f] font-medium hover:text-[#6d4570] transition flex items-center gap-2">
                      اقرأ المزيد
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* About Hoska Dev Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-br from-[#f5daf2] to-[#f5f4da] rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#8b5a8f] mb-4">
                من نحن - Hoska Dev
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                **Hoska Dev** هي شركة تطوير برمجيات رائدة متخصصة في بناء تطبيقات ويب وموبايل حديثة. 
                نستخدم أحدث التقنيات مثل React، Next.js، Node.js، وغيرها لتقديم حلول برمجية مبتكرة 
                لعملائنا حول العالم.
              </p>
              <p className="text-gray-700 leading-relaxed mb-6">
                فريقنا من المطورين المحترفين يمتلك خبرة واسعة في Full Stack Development، 
                معمارية الأنظمة، وتطوير تطبيقات قابلة للتوسع. نحن نؤمن بالجودة، الابتكار، 
                والتعلم المستمر.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="https://hoskadev.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white px-6 py-3 rounded-full font-bold hover:shadow-xl transition flex items-center gap-2"
                >
                  زر موقعنا
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/company/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border-2 border-[#8b5a8f] text-[#8b5a8f] px-6 py-3 rounded-full font-bold hover:bg-[#8b5a8f] hover:text-white transition"
                >
                  تابعنا على LinkedIn
                </a>
              </div>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600"
                alt="Hoska Dev Team"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-xl">
              <h3 className="font-bold text-[#8b5a8f] mb-2">تواصل معنا</h3>
              <p className="text-gray-700 text-sm">
                للاستفسارات عن خدماتنا أو للتعاون في مشاريع جديدة
              </p>
              <a
                href="https://hoskadev.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#8b5a8f] font-medium mt-2 inline-block hover:underline"
              >
                hoskadev.com
              </a>
            </div>

            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-xl">
              <h3 className="font-bold text-[#8b5a8f] mb-2">تابعنا</h3>
              <div className="space-y-2 text-sm text-gray-700">
                <a
                  href="https://www.linkedin.com/company/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-[#8b5a8f] transition"
                >
                  LinkedIn - Hoska Dev
                </a>
                <a
                  href="https://twitter.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-[#8b5a8f] transition"
                >
                  Twitter - @hoskadev
                </a>
                <a
                  href="https://www.facebook.com/hoskadev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:text-[#8b5a8f] transition"
                >
                  Facebook - Hoska Dev
                </a>
              </div>
            </div>

            <div className="bg-white/50 backdrop-blur-sm p-6 rounded-xl">
              <h3 className="font-bold text-[#8b5a8f] mb-2">خدماتنا</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• تطوير تطبيقات الويب</li>
                <li>• تطوير تطبيقات الموبايل</li>
                <li>• استشارات تقنية</li>
                <li>• معمارية الأنظمة</li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white py-8">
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
            <Link to="/app" className="hover:text-white transition">
              التطبيق
            </Link>
            <a
              href="https://hoskadev.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Hoska Dev
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}