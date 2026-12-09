import { ChevronRight, FileText, CheckCircle, XCircle, AlertCircle, Scale, Clock } from 'lucide-react';

interface TermsProps {
  onBack: () => void;
}

export function Terms({ onBack }: TermsProps) {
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
              <FileText className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <div>
              <h1 className="text-2xl">الشروط والأحكام</h1>
              <p className="text-[#f5daf2] text-sm">شروط استخدام الخدمة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl border-2 border-[#f5daf2] mb-6">
          <div className="mb-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-lg flex items-center justify-center">
                <FileText className="w-5 h-5 text-[#8b5a8f]" />
              </div>
              <h2 className="text-lg text-[#8b5a8f]">مرحباً بك في SOCIETE SATRALOM SARL</h2>
            </div>
            <p className="text-gray-700 text-sm leading-relaxed">
              باستخدامك لخدماتنا، فإنك توافق على الالتزام بالشروط والأحكام التالية. يرجى قراءتها بعناية.
            </p>
          </div>

          <div className="space-y-6">
            {/* Section 1 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#f5daf2] rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-[#8b5a8f]" />
                </div>
                <h3 className="text-[#8b5a8f] font-medium">الخدمات المقدمة</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>نقدم خدمات تركيب ستائر ومفروشات احترافية تشمل:</p>
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تركيب الستائر الفاخرة بأنواعها المختلفة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>ستائر رول وأفقية للمنازل والمكاتب</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تنجيد وتجديد المفروشات والكنب</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>تصميم ستائر مخصصة حسب الطلب</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>أنظمة ستار ذكية وموتورات كهربائية</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 2 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#f5f4da] rounded-lg flex items-center justify-center">
                  <Clock className="w-4 h-4 text-[#8b5a8f]" />
                </div>
                <h3 className="text-[#8b5a8f] font-medium">الحجز والإلغاء</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يجب الحجز قبل 48 ساعة على الأقل من موعد التركيب</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>يمكن إلغاء أو تعديل الحجز قبل 24 ساعة دون رسوم</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الإلغاء المتأخر (أقل من 24 ساعة) قد يخضع لرسوم إلغاء</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>عدم الحضور في الموعد المحدد دون إشعار يُعتبر إلغاءً</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 3 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#f5daf2] rounded-lg flex items-center justify-center">
                  <Scale className="w-4 h-4 text-[#8b5a8f]" />
                </div>
                <h3 className="text-[#8b5a8f] font-medium">الأسعار والدفع</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>جميع الأسعار شاملة ضريبة القيمة المضافة (15%)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>الدفع نقداً فقط بعد الانتهاء من خدمة التركيب</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد تختلف الأسعار بناءً على نوع القماش والمساحة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>سيتم إبلاغك بالسعر النهائي قبل تأكيد الحجز</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 4 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#f5f4da] rounded-lg flex items-center justify-center">
                  <CheckCircle className="w-4 h-4 text-[#8b5a8f]" />
                </div>
                <h3 className="text-[#8b5a8f] font-medium">التسليم وضمان الجودة</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نضمن جودة التركيب والتنفيذ الاحترافي</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نستخدم أقمشة ومواد عالية الجودة ومستوردة</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>في حالة وجود عيوب في التركيب نقوم بإعادة التركيب مجاناً</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>نلتزم بمعايير السلامة والتشطيب النهائي</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 5 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#f5daf2] rounded-lg flex items-center justify-center">
                  <AlertCircle className="w-4 h-4 text-[#8b5a8f]" />
                </div>
                <h3 className="text-[#8b5a8f] font-medium">مسؤوليات العميل</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير الوصول الآمن لمناطق التركيب</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير القياسات الدقيقة للنوافذ والأماكن</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير مصدر للكهرباء في حالة التركي الكهربائي</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>توفير معلومات دقيقة عن نوع الخدمة المطلوبة</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 6 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#f5f4da] rounded-lg flex items-center justify-center">
                  <XCircle className="w-4 h-4 text-[#8b5a8f]" />
                </div>
                <h3 className="text-[#8b5a8f] font-medium">إخلاء المسؤولية</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <ul className="space-y-1">
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>غير مسؤولين عن الأضرار الناتجة عن ظروف خارجة عن إرادتنا</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>قد نؤجل أو نلغي الخدمة في حالة الطقس السيء</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
                    <span>غير مسؤولين عن الأضرار في الجدران القديمة أو الضعيفة</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Section 7 */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-[#f5daf2] rounded-lg flex items-center justify-center">
                  <FileText className="w-4 h-4 text-[#8b5a8f]" />
                </div>
                <h3 className="text-[#8b5a8f] font-medium">تعديل الشروط</h3>
              </div>
              <div className="pr-10 text-sm text-gray-700 space-y-2">
                <p>
                  نحتفظ بالحق في تعديل هذه الشروط والأحكام في أي وقت. سيتم إشعارك بأي تغييرات جوهرية عبر البريد الإلكتروني أو من خلال التطبيق.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-br from-[#f5daf2] to-[#f5f4da] rounded-2xl p-6 border-2 border-[#f5daf2]">
          <h3 className="text-[#8b5a8f] font-medium mb-3">أسئلة حول الشروط؟</h3>
          <p className="text-sm text-gray-700 leading-relaxed mb-3">
            إذا كان لديك أي استفسارات حول شروط الاستخدام، لا تتردد في التواصل معنا:
          </p>
          <div className="space-y-2 text-sm text-gray-700">
            <p className="flex items-center gap-2">
              <span className="text-[#8b5a8f]">📧</span>
              contact@satralomsarl.shop
            </p>
            <p className="flex items-center gap-2">
              <span className="text-[#8b5a8f]">📱</span>
              +966 50 000 0000
            </p>
          </div>
        </div>

        {/* Last Updated */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500">آخر تحديث: 11 فبراير 2026</p>
          <p className="text-xs text-gray-500 mt-1">بقبولك لهذه الشروط، فإنك توافق على الالتزام بها</p>
        </div>
      </div>
    </div>
  );
}