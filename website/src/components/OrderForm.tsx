import { useState, useEffect } from 'react';
import { ServiceType, Order } from '../App';
import { Blinds, Sofa, Palette, Settings, Sparkles, Minus, Plus, Calendar, Clock, MapPin, Check, ChevronRight } from 'lucide-react';

interface OrderFormProps {
  serviceType: ServiceType;
  onSubmit: (order: Omit<Order, 'id' | 'status'>) => void;
  onCancel: () => void;
}

export function OrderForm({ serviceType, onSubmit, onCancel }: OrderFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    date: '',
    time: '',
    address: '',
    pickupLocation: '',
    details: '',
    numberOfPeople: 1,
    duration: '',
    notes: '',
    price: 0
  });

  const serviceName = 
    serviceType === 'curtain-installation' ? 'تركيب الستائر' : 
    serviceType === 'blinds-shades' ? 'ستائر رول وأفقية' : 
    serviceType === 'upholstery-fabric' ? 'تنجيد مفروشات' :
    serviceType === 'custom-drapery' ? 'تصميم ستائر مخصصة' :
    'أنظمة ذكية وموتورات';

  const getServiceIcon = () => {
    switch (serviceType) {
      case 'curtain-installation':
        return Blinds;
      case 'blinds-shades':
        return Blinds;
      case 'upholstery-fabric':
        return Sofa;
      case 'custom-drapery':
        return Palette;
      case 'motorized-systems':
        return Settings;
      default:
        return Blinds;
    }
  };

  const ServiceIcon = getServiceIcon();

  const durations = 
    serviceType === 'curtain-installation' ? ['3 ساعات', '5 ساعات', '7 ساعات'] :
    serviceType === 'blinds-shades' ? ['2 ساعة', '4 ساعات', '6 ساعات'] :
    serviceType === 'upholstery-fabric' ? ['4 ساعات', '6 ساعات', '8 ساعات'] :
    serviceType === 'custom-drapery' ? ['5 ساعات', '7 ساعات', '10 ساعات'] :
    ['6 ساعات', '8 ساعات', '12 ساعة'];

  const basePrice = 
    serviceType === 'curtain-installation' ? 1500 :
    serviceType === 'blinds-shades' ? 800 :
    serviceType === 'upholstery-fabric' ? 2000 :
    serviceType === 'custom-drapery' ? 3000 :
    4000;

  useEffect(() => {
    let price = basePrice;
    
    if (formData.numberOfPeople > 1) {
      price += (formData.numberOfPeople - 1) * 500;
    }
    
    const durationMultiplier = 
      formData.duration === durations[1] ? 1.3 : 
      formData.duration === durations[2] ? 1.6 : 
      1;
    
    price = price * durationMultiplier;
    
    const finalPrice = price * 1.15;
    
    setFormData(prev => ({ ...prev, price: Math.round(finalPrice) }));
  }, [formData.numberOfPeople, formData.duration]);

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return formData.duration !== '' && formData.numberOfPeople > 0;
      case 2:
        return formData.date !== '' && formData.time !== '';
      case 3:
        return formData.address !== '' && formData.pickupLocation !== '';
      default:
        return true;
    }
  };

  const handleNext = () => {
    if (isStepValid(currentStep)) {
      if (currentStep < 4) {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleSubmit = () => {
    if (isStepValid(1) && isStepValid(2) && isStepValid(3)) {
      onSubmit({
        serviceType,
        date: formData.date,
        time: formData.time,
        address: formData.address,
        price: formData.price,
        details: formData.details || `خدمة ${serviceName}`,
        numberOfPeople: formData.numberOfPeople,
        tourDuration: formData.duration,
        pickupLocation: formData.pickupLocation,
        specialRequests: formData.notes
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <button
            onClick={onCancel}
            className="mb-4 text-[#f5daf2] hover:text-white flex items-center gap-2 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
            <span>رجوع</span>
          </button>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-[#f5daf2] rounded-2xl flex items-center justify-center shadow-lg">
              <ServiceIcon className="w-9 h-9 text-[#8b5a8f]" />
            </div>
            <div>
              <h1 className="text-2xl mb-1">{serviceName}</h1>
              <p className="text-[#f5daf2] text-sm">خدمات تركيب متخصصة</p>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="flex items-center gap-2 mt-6">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex-1">
                <div className={`h-2 rounded-full transition-all duration-300 ${
                  step <= currentStep ? 'bg-[#f5daf2]' : 'bg-white/20'
                }`}></div>
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-xs text-[#f5daf2]">
            <span>التفاصيل</span>
            <span>الموعد</span>
            <span>الموقع</span>
            <span>تأكيد</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="bg-white rounded-2xl p-6 shadow-xl">
          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl text-[#8b5a8f] mb-4 flex items-center gap-2">
                  <Blinds className="w-6 h-6 text-[#8b5a8f]" />
                  تفاصيل الخدمة
                </h2>

                {/* Duration Selection */}
                <div className="mb-5">
                  <label className="block text-sm text-gray-700 mb-3">مدة الخدمة المتوقعة</label>
                  <div className="grid grid-cols-3 gap-3">
                    {durations.map((duration) => (
                      <button
                        key={duration}
                        type="button"
                        onClick={() => setFormData({ ...formData, duration })}
                        className={`p-3 rounded-xl border-2 transition-all text-sm ${
                          formData.duration === duration
                            ? 'border-[#8b5a8f] bg-[#f5daf2] text-[#8b5a8f]'
                            : 'border-[#f5daf2] hover:border-[#8b5a8f]'
                        }`}
                      >
                        {duration}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Number of People */}
                <div className="mb-5">
                  <label className="block text-sm text-gray-700 mb-3">عدد الفنيين</label>
                  <div className="flex items-center gap-4 justify-center">
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.max(1, formData.numberOfPeople - 1) })}
                      className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center hover:bg-[#f8e5f6] transition-colors"
                    >
                      <Minus className="w-5 h-5 text-[#8b5a8f]" />
                    </button>
                    <div className="text-center">
                      <div className="text-3xl text-[#8b5a8f] font-medium">{formData.numberOfPeople}</div>
                      <div className="text-xs text-gray-600">فني</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, numberOfPeople: Math.min(5, formData.numberOfPeople + 1) })}
                      className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center hover:bg-[#f8e5f6] transition-colors"
                    >
                      <Plus className="w-5 h-5 text-[#8b5a8f]" />
                    </button>
                  </div>
                </div>

                {/* Details */}
                <div>
                  <label className="block text-sm text-gray-700 mb-2">تفاصيل العمل (اختياري)</label>
                  <textarea
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    className="w-full p-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors resize-none"
                    rows={3}
                    placeholder="مثال: 5 نوافذ كبيرة، ستائر حرير، قاعة استقبال"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl text-[#8b5a8f] mb-4 flex items-center gap-2">
                <Calendar className="w-6 h-6 text-[#8b5a8f]" />
                اختيار الموعد
              </h2>

              {/* Date Input */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">التاريخ</label>
                <div className="relative">
                  <Calendar className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              {/* Time Input */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">الوقت</label>
                <div className="relative">
                  <Clock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors"
                  />
                </div>
              </div>

              <div className="bg-[#f5daf2] bg-opacity-30 rounded-xl p-4">
                <p className="text-sm text-gray-700 text-center">
                  💡 يُنصح بالحجز قبل 48 ساعة على الأقل
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Location */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl text-[#8b5a8f] mb-4 flex items-center gap-2">
                <MapPin className="w-6 h-6 text-[#8b5a8f]" />
                معلومات الموقع
              </h2>

              {/* Address Input */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">العنوان الكامل</label>
                <div className="relative">
                  <MapPin className="absolute right-3 top-3 text-gray-400 w-5 h-5" />
                  <textarea
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full pr-11 pl-4 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors resize-none"
                    rows={3}
                    placeholder="المدينة، الحي، الشارع، رقم المبنى..."
                  />
                </div>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">اسم الموقع/المعلم</label>
                <input
                  type="text"
                  value={formData.pickupLocation}
                  onChange={(e) => setFormData({ ...formData, pickupLocation: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors"
                  placeholder="مثال: برج الفيصلية، حي الملقا..."
                />
              </div>

              {/* Special Notes */}
              <div>
                <label className="block text-sm text-gray-700 mb-2">ملاحظات خاصة (اختياري)</label>
                <textarea
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  className="w-full px-4 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors resize-none"
                  rows={3}
                  placeholder="أي معلومات إضافية..."
                />
              </div>
            </div>
          )}

          {/* Step 4: Confirmation */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div className="text-center mb-6">
                <div className="w-20 h-20 bg-[#f5daf2] rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-10 h-10 text-[#8b5a8f]" />
                </div>
                <h2 className="text-2xl text-[#8b5a8f] mb-2">تأكيد الحجز</h2>
                <p className="text-gray-600 text-sm">يرجى مراجعة التفاصيل قبل التأكيد</p>
              </div>

              <div className="space-y-3 bg-gray-50 rounded-xl p-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">الخدمة:</span>
                  <span className="text-[#8b5a8f] font-medium">{serviceName}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">التاريخ:</span>
                  <span className="text-[#8b5a8f]">{formData.date}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">الوقت:</span>
                  <span className="text-[#8b5a8f]">{formData.time}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">المدة:</span>
                  <span className="text-[#8b5a8f]">{formData.duration}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">عدد الفنيين:</span>
                  <span className="text-[#8b5a8f]">{formData.numberOfPeople}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-gray-200">
                  <span className="text-gray-600">الموقع:</span>
                  <span className="text-[#8b5a8f] text-sm text-left">{formData.pickupLocation}</span>
                </div>
                <div className="flex items-center justify-between py-3 bg-[#f5daf2] -mx-4 px-4 rounded-b-xl">
                  <span className="text-[#8b5a8f] font-medium">الإجمالي (شامل الضريبة):</span>
                  <span className="text-2xl text-[#8b5a8f] font-medium">{formData.price} ر.س</span>
                </div>
              </div>

              <div className="bg-[#f5f4da] bg-opacity-30 rounded-xl p-4">
                <p className="text-sm text-gray-700 text-center">
                  💰 الدفع نقداً بعد الانتهاء من الخدمة
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 mt-6">
            {currentStep > 1 && (
              <button
                onClick={() => setCurrentStep(currentStep - 1)}
                className="flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl hover:bg-gray-200 transition-colors"
              >
                السابق
              </button>
            )}
            {currentStep < 4 ? (
              <button
                onClick={handleNext}
                disabled={!isStepValid(currentStep)}
                className={`flex-1 py-3 rounded-xl transition-all ${
                  isStepValid(currentStep)
                    ? 'bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white hover:shadow-lg'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                التالي
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white py-3 rounded-xl hover:shadow-lg transition-all"
              >
                تأكيد الحجز
              </button>
            )}
          </div>
        </div>

        {/* Price Preview */}
        {currentStep < 4 && (
          <div className="mt-4 bg-gradient-to-r from-[#f5daf2] to-[#f8e5f6] rounded-xl p-4 flex items-center justify-between border-2 border-[#f5daf2]">
            <span className="text-[#8b5a8f]">التكلفة المتوقعة:</span>
            <span className="text-2xl text-[#8b5a8f] font-medium">{formData.price} ر.س</span>
          </div>
        )}
      </div>
    </div>
  );
}