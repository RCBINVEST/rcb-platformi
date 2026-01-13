
import React, { useState } from 'react';
import { User } from '../types';
import Logo from '../components/Logo';
import { ShieldCheck, LogIn, Lock, AlertTriangle, ShieldAlert } from 'lucide-react';

interface LoginProps {
  allUsers: User[];
  onLogin: (user: User) => void;
  onNavigateRegister: () => void;
  onNavigateAdmin: () => void;
}

const Login: React.FC<LoginProps> = ({ allUsers, onLogin, onNavigateRegister, onNavigateAdmin }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phone || !password) {
      setError('يرجى إدخال جميع البيانات');
      return;
    }

    const fullPhone = '+20' + phone;
    const found = allUsers.find(u => u.phoneNumber === fullPhone);

    if (!found) {
      setError('بيانات الدخول غير صحيحة');
      return;
    }

    if (found.isBanned) {
      setError('تم حظر هذا الحساب نهائياً لمخالفة القوانين.');
      return;
    }

    if (found.lockUntil && new Date(found.lockUntil) > new Date()) {
      const remaining = Math.ceil((new Date(found.lockUntil).getTime() - new Date().getTime()) / 60000);
      setError(`الحساب مقفل مؤقتاً. حاول بعد ${remaining} دقيقة.`);
      return;
    }

    if (found.password === password) {
      onLogin(found);
    } else {
      setError('كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-screen bg-white relative overflow-hidden font-['Cairo']">
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-red-50 to-transparent"></div>
      
      <button onClick={onNavigateAdmin} className="absolute top-8 right-6 text-gray-300 hover:text-red-500 transition-colors">
        <ShieldCheck size={24} />
      </button>

      <div className="mb-6 relative z-10">
        <Logo size="large" />
      </div>
      
      <div className="text-center mb-8 relative z-10">
        <div className="bg-emerald-50 text-emerald-600 px-4 py-1 rounded-full text-[10px] font-black uppercase mb-4 inline-flex items-center gap-2 border border-emerald-100">
           <ShieldCheck size={12} /> نظام حماية مشفر نشط
        </div>
        <h1 className="text-3xl font-black text-gray-900 italic tracking-tighter flex items-center justify-center gap-2">
          RCB <span className="text-red-600 uppercase">Invest</span>
        </h1>
        <p className="text-gray-400 text-sm mt-1 font-bold">بوابة المستثمر الآمنة</p>
      </div>
      
      <form onSubmit={handleSubmit} className="w-full space-y-4 z-10">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600 font-black border-r border-gray-100 pr-3 font-mono">+20</span>
          <input
            type="tel"
            placeholder="رقم الهاتف"
            className="w-full pl-16 pr-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:border-red-600 focus:bg-white text-lg font-mono outline-none shadow-sm"
            value={phone}
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
          />
        </div>
        
        <div className="relative">
          <input
            type="password"
            placeholder="كلمة المرور"
            className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:border-red-600 focus:bg-white text-lg outline-none shadow-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Lock className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
        </div>
        
        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs text-center font-bold flex items-center justify-center gap-2 border border-red-100 animate-bounce">
            <AlertTriangle size={16} />
            {error}
          </div>
        )}
        
        <button type="submit" className="w-full py-4 bg-red-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-red-200 hover:bg-red-700 transition-all active:scale-[0.98] flex items-center justify-center gap-2">
          <LogIn size={20} />
          دخول المنصة
        </button>
      </form>

      <div className="mt-8 z-10">
        <button onClick={onNavigateRegister} className="text-gray-500 font-bold">
          ليس لديك حساب؟ <span className="text-red-500 border-b-2 border-red-500/20">انضم للمستثمرين الآن</span>
        </button>
      </div>
    </div>
  );
};

export default Login;
