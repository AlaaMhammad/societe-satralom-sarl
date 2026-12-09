import { User, LogOut, UserCircle, HelpCircle, Shield, FileText, Trash2 } from 'lucide-react';
import { User as UserType } from '../components/LoginScreen';

interface ProfileProps {
  user: UserType;
  onLogout: () => void;
  onDeleteAccount: () => void;
  onAccountInfo: () => void;
  onHelp: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function Profile({ user, onLogout, onDeleteAccount, onAccountInfo, onHelp, onPrivacy, onTerms }: ProfileProps) {
  return (
    <div className="min-h-screen bg-gray-50 pb-24" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white p-8 rounded-b-[2rem]">
        <div className="max-w-md mx-auto text-center">
          <div className="flex justify-center mb-4">
            <img 
              src={user.photoURL} 
              alt={user.name}
              className="w-24 h-24 rounded-full border-4 border-[#f5daf2] shadow-xl"
            />
          </div>
          <h2 className="text-2xl mb-1">{user.name}</h2>
          <p className="text-[#f5daf2] text-sm">{user.email}</p>
        </div>
      </div>

      {/* Profile Options */}
      <div className="max-w-md mx-auto px-4 -mt-8">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-[#f5daf2]">
          <button
            onClick={onAccountInfo}
            className="w-full flex items-center gap-4 p-5 hover:bg-[#f5daf2] hover:bg-opacity-20 transition-colors border-b border-gray-100"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-xl flex items-center justify-center">
              <UserCircle className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-[#8b5a8f] font-medium">معلومات الحساب</h3>
              <p className="text-sm text-gray-600">عرض وتعديل بياناتك الشخصية</p>
            </div>
            <User className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={onHelp}
            className="w-full flex items-center gap-4 p-5 hover:bg-[#f5f4da] hover:bg-opacity-30 transition-colors border-b border-gray-100"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f5f4da] to-[#fefce8] rounded-xl flex items-center justify-center">
              <HelpCircle className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-[#8b5a8f] font-medium">المساعدة والدعم</h3>
              <p className="text-sm text-gray-600">احصل على المساعدة التي تحتاجها</p>
            </div>
            <HelpCircle className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={onPrivacy}
            className="w-full flex items-center gap-4 p-5 hover:bg-[#f5daf2] hover:bg-opacity-20 transition-colors border-b border-gray-100"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-[#8b5a8f] font-medium">سياسة الخصوصية</h3>
              <p className="text-sm text-gray-600">كيف نحمي بياناتك</p>
            </div>
            <Shield className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={onTerms}
            className="w-full flex items-center gap-4 p-5 hover:bg-[#f5f4da] hover:bg-opacity-30 transition-colors border-b border-gray-100"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f5f4da] to-[#fefce8] rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-[#8b5a8f] font-medium">الشروط والأحكام</h3>
              <p className="text-sm text-gray-600">شروط استخدام الخدمة</p>
            </div>
            <FileText className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={onLogout}
            className="w-full flex items-center gap-4 p-5 hover:bg-[#f5daf2] hover:bg-opacity-20 transition-colors border-b border-gray-100"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-[#f5daf2] to-[#f8e5f6] rounded-xl flex items-center justify-center">
              <LogOut className="w-6 h-6 text-[#8b5a8f]" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-[#8b5a8f] font-medium">تسجيل الخروج</h3>
              <p className="text-sm text-gray-600">الخروج من حسابك</p>
            </div>
            <LogOut className="w-5 h-5 text-gray-400" />
          </button>

          <button
            onClick={onDeleteAccount}
            className="w-full flex items-center gap-4 p-5 hover:bg-red-50 transition-colors"
          >
            <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
              <Trash2 className="w-6 h-6 text-red-600" />
            </div>
            <div className="flex-1 text-right">
              <h3 className="text-red-600 font-medium">حذف لحسا</h3>
              <p className="text-sm text-red-500">حذف حسابك بشكل نهائي</p>
            </div>
            <Trash2 className="w-5 h-5 text-red-400" />
          </button>
        </div>

        {/* App Info */}
        <div className="mt-6 text-center text-sm text-gray-500">
          <p className="mb-2">🪟 SOCIETE SATRALOM SARL</p>
          <p className="text-xs">تركيب ستائر ومفروشات</p>
          <p className="text-xs mt-1">الإصدار 1.0.0</p>
        </div>
      </div>
    </div>
  );
}