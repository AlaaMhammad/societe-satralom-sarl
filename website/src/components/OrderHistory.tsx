import { Order } from '../App';
import { MapPin, Calendar, Clock, DollarSign, Blinds, Sofa, Palette, Settings, RotateCcw } from 'lucide-react';

interface OrderHistoryProps {
  orders: Order[];
  onReorder: (order: Order) => void;
}

export function OrderHistory({ orders, onReorder }: OrderHistoryProps) {
  const getServiceIcon = (serviceType: string) => {
    switch (serviceType) {
      case 'curtain-installation':
        return <Blinds className="w-5 h-5" />;
      case 'blinds-shades':
        return <Blinds className="w-5 h-5" />;
      case 'upholstery-fabric':
        return <Sofa className="w-5 h-5" />;
      case 'custom-drapery':
        return <Palette className="w-5 h-5" />;
      case 'motorized-systems':
        return <Settings className="w-5 h-5" />;
      default:
        return <Blinds className="w-5 h-5" />;
    }
  };

  const getServiceName = (serviceType: string) => {
    switch (serviceType) {
      case 'curtain-installation':
        return 'تركيب الستائر';
      case 'blinds-shades':
        return 'ستائر رول وأفقية';
      case 'upholstery-fabric':
        return 'تنجيد مفروشات';
      case 'custom-drapery':
        return 'تصميم ستائر مخصصة';
      case 'motorized-systems':
        return 'أنظمة ذكية وموتورات';
      default:
        return 'تركيب الستائر';
    }
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case 'pending':
        return { label: 'قيد الانتظار', color: 'bg-[#f5daf2] bg-opacity-30 text-[#8b5a8f]' };
      case 'in-progress':
        return { label: 'جاري التنفيذ', color: 'bg-[#f5f4da] bg-opacity-50 text-[#8b5a8f]' };
      case 'completed':
        return { label: 'مكتمل', color: 'bg-green-100 text-green-800' };
      case 'cancelled':
        return { label: 'ملغي', color: 'bg-red-100 text-red-800' };
      default:
        return { label: 'غير معروف', color: 'bg-gray-100 text-gray-800' };
    }
  };

  const sortedOrders = [...orders].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    return dateB.getTime() - dateA.getTime();
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white p-6 rounded-b-3xl">
        <div className="max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-[#f5daf2] rounded-xl flex items-center justify-center">
              <span className="text-2xl">📋</span>
            </div>
            <div>
              <h1 className="text-2xl">سجل الحجوزات</h1>
              <p className="text-[#f5daf2] text-sm">جميع حجوزات التركيب والمفروشات</p>
            </div>
          </div>
        </div>
      </div>

      {/* Orders List */}
      <div className="max-w-md mx-auto px-4 -mt-4">
        {orders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 shadow-xl text-center">
            <div className="w-20 h-20 bg-[#f5daf2] bg-opacity-30 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">🪟</span>
            </div>
            <h3 className="text-xl text-[#8b5a8f] mb-2">لا توجد حجوزات</h3>
            <p className="text-gray-600 text-sm">ابدأ بحجز أول خدمة تركيب الآن</p>
          </div>
        ) : (
          <div className="space-y-4">
            {sortedOrders.map((order) => {
              const statusInfo = getStatusInfo(order.status);
              
              return (
                <div
                  key={order.id}
                  className="bg-white rounded-2xl p-5 shadow-lg border-2 border-[#f5daf2] hover:shadow-xl transition-all"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#f5daf2] to-[#f9ea6b] rounded-xl flex items-center justify-center">
                        {getServiceIcon(order.serviceType)}
                      </div>
                      <div>
                        <h3 className="text-[#8b5a8f] font-medium">{getServiceName(order.serviceType)}</h3>
                        <p className="text-sm text-gray-600">{order.details}</p>
                      </div>
                    </div>
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusInfo.color}`}>
                      {statusInfo.label}
                    </div>
                  </div>

                  {/* Details */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Calendar className="w-4 h-4 text-[#8b5a8f]" />
                      <span>{order.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <Clock className="w-4 h-4 text-[#8b5a8f]" />
                      <span>{order.time} - المدة: {order.tourDuration}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <MapPin className="w-4 h-4 text-[#8b5a8f]" />
                      <span>{order.address}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-4 border-t-2 border-[#f5daf2]">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-[#8b5a8f]" />
                      <span className="text-xl text-[#8b5a8f] font-medium">{order.price} ر.س</span>
                    </div>
                    
                    {order.status === 'completed' && (
                      <button
                        onClick={() => onReorder(order)}
                        className="flex items-center gap-2 bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white px-4 py-2 rounded-xl hover:shadow-lg transition-all text-sm"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>إعادة الحجز</span>
                      </button>
                    )}
                  </div>

                  {/* Special Requests */}
                  {order.specialRequests && (
                    <div className="mt-4 p-3 bg-[#f5daf2] bg-opacity-20 rounded-xl">
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">لاحظات: </span>
                        {order.specialRequests}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Summary */}
        {orders.length > 0 && (
          <div className="mt-6 bg-gradient-to-br from-[#f5daf2] to-[#f9ea6b] rounded-2xl p-6 border-2 border-[#f5daf2]">
            <h3 className="text-[#8b5a8f] font-medium mb-4">ملخص الحجوزات</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-4 text-center">
                <p className="text-2xl text-[#8b5a8f] font-medium mb-1">
                  {orders.filter(o => o.status === 'completed').length}
                </p>
                <p className="text-sm text-gray-600">مكتملة</p>
              </div>
              <div className="bg-white rounded-xl p-4 text-center">
                <p className="text-2xl text-[#8b5a8f] font-medium mb-1">
                  {orders.filter(o => o.status === 'pending' || o.status === 'in-progress').length}
                </p>
                <p className="text-sm text-gray-600">نشطة</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}