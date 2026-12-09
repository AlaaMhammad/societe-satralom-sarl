import { useState } from 'react';
import { User } from '../components/LoginScreen';
import { ChevronRight, User as UserIcon, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import logoImage from 'figma:asset/e341f519b579ef1ef1f5d96176edd756e36916cf.png';

interface SignUpProps {
  onSignUp: (user: User) => void;
  onBack: () => void;
  onPrivacy: () => void;
  onTerms: () => void;
}

export function SignUp({ onSignUp, onBack, onPrivacy, onTerms }: SignUpProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert('كلمات المرور غير متطابقة');
      return;
    }

    if (!agreedToTerms) {
      alert('يرجى الموافقة على الشروط والأحكام');
      return;
    }

    const newUser: User = {
      name: formData.name,
      email: formData.email,
      photoURL: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    };

    onSignUp(newUser);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#fef8fd] via-[#f5f4da] to-[#fef8fd] flex items-center justify-center p-4" dir="rtl">
      <div className="max-w-md w-full my-8">
        <button
          onClick={onBack}
          className="mb-6 text-gray-600 hover:text-[#8b5a8f] flex items-center gap-2 transition-colors bg-white/40 backdrop-blur-sm rounded-xl px-4 py-2"
        >
          <ChevronRight className="w-5 h-5" />
          <span>رجوع</span>
        </button>

        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="relative">
              <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center shadow-xl p-2">
                <img src={logoImage} alt="SOCIETE SATRALOM SARL" className="w-full h-full object-contain" />
              </div>
            </div>
          </div>
          <h1 className="text-2xl text-[#8b5a8f] mb-1">إنشاء حساب جديد</h1>
          <p className="text-sm text-gray-600">SOCIETE SATRALOM SARL</p>
        </div>

        {/* Sign Up Form */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Name Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">الاسم الكامل</label>
              <div className="relative">
                <UserIcon className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors bg-white"
                  placeholder="أحمد محمد"
                  required
                />
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">البريد الإلكتروني</label>
              <div className="relative">
                <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors bg-white"
                  placeholder="example@satralomsarl.shop"
                  required
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pr-11 pl-11 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors bg-white"
                  placeholder="••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-[#8b5a8f] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div>
              <label className="block text-sm text-gray-700 mb-2">تأكيد كلمة المرور</label>
              <div className="relative">
                <Lock className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  className="w-full pr-11 pl-4 py-3 border-2 border-[#f5daf2] rounded-xl focus:outline-none focus:border-[#8b5a8f] transition-colors bg-white"
                  placeholder="••••••"
                  required
                />
              </div>
            </div>

            {/* Terms Agreement */}
            <div className="flex items-start gap-3 p-4 bg-[#f5daf2] bg-opacity-30 rounded-xl">
              <input
                type="checkbox"
                id="terms"
                checked={agreedToTerms}
                onChange={(e) => setAgreedToTerms(e.target.checked)}
                className="mt-1 w-4 h-4 rounded border-[#f5daf2] text-[#8b5a8f] focus:ring-[#8b5a8f]"
              />
              <label htmlFor="terms" className="text-sm text-gray-700 cursor-pointer">
                أوافق على{' '}
                <button type="button" onClick={onTerms} className="text-[#8b5a8f] hover:underline">
                  الشروط والأحكام
                </button>
                {' '}و{' '}
                <button type="button" onClick={onPrivacy} className="text-[#8b5a8f] hover:underline">
                  سياسة الخصوصية
                </button>
              </label>
            </div>

            {/* Sign Up Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-[#8b5a8f] to-[#6d4570] text-white py-3 rounded-xl hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02]"
            >
              إنشاء الحساب
            </button>
          </form>
        </div>

        {/* Login Link */}
        <div className="text-center mt-6">
          <p className="text-gray-600 text-sm">
            لديك حساب بالفعل؟{' '}
            <button
              onClick={onBack}
              className="text-[#8b5a8f] font-medium hover:underline"
            >
              تسجيل الدخول
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}