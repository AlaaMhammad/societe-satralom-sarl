import { useState } from 'react';
import { Link } from 'react-router';
import { 
  Menu, X, ChevronDown, Star, Check, Quote, Download, 
  Mail, Phone, MapPin, Facebook, Instagram, Twitter,
  Smartphone, Clock, Shield, Award, Users, TrendingUp,
  ChevronRight, Send, ExternalLink
} from 'lucide-react';
import { motion } from 'motion/react';
import logoImage from 'figma:asset/e341f519b579ef1ef1f5d96176edd756e36916cf.png';

export function LandingPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 3000);
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const testimonials = [
    {
      name: 'أحمد العمري',
      role: 'مالك فيلا',
      rating: 5,
      comment: 'خدمة ممتازة واحترافية عالية. فريق العمل محترف جداً والنتيجة فاقت التوقعات. أنصح الجميع بالتعامل معهم!',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100'
    },
    {
      name: 'فاطمة السعيد',
      rating: 5,
      role: 'صاحبة شقة',
      comment: 'تطبيق سهل الاستخدام ومريح جداً. حجزت الخدمة وتم التركيب في الوقت المحدد. الستائر جميلة جداً وجودة عالية.',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100'
    },
    {
      name: 'محمد الراشد',
      role: 'مدير مكتب',
      rating: 5,
      comment: 'ركبنا ستائر رول لجميع مكاتبنا والنتيجة رائعة. الأسعار معقولة والخدمة سريعة. شكراً لفريق SOCIETE SATRALOM SARL!',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100'
    },
    {
      name: 'نورة الخالدي',
      role: 'صاحبة صالون',
      rating: 5,
      comment: 'الستائر المخصصة التي صمموها لصالوني جميلة جداً. التطبيق يسهل التواصل ومتابعة الطلب. تجربة رائعة!',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100'
    }
  ];

  const features = [
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: 'سهل الاستخدام',
      description: 'واجهة بسيطة ومريحة لحجز الخدمات بضغطة زر'
    },
    {
      icon: <Clock className="w-8 h-8" />,
      title: 'خدمة سريعة',
      description: 'نلتزم بالمواعيد المحددة ونقدم خدمة سريعة وفعالة'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'جودة عالية',
      description: 'نستخدم أجود الخامات ونضمن جودة العمل'
    },
    {
      icon: <Award className="w-8 h-8" />,
      title: 'فريق محترف',
      description: 'فريق عمل مدرب على أعلى مستوى من الاحترافية'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'دعم متواصل',
      description: 'خدمة عملاء متاحة للرد على استفساراتكم'
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      title: 'أسعار تنافسية',
      description: 'أسعار مناسبة مع جودة لا تقبل المساومة'
    }
  ];

  const services = [
    {
      title: 'تركيب الستائر',
      description: 'تركيب ستائر فاخرة بجميع الأنواع والتصاميم',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400',
      price: 'من 500 ريال'
    },
    {
      title: 'ستائر رول وأفقية',
      description: 'ستائر عملية مثالية للمكاتب والمنازل الحديثة',
      image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?w=400',
      price: 'من 350 ريال'
    },
    {
      title: 'تنجيد مفروشات',
      description: 'تنجيد الكنب والكراسي بأجود الخامات',
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400',
      price: 'من 800 ريال'
    },
    {
      title: 'تصميم ستائر مخصصة',
      description: 'تصميم وتنفيذ ستائر حسب رغبتك',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
      price: 'حسب التصميم'
    },
    {
      title: 'أنظمة ذكية وموتورات',
      description: 'ستائر ذكية يمكن التحكم بها بالريموت',
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400',
      price: 'من 1500 ريال'
    }
  ];

  return (
    <div className="min-h-screen bg-white" dir="rtl">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1 shadow-md">
                <img src={logoImage} alt="SOCIETE SATRALOM SARL" className="w-full h-full object-contain" />
              </div>
              <div>
                <h1 className="font-bold text-[#8b5a8f]">SOCIETE SATRALOM SARL</h1>
                <p className="text-xs text-gray-600">تركيب ستائر ومفروشات</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#home" className="text-gray-700 hover:text-[#8b5a8f] transition">الرئيسية</a>
              <a href="#services" className="text-gray-700 hover:text-[#8b5a8f] transition">الخدمات</a>
              <a href="#features" className="text-gray-700 hover:text-[#8b5a8f] transition">المميزات</a>
              <a href="#testimonials" className="text-gray-700 hover:text-[#8b5a8f] transition">آراء العملاء</a>
              <Link to="/blog" className="text-gray-700 hover:text-[#8b5a8f] transition">المدونة</Link>
              <a href="#contact" className="text-gray-700 hover:text-[#8b5a8f] transition">تواصل معنا</a>
              <Link 
                to="/app" 
                className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white px-6 py-2 rounded-full hover:shadow-lg transition"
              >
                دخول التطبيق
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="md:hidden py-4 space-y-2"
            >
              <a href="#home" className="block py-2 text-gray-700 hover:text-[#8b5a8f]">الرئيسية</a>
              <a href="#services" className="block py-2 text-gray-700 hover:text-[#8b5a8f]">الخدمات</a>
              <a href="#features" className="block py-2 text-gray-700 hover:text-[#8b5a8f]">المميزات</a>
              <a href="#testimonials" className="block py-2 text-gray-700 hover:text-[#8b5a8f]">آراء العملاء</a>
              <Link to="/blog" className="block py-2 text-gray-700 hover:text-[#8b5a8f]">المدونة</Link>
              <a href="#contact" className="block py-2 text-gray-700 hover:text-[#8b5a8f]">تواصل معنا</a>
              <Link 
                to="/app" 
                className="block bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white px-6 py-2 rounded-full text-center"
              >
                دخول التطبيق
              </Link>
            </motion.div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 bg-gradient-to-br from-[#f5daf2] via-white to-[#f5f4da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold text-[#8b5a8f] mb-6">
                جمّل منزلك بأفضل الستائر والمفروشات
              </h1>
              <p className="text-xl text-gray-700 mb-8">
                تطبيق SATRALOM يوفر لك أفضل خدمات تركيب الستائر وتنجيد المفروشات بجودة عالية وأسعار تنافسية
              </p>
              <div className="flex gap-4">
                <a
                  href="#download"
                  className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white px-8 py-4 rounded-full text-lg hover:shadow-xl transition flex items-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  حمّل التطبيق الآن
                </a>
                <Link
                  to="/app"
                  className="border-2 border-[#8b5a8f] text-[#8b5a8f] px-8 py-4 rounded-full text-lg hover:bg-[#8b5a8f] hover:text-white transition"
                >
                  جرّب التطبيق
                </Link>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=600"
                alt="ستائر فاخرة"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#f5f4da] rounded-full flex items-center justify-center">
                    <Star className="w-6 h-6 text-[#8b5a8f]" fill="currentColor" />
                  </div>
                  <div>
                    <p className="font-bold text-[#8b5a8f]">+500 عميل سعيد</p>
                    <p className="text-sm text-gray-600">تقييم 5 نجوم</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#8b5a8f] mb-4">خدماتنا المتميزة</h2>
            <p className="text-xl text-gray-600">نقدم مجموعة واسعة من خدمات الستائر والمفروشات</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition group"
              >
                <div className="relative overflow-hidden h-48">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-[#f5f4da] text-[#8b5a8f] px-4 py-2 rounded-full font-bold">
                    {service.price}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-[#8b5a8f] mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <Link
                    to="/app"
                    className="text-[#8b5a8f] font-medium flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    احجز الآن
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#8b5a8f] mb-4">لماذا تختار SOCIETE SATRALOM SARL؟</h2>
            <p className="text-xl text-gray-600">مميزات تجعلنا الخيار الأمثل</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="bg-gradient-to-br from-[#f5daf2] to-[#f5f4da] p-8 rounded-2xl hover:shadow-xl transition"
              >
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#8b5a8f] mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#8b5a8f] mb-2">{feature.title}</h3>
                <p className="text-gray-700">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-20 bg-gradient-to-br from-[#8b5a8f] to-[#6d4570] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">ماذا يقول عملاؤنا</h2>
            <p className="text-xl text-[#f5daf2]">تجارب حقيقية من عملاء راضين</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl"
              >
                <div className="flex items-center gap-3 mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-[#f5daf2]">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#f5f4da] text-[#f5f4da]" />
                  ))}
                </div>
                <p className="text-sm text-white/90 leading-relaxed">{testimonial.comment}</p>
                <Quote className="w-8 h-8 text-[#f5f4da] opacity-50 mt-4" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section id="download" className="py-20 bg-gradient-to-br from-[#f5daf2] to-[#f5f4da]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-4xl font-bold text-[#8b5a8f] mb-6">
                حمّل التطبيق الآن واستمتع بالخدمة
              </h2>
              <p className="text-xl text-gray-700 mb-8">
                متوفر قريباً على جميع المنصات. سجل الآن لتكون من أوائل المستخدمين!
              </p>
              <div className="flex gap-4">
                <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-900 transition">
                  <Download className="w-6 h-6" />
                  <div className="text-right">
                    <p className="text-xs">حمّل من</p>
                    <p className="font-bold">App Store</p>
                  </div>
                </button>
                <button className="bg-black text-white px-6 py-3 rounded-xl flex items-center gap-3 hover:bg-gray-900 transition">
                  <Download className="w-6 h-6" />
                  <div className="text-right">
                    <p className="text-xs">حمّل من</p>
                    <p className="font-bold">Google Play</p>
                  </div>
                </button>
              </div>
              <p className="mt-6 text-gray-600">
                أو <Link to="/app" className="text-[#8b5a8f] font-bold hover:underline">جرّب النسخة التجريبية الآن</Link>
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600"
                alt="تطبيق الموبايل"
                className="rounded-3xl shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-4xl font-bold text-[#8b5a8f] mb-6">تواصل معنا</h2>
              <p className="text-xl text-gray-600 mb-8">
                نحن هنا لخدمتك. تواصل معنا للاستفسارات أو الحجوزات
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center text-[#8b5a8f]">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#8b5a8f] mb-1">الهاتف</h3>
                    <p className="text-gray-600" dir="ltr">+966 50 123 4567</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#f5f4da] rounded-xl flex items-center justify-center text-[#8b5a8f]">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#8b5a8f] mb-1">البريد الإلكتروني</h3>
                    <p className="text-gray-600">info@satralomsarl.shop</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center text-[#8b5a8f]">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#8b5a8f] mb-1">العنوان</h3>
                    <p className="text-gray-600">الرياض، المملكة العربية السعودية</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <a href="#" className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center text-[#8b5a8f] hover:bg-[#8b5a8f] hover:text-white transition">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-[#f5f4da] rounded-xl flex items-center justify-center text-[#8b5a8f] hover:bg-[#8b5a8f] hover:text-white transition">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center text-[#8b5a8f] hover:bg-[#8b5a8f] hover:text-white transition">
                  <Twitter className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div>
              <form onSubmit={handleSubmit} className="bg-gradient-to-br from-[#f5daf2] to-[#f5f4da] p-8 rounded-2xl">
                <div className="space-y-4">
                  <div>
                    <label className="block text-[#8b5a8f] font-medium mb-2">الاسم</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-white bg-white/50 focus:border-[#8b5a8f] outline-none transition"
                      placeholder="أدخل اسمك"
                    />
                  </div>

                  <div>
                    <label className="block text-[#8b5a8f] font-medium mb-2">البريد الإلكتروني</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-white bg-white/50 focus:border-[#8b5a8f] outline-none transition"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-[#8b5a8f] font-medium mb-2">رقم الهاتف</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="w-full px-4 py-3 rounded-xl border-2 border-white bg-white/50 focus:border-[#8b5a8f] outline-none transition"
                      placeholder="+966 XX XXX XXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-[#8b5a8f] font-medium mb-2">الرسالة</label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border-2 border-white bg-white/50 focus:border-[#8b5a8f] outline-none transition resize-none"
                      placeholder="اكتب رسالتك هنا..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white py-4 rounded-xl font-bold hover:shadow-xl transition flex items-center justify-center gap-2"
                  >
                    <Send className="w-5 h-5" />
                    إرسال الرسالة
                  </button>

                  {formSubmitted && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-green-100 text-green-700 p-4 rounded-xl text-center font-medium"
                    >
                      ✓ تم إرسال رسالتك بنجاح! سنتواصل معك قريباً
                    </motion.div>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1.5">
                  <img src={logoImage} alt="SOCIETE SATRALOM SARL" className="w-full h-full object-contain" />
                </div>
                <div>
                  <h3 className="font-bold">SOCIETE SATRALOM SARL</h3>
                  <p className="text-xs text-[#f5daf2]">تركيب ستائر ومفروشات</p>
                </div>
              </div>
              <p className="text-sm text-[#f5daf2]">
                نقدم أفضل خدمات تركيب الستائر وتنجيد المفروشات بجودة عالية وأسعار تنافسية
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">روابط سريعة</h3>
              <div className="space-y-2 text-sm text-[#f5daf2]">
                <a href="#home" className="block hover:text-white transition">الرئيسية</a>
                <a href="#services" className="block hover:text-white transition">الخدمات</a>
                <a href="#features" className="block hover:text-white transition">المميزات</a>
                <Link to="/app" className="block hover:text-white transition">التطبيق</Link>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">خدماتنا</h3>
              <div className="space-y-2 text-sm text-[#f5daf2]">
                <p>تركيب الستائر</p>
                <p>ستائر رول وأفقية</p>
                <p>تنجيد مفروشات</p>
                <p>تصميم مخصص</p>
                <p>أنظمة ذكية</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold mb-4">تواصل معنا</h3>
              <div className="space-y-2 text-sm text-[#f5daf2]">
                <p>info@satralomsarl.shop</p>
                <p dir="ltr">+966 50 123 4567</p>
                <p>الرياض، السعودية</p>
                <Link to="/blog" className="block hover:text-white transition mt-4">
                  المدونة <ExternalLink className="w-3 h-3 inline" />
                </Link>
              </div>
            </div>
          </div>

          <div className="border-t border-white/20 pt-8 text-center text-sm text-[#f5daf2]">
            <p>© 2026 SOCIETE SATRALOM SARL. جميع الحقوق محفوظة</p>
            <p className="mt-2">موقع مطور بواسطة <a href="https://hoskadev.com/" target="_blank" rel="noopener noreferrer" className="text-white font-bold hover:underline">Hoska Dev</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}