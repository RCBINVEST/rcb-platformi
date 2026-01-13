
import React, { useState, useEffect } from 'react';
import { User, View } from '../types';
import { Bell, Wallet, ArrowUpCircle, ArrowDownCircle, Users, Headset, Star, Gift, LayoutGrid, MessageSquare, Send } from 'lucide-react';
import Logo from '../components/Logo';

interface DashboardProps {
  user: User;
  setView: (view: View) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setView }) => {
  const [showNotice, setShowNotice] = useState(false);

  useEffect(() => {
    const noticeDismissed = sessionStorage.getItem('rcb_notice_dismissed');
    if (!noticeDismissed) {
      setShowNotice(true);
    }
  }, []);

  const handleCloseNotice = () => {
    setShowNotice(false);
    sessionStorage.setItem('rcb_notice_dismissed', 'true');
  };

  const quickActions = [
    { label: 'إيداع', icon: ArrowUpCircle, view: View.DEPOSIT, color: 'text-emerald-600 bg-emerald-50' },
    { label: 'سحب', icon: ArrowDownCircle, view: View.WITHDRAW, color: 'text-rose-600 bg-rose-50' },
    { label: 'فريقك', icon: Users, view: View.REFERRAL, color: 'text-violet-600 bg-violet-50' },
    { label: 'الدعم', icon: Headset, view: View.CUSTOMER_SERVICE, color: 'text-blue-600 bg-blue-50' },
  ];

  return (
    <div className="flex flex-col bg-white min-h-screen pb-20 font-['Cairo']">
      {/* Header with Professional Blue Gradient */}
      <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-violet-700 text-white px-6 pt-10 pb-16 rounded-b-[50px] shadow-2xl relative overflow-hidden">
        <div className="absolute right-[-10%] top-[-10%] opacity-10 rotate-12 scale-150">
          <Logo size="large" />
        </div>
        
        <div className="flex justify-between items-center mb-8 relative z-10">
          <div className="flex items-center gap-2">
            <div className="p-1.5 bg-white/20 backdrop-blur-md rounded-xl">
              <Logo size="small" />
            </div>
            <span className="font-black text-xl italic tracking-tighter uppercase">RCB <span className="text-blue-200">INVEST</span></span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setView(View.PROFILE)} className="w-11 h-11 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/10 hover:bg-white/30 transition-all">
              <LayoutGrid size={22} />
            </button>
          </div>
        </div>

        <div className="relative z-10">
          <p className="text-blue-100 text-[10px] font-black uppercase tracking-[0.2em] mb-2 opacity-80">محفظتك الاستثمارية</p>
          <div className="flex items-baseline gap-3">
            <h2 className="text-5xl font-black italic tracking-tighter drop-shadow-lg">{user.balance.toFixed(2)}</h2>
            <span className="text-blue-200 font-bold text-lg">EGP</span>
          </div>
        </div>
      </div>

      {/* Stats Cards with Glass Effect */}
      <div className="px-6 -mt-10 relative z-20">
        <div className="bg-white/80 backdrop-blur-xl rounded-[35px] p-6 shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex justify-between items-center border border-white/50">
          <div className="text-center flex-1">
            <p className="text-gray-400 text-[9px] font-black uppercase mb-1 tracking-widest">أرباح اليوم</p>
            <p className="font-black text-emerald-600 text-xl tracking-tighter">0.00</p>
          </div>
          <div className="w-px h-10 bg-gray-100"></div>
          <div className="text-center flex-1">
            <p className="text-gray-400 text-[9px] font-black uppercase mb-1 tracking-widest">إجمالي الدخل</p>
            <p className="font-black text-indigo-600 text-xl tracking-tighter">{user.totalEarnings.toFixed(2)}</p>
          </div>
          <div className="w-px h-10 bg-gray-100"></div>
          <div className="text-center flex-1">
            <p className="text-gray-400 text-[9px] font-black uppercase mb-1 tracking-widest">متاح للسحب</p>
            <p className="font-black text-rose-600 text-xl tracking-tighter">{user.withdrawableBalance.toFixed(2)}</p>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="px-6 mt-10 grid grid-cols-4 gap-4">
        {quickActions.map((action, i) => {
          const Icon = action.icon;
          return (
            <button key={i} onClick={() => setView(action.view)} className="flex flex-col items-center gap-2 group">
              <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center shadow-sm transition-all group-active:scale-90 group-hover:shadow-md border border-white ${action.color}`}>
                <Icon size={26} className="stroke-[2.5px]" />
              </div>
              <span className="text-[10px] font-black text-gray-500 uppercase tracking-tight">{action.label}</span>
            </button>
          );
        })}
      </div>

      {/* Promotions Section */}
      <div className="px-6 mt-10 grid grid-cols-2 gap-4">
        <div onClick={() => setView(View.TASKS)} className="bg-gradient-to-br from-amber-400 to-orange-600 p-6 rounded-[40px] h-36 flex flex-col justify-end text-white shadow-lg shadow-orange-100 active:scale-95 transition-all relative overflow-hidden border border-white/20">
          <Star className="absolute top-4 right-4 text-white/40" size={40} />
          <h3 className="font-black text-xl italic leading-none">المهام</h3>
          <p className="text-[10px] font-bold text-amber-100 mt-2 opacity-90 uppercase tracking-widest">شاهد واربح</p>
        </div>
        <div onClick={() => setView(View.WHEEL)} className="bg-gradient-to-br from-rose-500 to-red-700 p-6 rounded-[40px] h-36 flex flex-col justify-end text-white shadow-lg shadow-red-100 active:scale-95 transition-all relative overflow-hidden border border-white/20">
          <Gift className="absolute top-4 right-4 text-white/40" size={40} />
          <h3 className="font-black text-xl italic leading-none">عجلة الحظ</h3>
          <p className="text-[10px] font-bold text-red-100 mt-2 opacity-90 uppercase tracking-widest">جوائز فورية</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="px-6 mt-10 mb-6">
        <div className="flex justify-between items-center mb-6 px-2">
          <h3 className="font-black text-gray-800 text-sm tracking-tight uppercase">النشاط الأخير</h3>
          <button onClick={() => setView(View.HISTORY)} className="text-blue-600 text-[10px] font-black underline underline-offset-4">السجل الكامل</button>
        </div>
        <div className="space-y-3">
          {[1,2].map(i => (
            <div key={i} className="bg-white p-5 rounded-[28px] border border-gray-100 flex items-center justify-between shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-blue-600 border border-gray-100">
                  <Wallet size={20} />
                </div>
                <div>
                  <p className="text-xs font-black text-gray-800">إيداع ناجح ⚡</p>
                  <p className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">محفظة ذكية</p>
                </div>
              </div>
              <p className="text-emerald-600 font-black text-lg">+{i*2500}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Notice Modal (إخطار) */}
      {showNotice && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white rounded-[45px] w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in duration-300 border border-gray-100">
            {/* Modal Header */}
            <div className="bg-gradient-to-br from-violet-100 to-purple-200 p-8 flex flex-col items-center relative">
               <div className="bg-violet-600 p-4 rounded-3xl text-white shadow-lg shadow-violet-200 mb-4 transform -rotate-12">
                  <MessageSquare size={36} fill="currentColor" />
               </div>
               <h3 className="text-4xl font-black text-gray-900 tracking-tighter">إخطار</h3>
            </div>
            
            {/* Modal Content */}
            <div className="p-8 text-right space-y-6">
               <p className="text-gray-500 text-xs font-bold leading-relaxed">
                  منصة RCB Invest هي قوة صاعدة في عالم التكنولوجيا المالية والترفيه الرقمي. هدفنا هو الاحتفاء بالحياة اليومية وإلهام الناس من خلال تجارب استثمارية فريدة وعوائد مجزية.
               </p>
               
               <div className="space-y-3 text-gray-800 font-bold text-xs">
                  <div className="flex gap-2">
                    <span className="text-violet-600 font-black">1.</span>
                    <p>مكافأة عمل المهمة اليومية: 5 جنيه مصري.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-violet-600 font-black">2.</span>
                    <p>قم بدعوة مرؤوسيك للاستثمار واحصل على مكافأة نقدية بنسبة 12% من مبلغ استثماراتهم.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-violet-600 font-black">3.</span>
                    <p>سيتم تعيين شركاء امتياز حصريين في مصر قريباً لدعم التوسع.</p>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-violet-600 font-black">4.</span>
                    <p>للحصول على المزيد من فرص الكسب انضم إلى مجموعة Telegram الرسمية.</p>
                  </div>
               </div>

               {/* Modal Buttons */}
               <div className="flex gap-3 pt-4">
                  <button 
                    onClick={handleCloseNotice}
                    className="flex-1 py-5 bg-violet-600 text-white rounded-[25px] font-black text-lg shadow-xl shadow-violet-100 active:scale-95 transition-all"
                  >
                    موافق
                  </button>
                  <a 
                    href="https://t.me/+4viXwYxnbyplOTc0" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 py-5 bg-blue-500 text-white rounded-[25px] font-black text-lg shadow-xl shadow-blue-100 flex items-center justify-center gap-2 active:scale-95 transition-all"
                  >
                    <Send size={20} />
                    Telegram
                  </a>
               </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
