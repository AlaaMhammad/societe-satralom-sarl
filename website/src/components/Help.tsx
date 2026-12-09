import logoImage from 'figma:asset/e341f519b579ef1ef1f5d96176edd756e36916cf.png';
import { ChevronRight, Phone, MessageSquare, Mail, Globe, Clock, HelpCircle } from 'lucide-react';
import { useState } from 'react';

interface HelpProps {
  onBack: () => void;
}

export function Help({ onBack }: HelpProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      question: 'كيف يمكنني حجز خدمة تركيب ستائر؟',
      answer: 'يمكنك حجز خدمة تركيب الستائر بسهولة عن طريق اختيار نوع الخدمة من الصفحة الرئيسية، ثم تعبئة معلومات الحجز واختيار الموعد المناسب. سيتم تأكيد الحجز فوراً.'
    },
    {
      question: 'ما هي مدة تنفيذ خدمات التركيب؟',
      answer: 'تعتمد المدة على حجم المشروع ونوع الخدمة. عادة ما يستغرق تركيب الستائر العادية من 2-4 ساعات، بينما المشاريع الكبيرة قد تستغرق يوماً كاملاً.'
    },
    {
      question: 'ما هي طرق الدفع المتاحة؟',
      answer: 'حالياً نقبل الدفع نقداً فقط بعد الانتهاء من خدمة التركيب. جميع الأسعار المعروضة شاملة ضريبة القيمة المضافة 15%.'
    },
    {
      question: 'هل يمكنني إلغاء أو تعديل موعد الحجز؟',
      answer: 'نعم، يمكنك إلغاء أو تعديل الحجز قبل 24 ساعة من الموعد المحدد دون أي رسوم إضافية. للتعديل يرجى التواصل معنا عبر الهاتف أو البريد الإلكتروني.'
    },
    {
      question: 'هل توفرون مواد التركيب والمعدات؟',
      answer: 'نعم، نوفر جميع مواد التركيب والمعدات اللازمة. نستخدم أدوات تركيب احترافية وقطع غيار أصلية.'
    },
    {
      question: 'ما الذي تشمله خدمة التركيب؟',
      answer: 'تشمل القياس الدقيق، تركيب القضبان أو السكك، تركيب الستائر، التأكد من سلامة التركيب، وتنظيف مكان العمل بعد الانتهاء.'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <button
            onClick={onBack}
            className="mb-4 text-[#f5daf2] hover:text-white flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <div>
              <h1 className="text-2xl">المساعدة والدعم</h1>
              <p className="text-[#f5daf2] text-sm">نحن هنا للمساعدة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Methods */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#f5daf2] mb-6">
          <h2 className="text-lg text-[#8b5a8f] mb-4 flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            تواصل معنا
          </h2>

          <div className="space-y-3">
            <a
              href="tel:+966500000000"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#f5f4da] to-[#fefce8] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Phone className="w-6 h-6 text-[#8b5a8f]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">الهاتف</p>
                <p className="text-[#8b5a8f] font-medium">+966 50 000 0000</p>
              </div>
            </a>

            <a
              href="mailto:contact@satralomsarl.shop"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#f5daf2] to-[#f8e5f6] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Mail className="w-6 h-6 text-[#8b5a8f]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">البريد الإلكتروني</p>
                <p className="text-[#8b5a8f] font-medium">contact@satralomsarl.shop</p>
              </div>
            </a>

            <a
              href="https://satralomsarl.site"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#f5daf2] to-[#f8e5f6] rounded-xl hover:shadow-md transition-all"
            >
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Globe className="w-6 h-6 text-[#8b5a8f]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">الموقع الإلكتروني</p>
                <p className="text-[#8b5a8f] font-medium">satralomsarl.site</p>
              </div>
            </a>

            <div className="flex items-center gap-4 p-4 bg-gradient-to-r from-[#f5daf2] to-[#f8e5f6] rounded-xl">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center">
                <Clock className="w-6 h-6 text-[#8b5a8f]" />
              </div>
              <div>
                <p className="text-sm text-gray-600">ساعات العمل</p>
                <p className="text-[#8b5a8f] font-medium">السبت - الخميس: 8 ص - 8 م</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs */}
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#f5daf2]">
          <h2 className="text-lg text-[#8b5a8f] mb-4 flex items-center gap-2">
            <HelpCircle className="w-5 h-5" />
            الأسئلة الشائعة
          </h2>

          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div key={index} className="border-2 border-[#f5daf2] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 hover:bg-[#f5daf2] hover:bg-opacity-20 transition-colors"
                >
                  <span className="text-right text-[#8b5a8f] font-medium">{faq.question}</span>
                  <ChevronRight 
                    className={`w-5 h-5 text-[#8b5a8f] transform transition-transform ${
                      openFaq === index ? 'rotate-90' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <div className="p-4 pt-0 text-gray-700 text-sm leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Service Info */}
        <div className="mt-6 bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-2xl p-6 border-2 border-[#f5daf2]">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0 p-1">
              <img src={logoImage} alt="SOCIETE SATRALOM SARL" className="w-full h-full object-contain" />
            </div>
            <div>
              <h3 className="text-[#8b5a8f] font-medium mb-2">SOCIETE SATRALOM SARL</h3>
              <p className="text-sm text-gray-700 leading-relaxed mb-3">
                نحن متخصون في خدمات تركيب الستائر والمفروشات بأحدث المعدات والتقنيات. فريقنا من المحترفين جاهز لخدمتك.
              </p>
              <ul className="space-y-1 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full"></span>
                  تركيب احترافي عالي الجودة
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full"></span>
                  معدات ومواد تركيب حديثة
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full"></span>
                  أسعار تنافسية ومناسبة
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}