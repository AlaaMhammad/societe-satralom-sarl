import { ServiceType } from '../App';
import { Blinds, Sofa, Palette, Settings, Sparkles } from 'lucide-react';
import logoImage from 'figma:asset/e341f519b579ef1ef1f5d96176edd756e36916cf.png';

interface ServiceSelectionProps {
  onSelectService: (service: ServiceType) => void;
}

export function ServiceSelection({ onSelectService }: ServiceSelectionProps) {
  const services = [
    {
      id: '1' as ServiceType,
      icon: Blinds,
      name: 'تركيب الستائر',
      description: 'تركيب ستائر فاخرة بجميع الأنواع والأحجام',
      price: 'من 1500',
      color: 'from-[#f5f4da] to-[#fefce8]'
    },
    {
      id: '2' as ServiceType,
      icon: Blinds,
      name: 'ستائر رول وأفقية',
      description: 'ستائر رول للمنازل والمكاتب بجودة عالية',
      price: 'من 800',
      color: 'from-[#f5f4da] to-[#fefce8]'
    },
    {
      id: '3' as ServiceType,
      icon: Sofa,
      name: 'تنجيد مفروشات',
      description: 'تنجيد وتجديد الكنب والكراسي بأقمشة فاخرة',
      price: 'من 2000',
      color: 'from-[#f5daf2] to-[#f8e5f6]'
    },
    {
      id: '4' as ServiceType,
      icon: Palette,
      name: 'تصميم ستائر مخصصة',
      description: 'تصميم ستائر فريدة حسب طلبك وذوقك',
      price: 'من 3000',
      color: 'from-[#fefce8] to-[#f5f4da]'
    },
    {
      id: '5' as ServiceType,
      icon: Settings,
      name: 'أنظمة ذكية وموتورات',
      description: 'ستائر ذكية بالريموت والتحكم الآلي والتطبيقات الذكية',
      price: 'من 5000',
      color: 'from-[#8b5a8f] to-[#6d4570]',
      isSpecial: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center p-1">
              <img src={logoImage} alt="SOCIETE SATRALOM SARL" className="w-full h-full object-contain" />
            </div>
            <div>
              <h1 className="text-xl">اختر نوع الخدمة</h1>
              <p className="text-sm text-[#f5daf2]">خدمات تركيب متخصصة</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services List */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        <div className="space-y-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <button
                key={service.id}
                onClick={() => onSelectService(service.id)}
                className={`w-full bg-gradient-to-br ${service.color} rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] border-2 ${
                  service.isSpecial ? 'border-[#f5daf2]' : 'border-[#f5daf2]'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-16 h-16 ${
                    service.isSpecial ? 'bg-[#f5daf2]' : 'bg-white'
                  } rounded-2xl flex items-center justify-center shadow-md flex-shrink-0`}>
                    <Icon className={`w-8 h-8 ${
                      service.isSpecial ? 'text-[#8b5a8f]' : 'text-[#8b5a8f]'
                    }`} />
                  </div>
                  
                  <div className="flex-1 text-right">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className={`text-lg font-medium ${
                        service.isSpecial ? 'text-white' : 'text-[#8b5a8f]'
                      }`}>
                        {service.name}
                      </h3>
                      <span className={`text-sm font-medium ${
                        service.isSpecial ? 'text-[#f5daf2]' : 'text-[#8b5a8f]'
                      }`}>
                        {service.price} ر.س
                      </span>
                    </div>
                    <p className={`text-sm mb-2 ${
                      service.isSpecial ? 'text-[#f5daf2]' : 'text-gray-700'
                    }`}>
                      {service.description}
                    </p>
                  </div>
                </div>

                {service.isSpecial && (
                  <div className="mt-4 pt-4 border-t border-[#f5daf2]/30">
                    <div className="flex items-center justify-center gap-2 text-[#f5daf2] text-sm">
                      <Sparkles className="w-4 h-4" />
                      <span>الباقة الأكثر تقدماً</span>
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-white rounded-2xl p-6 shadow-md border-2 border-[#f5daf2]">
          <h3 className="text-[#8b5a8f] font-medium mb-3">📋 معلومات مهمة</h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>الأسعار شاملة ضريبة القيمة المضافة</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>إنجاز العمل خلال الوقت المحدد</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>الدفع نقداً عند الانتهاء من العمل</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full mt-1.5 flex-shrink-0"></span>
              <span>إمكانية إلغاء الحجز قبل 24 ساعة</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}