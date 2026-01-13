
import React from 'react';
import { User, View } from '../types';
import { ChevronRight, Settings, FileText, Lock, LogOut, ChevronLeft, CreditCard, History, Smartphone, Crown, ShieldCheck } from 'lucide-react';
import Logo from '../components/Logo';

interface ProfileProps {
  user: User;
  onLogout: () => void;
  setView: (view: View) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout, setView }) => {
  const menuItems = [
    { label: 'سجل العمليات', icon: History, action: () => setView(View.HISTORY), color: 'text-blue-600 bg-blue-50' },
    { label: 'إدارة الحساب البنكي', icon: CreditCard, action: () => setView(View.BANK_ACCOUNT), color: 'text-emerald-600 bg-emerald-50' },
    { label: 'تحميل التطبيق APK / iOS', icon: Smartphone, action: () => setView(View.INSTALL_APP), color: 'text-orange-600 bg-orange-50' },
    { label: 'سياسة الخصوصية', icon: Lock, action: () => setView(View.PRIVACY), color: 'text-violet-600 bg-violet-50' },
    { label: 'شروط الاستخدام', icon: FileText, action: () => setView(View.TERMS), color: 'text-rose-600 bg-rose-50' },
    { label: 'الإعدادات', icon: Settings, action: () => setView(View.SETTINGS), color: 'text-gray-600 bg-gray-50' },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen pb-24 font-['Cairo']">
      {/* Dynamic Cocktail Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-700 p-10 rounded-b-[60px] text-white flex flex-col items-center shadow-2xl relative overflow-hidden">
        <div className="absolute right-[-10%] top-[-10%] opacity-10 rotate-12 scale-150">
          <Logo size="large" light />
        </div>
        
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 bg-white/20 backdrop-blur-xl rounded-[35px] border-4 border-white/20 flex items-center justify-center text-4xl font-black mb-4 uppercase italic shadow-2xl">
            {user.phoneNumber.substring(user.phoneNumber.length - 2)}
          </div>
          <h2 className="text-2xl font-black tracking-tight">{user.phoneNumber}</h2>
          <div className="mt-3 bg-white/20 backdrop-blur-md px-5 py-1.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase flex items-center gap-2 border border-white/10">
            <Crown size={12} className="text-amber-300" />
            VIP ELITE {user.activeProducts.length}
          </div>
        </div>
      </div>

      <div className="p-6 -mt-10 space-y-5 relative z-20">
        {/* Wallet Snapshot */}
        <div className="bg-white rounded-[40px] p-8 shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-gray-50 flex justify-around items-center">
          <div className="text-center">
            <p className="text-[10px] text-gray-400 mb-2 font-black uppercase tracking-widest">الرصيد الكلي</p>
            <div className="flex items-baseline gap-1">
              <p className="text-2xl font-black text-indigo-600">{user.balance.toFixed(2)}</p>
              <span className="text-[10px] font-bold text-gray-400">EGP</span>
            </div>
          </div>
          <div className="w-px h-10 bg-gray-100"></div>
          <div className="text-center">
            <p className="text-[10px] text-gray-400 mb-2 font-black uppercase tracking-widest">الباقات النشطة</p>
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck size={18} className="text-emerald-500" />
              <p className="text-2xl font-black text-gray-800">{user.activeProducts.length}</p>
            </div>
          </div>
        </div>

        {/* Cocktail Menu Grid */}
        <div className="bg-white rounded-[45px] overflow-hidden border border-gray-50 shadow-sm">
          {menuItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <button key={i} onClick={item.action} className="w-full p-6 flex items-center justify-between border-b border-gray-50 last:border-0 active:bg-gray-50 transition-all group">
                <div className="flex items-center gap-5">
                  <div className={`w-14 h-14 ${item.color} rounded-[22px] flex items-center justify-center transition-transform group-hover:scale-110 duration-300 shadow-sm`}>
                    <Icon size={24} className="stroke-[2.5px]" />
                  </div>
                  <span className="font-black text-gray-700 text-lg tracking-tight">{item.label}</span>
                </div>
                <ChevronLeft size={20} className="text-gray-300 group-hover:text-indigo-600 transition-colors" />
              </button>
            );
          })}
        </div>

        {/* Logout Button with Red Cocktail Touch */}
        <button onClick={onLogout} className="w-full py-6 bg-rose-50 text-rose-600 rounded-[30px] flex items-center justify-center gap-3 font-black text-lg shadow-sm active:scale-95 transition-all mt-6 border border-rose-100 hover:bg-rose-600 hover:text-white group">
          <LogOut size={24} className="group-hover:-translate-x-1 transition-transform" />
          تسجيل الخروج الآمن
        </button>
        
        <p className="text-center text-gray-300 text-[10px] font-bold uppercase tracking-widest pt-4">RCB Platform v1.2.0 Cocktail Edition</p>
      </div>
    </div>
  );
};

export default Profile;
