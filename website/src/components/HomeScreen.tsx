import { Blinds, Sofa, Palette, Settings, Sparkles, TrendingUp, Clock, MapPin } from 'lucide-react';
import { Order } from '../App';
import logoImage from 'figma:asset/e341f519b579ef1ef1f5d96176edd756e36916cf.png';

interface HomeScreenProps {
  onSelectService: () => void;
  onViewHistory: () => void;
  orders: Order[];
}

export function HomeScreen({ onSelectService, onViewHistory, orders }: HomeScreenProps) {
  const pendingOrders = orders.filter(order => order.status === 'pending');
  const inProgressOrders = orders.filter(order => order.status === 'in-progress');

  return (
    <div className="pb-24">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#8b5a8f] via-[#6d4570] to-[#8b5a8f] text-white p-8 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-xl p-1">
            <img src={logoImage} alt="SOCIETE SATRALOM SARL" className="w-full h-full object-contain" />
          </div>
          <div>
            <h1 className="text-2xl">SOCIETE SATRALOM SARL</h1>
            <p className="text-[#f5daf2] text-sm">تركيب ستائر ومفروشات</p>
          </div>
        </div>
        
        <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
          <div className="flex items-center gap-3 mb-4">
            <Blinds className="w-6 h-6 text-[#f5daf2]" />
            <h2 className="text-lg">احجز خدمة تركيب الآن</h2>
          </div>
          <p className="text-white/80 text-sm mb-4 leading-relaxed">
            خدمات تركيب ستائر فاخرة، تنجيد مفروشات، ستائر رول وأنظمة ذكية للمنازل والمكاتب
          </p>
          <button
            onClick={onSelectService}
            className="w-full bg-gradient-to-r from-[#f5f4da] to-[#fefce8] text-[#8b5a8f] py-3 rounded-xl hover:shadow-xl transition-all duration-300 transform hover:scale-[1.02] font-medium"
          >
            اختر نوع الخدمة
          </button>
        </div>
      </div>

      {/* Stats Section */}
      <div className="px-4 -mt-8 mb-6">
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#f5daf2]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-full flex items-center justify-center mb-2">
                <Clock className="w-5 h-5 text-[#8b5a8f]" />
              </div>
              <p className="text-2xl text-[#8b5a8f] mb-1">{pendingOrders.length}</p>
              <p className="text-xs text-gray-600 text-center">قيد الانتظار</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#f5f4da]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f5f4da] to-[#fefce8] rounded-full flex items-center justify-center mb-2">
                <TrendingUp className="w-5 h-5 text-[#8b5a8f]" />
              </div>
              <p className="text-2xl text-[#8b5a8f] mb-1">{inProgressOrders.length}</p>
              <p className="text-xs text-gray-600 text-center">جاري التنفيذ</p>
            </div>
          </div>
          
          <div className="bg-white rounded-xl p-4 shadow-lg border-2 border-[#f5daf2]">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-full flex items-center justify-center mb-2">
                <Sparkles className="w-5 h-5 text-[#8b5a8f]" />
              </div>
              <p className="text-2xl text-[#8b5a8f] mb-1">{orders.length}</p>
              <p className="text-xs text-gray-600 text-center">إجمالي الحجوزات</p>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="px-4 mb-6">
        <h2 className="text-xl text-[#8b5a8f] mb-4">خدماتنا</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-[#f5daf2] to-[#fef5fd] rounded-2xl p-5 border-2 border-[#f5daf2] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Blinds className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <h3 className="text-[#8b5a8f] font-medium mb-1">تركيب الستائر</h3>
            <p className="text-xs text-gray-700">ستائر فاخرة ومخصصة</p>
          </div>
          
          <div className="bg-gradient-to-br from-[#fef5fd] to-[#f5daf2] rounded-2xl p-5 border-2 border-[#f5daf2] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Blinds className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <h3 className="text-[#8b5a8f] font-medium mb-1">ستائر رول وأفقية</h3>
            <p className="text-xs text-gray-700">للمكاتب والمنازل</p>
          </div>
          
          <div className="bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-2xl p-5 border-2 border-[#f5daf2] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Sofa className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <h3 className="text-[#8b5a8f] font-medium mb-1">تنجيد مفروشات</h3>
            <p className="text-xs text-gray-700">كنب وكراسي فاخرة</p>
          </div>
          
          <div className="bg-gradient-to-br from-[#f8e5f6] to-[#f5daf2] rounded-2xl p-5 border-2 border-[#f5daf2] hover:shadow-lg transition-all">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mb-3 shadow-md">
              <Palette className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <h3 className="text-[#8b5a8f] font-medium mb-1">تصميم مخصص</h3>
            <p className="text-xs text-gray-700">تصاميم حسب الطلب</p>
          </div>

          <div className="col-span-2 bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] rounded-2xl p-5 hover:shadow-lg transition-all">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center shadow-md">
                <Settings className="w-6 h-6 text-[#8b5a8f]" />
              </div>
              <div>
                <h3 className="text-white font-medium">أنظمة ذكية وموتورات</h3>
                <p className="text-[#f5daf2] text-xs">ستائر ذكية بالريموت والتحكم الآلي</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      {orders.length > 0 && (
        <div className="px-4 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl text-[#8b5a8f]">آخر الحجوزات</h2>
            <button
              onClick={onViewHistory}
              className="text-sm text-[#8b5a8f] hover:underline"
            >
              عرض الكل
            </button>
          </div>
          
          <div className="space-y-3">
            {orders.slice(0, 3).map((order) => (
              <div
                key={order.id}
                className="bg-white rounded-xl p-4 shadow-md border-2 border-[#f5daf2] hover:shadow-lg transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <p className="text-[#8b5a8f] font-medium mb-1">{order.details}</p>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      {order.address}
                    </p>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-xs font-medium ${
                    order.status === 'pending' ? 'bg-[#f5daf2] text-[#8b5a8f]' :
                    order.status === 'in-progress' ? 'bg-yellow-100 text-yellow-800' :
                    order.status === 'completed' ? 'bg-green-100 text-green-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {order.status === 'pending' ? 'قيد الانتظار' :
                     order.status === 'in-progress' ? 'جاري التنفيذ' :
                     order.status === 'completed' ? 'مكتمل' : 'ملغي'}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>{order.date} - {order.time}</span>
                  <span className="text-[#8b5a8f] font-medium">{order.price} ر.س</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Info Section */}
      <div className="px-4 mb-6">
        <div className="bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-2xl p-6 border-2 border-[#f5daf2]">
          <h3 className="text-[#8b5a8f] font-medium mb-3 flex items-center gap-2">
            <Blinds className="w-5 h-5" />
            لماذا SOCIETE SATRALOM SARL؟
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full"></span>
              خدمات تركيب ستائر فاخرة ومخصصة
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full"></span>
              تنجيد مفروشات فاخرة
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full"></span>
              أنظمة ستائر ذكية بالريموت والتحكم الآلي
            </li>
            <li className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-[#8b5a8f] rounded-full"></span>
              تسليم سريع خلال 24-48 ساعة
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}