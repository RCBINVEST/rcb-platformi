
import React, { useState, useEffect } from 'react';
import { User } from '../types';
import Logo from '../components/Logo';
import { UserPlus, ShieldCheck, AlertCircle, Link as LinkIcon } from 'lucide-react';

interface RegisterProps {
  allUsers: User[];
  onRegister: (user: User) => void;
  onNavigateLogin: () => void;
  initialRefCode?: string;
}

const Register: React.FC<RegisterProps> = ({ allUsers, onRegister, onNavigateLogin, initialRefCode }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [refCode, setRefCode] = useState(initialRefCode || '');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialRefCode) {
      setRefCode(initialRefCode);
    }
  }, [initialRefCode]);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!phone || !password || !confirmPassword) {
      setError('يرجى إكمال جميع الحقول');
      return;
    }
    if (phone.length < 11) {
      setError('رقم الهاتف يجب أن يكون 11 رقم');
      return;
    }
    if (password !== confirmPassword) {
      setError('كلمات المرور غير متطابقة');
      return;
    }

    const fullPhone = '+20' + phone;
    if (allUsers && allUsers.length > 0 && allUsers.some(u => u.phoneNumber === fullPhone)) {
      setError('هذا الرقم مسجل بالفعل');
      return;
    }

    setLoading(true);
    
    const newUser: User = {
      phoneNumber: fullPhone,
      balance: 0,
      totalEarnings: 0,
      withdrawableBalance: 0,
      referralCode: Math.random().toString(36).substring(2, 8).toUpperCase(),
      activeProducts: [],
      invitedBy: refCode || undefined,
      hasMadeDeposit: false,
      spinsAvailable: 0,
      password: password,
      tasksCompletedToday: 0
    };

    try {
      await onRegister(newUser);
    } catch (err) {
      setError('حدث خطأ أثناء الاتصال بالخادم.');
      setLoading(false);
    }
  };

  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-screen bg-white font-['Cairo'] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-48 bg-gradient-to-b from-red-50 to-transparent"></div>
      
      <div className="mb-6 relative z-10"><Logo size="medium" /></div>
      
      <div className="text-center mb-8 relative z-10">
        <div className="bg-red-50 text-red-600 px-4 py-1 rounded-full text-[10px] font-black uppercase mb-3 inline-flex items-center gap-2 border border-red-100">
           <ShieldCheck size={12} /> حماية البيانات نشطة
        </div>
        <h1 className="text-3xl font-black text-gray-900 italic tracking-tighter uppercase flex items-center justify-center gap-2">
           RCB <span className="text-red-600">Invest</span>
        </h1>
        <p className="text-gray-500 text-sm mt-1 font-bold">انضم لأكبر منصة استثمار في مصر</p>
      </div>

      {initialRefCode && (
        <div className="w-full max-w-sm mb-6 bg-emerald-50 border border-emerald-100 p-4 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-top-2">
          <div className="w-10 h-10 bg-emerald-500 text-white rounded-xl flex items-center justify-center shrink-0">
            <LinkIcon size={20} />
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">دعوة صديق نشطة</p>
            <p className="text-xs font-bold text-emerald-600">أنت تسجل عبر رابط دعوة خاص بالكود: {initialRefCode}</p>
          </div>
        </div>
      )}
      
      <form onSubmit={handleRegister} className="w-full space-y-4 max-w-sm relative z-10">
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-red-600 font-black border-r border-gray-100 pr-3">+20</span>
          <input 
            type="tel" 
            placeholder="رقم الهاتف" 
            className="w-full pl-16 pr-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:border-red-600 focus:bg-white text-lg font-mono outline-none shadow-sm" 
            value={phone} 
            onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} 
            maxLength={11}
          />
        </div>
        
        <input 
          type="password" 
          placeholder="كلمة المرور" 
          className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:border-red-600 focus:bg-white text-lg outline-none shadow-sm" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
        />
        
        <input 
          type="password" 
          placeholder="تأكيد كلمة المرور" 
          className="w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:border-red-600 focus:bg-white text-lg outline-none shadow-sm" 
          value={confirmPassword} 
          onChange={(e) => setConfirmPassword(e.target.value)} 
        />
        
        <div className="relative">
          <input 
            type="text" 
            placeholder="كود الإحالة (اختياري)" 
            className={`w-full px-5 py-4 rounded-2xl border border-gray-200 bg-gray-50 text-gray-900 focus:border-red-600 focus:bg-white text-center uppercase font-black tracking-widest outline-none shadow-sm ${initialRefCode ? 'bg-gray-100 text-gray-400 cursor-not-allowed opacity-80' : ''}`} 
            value={refCode} 
            onChange={(e) => setRefCode(e.target.value)} 
            readOnly={!!initialRefCode}
          />
          {initialRefCode && <div className="absolute right-4 top-1/2 -translate-y-1/2"><ShieldCheck size={18} className="text-emerald-500" /></div>}
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl text-xs text-center font-bold flex items-center justify-center gap-2 border border-red-100 animate-pulse">
            <AlertCircle size={16} />
            {error}
          </div>
        )}
        
        <button 
          type="submit" 
          disabled={loading} 
          className="w-full py-4 bg-red-600 text-white rounded-2xl font-black text-lg shadow-lg shadow-red-200 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-70"
        >
          {loading ? (
            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <UserPlus size={20} />
          )}
          {loading ? 'جاري معالجة البيانات...' : 'إنشاء حساب مستثمر'}
        </button>
      </form>
      
      <div className="mt-8 relative z-10">
        <button onClick={onNavigateLogin} className="text-gray-500 font-bold hover:text-red-600 transition-colors">
          لديك حساب بالفعل؟ <span className="text-red-600 border-b-2 border-red-600/20">سجل دخولك</span>
        </button>
      </div>
    </div>
  );
};

export default Register;
