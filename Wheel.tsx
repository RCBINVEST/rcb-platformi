
import React, { useState } from 'react';
import { User, View } from '../types';
import { ChevronRight, Trophy, Sparkles, Gift, Info, Star } from 'lucide-react';

interface WheelProps {
  user: User;
  setUser: (user: User) => void;
  setView: (view: View) => void;
}

const Wheel: React.FC<WheelProps> = ({ user, setUser, setView }) => {
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [lastWin, setLastWin] = useState<string | null>(null);

  // مصفوفة الجوائز الظاهرة على العجلة (تصميم فقط)
  const prizes = [
    { label: '300 ج.م', value: 300, type: 'cash' },
    { label: 'حظ أوفر', value: 0, type: 'none' },
    { label: '100 ج.م', value: 100, type: 'cash' },
    { label: 'حظ أوفر', value: 0, type: 'none' },
    { label: '70 ج.م', value: 70, type: 'cash' },
    { label: 'حظ أوفر', value: 0, type: 'none' },
    { label: '30 ج.م', value: 30, type: 'cash' },
    { label: 'حظ أوفر', value: 0, type: 'none' },
  ];

  // لوجيك سري: تحديد الجائزة بناءً على باقة المستخدم
  const determineWinIndex = () => {
    const packsCount = user.activeProducts.length;
    let targetValue = 0;
    
    if (packsCount >= 5) targetValue = 300;
    else if (packsCount >= 3) targetValue = 100;
    else if (packsCount === 2) targetValue = 70;
    else if (packsCount === 1) targetValue = 30;
    else targetValue = 0; // للمجاني حظ أوفر دائماً إلا لو أودع

    // إذا كان TargetValue 0 نختار أي قسم "حظ أوفر"
    if (targetValue === 0) return 1; 
    
    // نجد القسم الذي يطابق المبلغ المخصص للباقة
    return prizes.findIndex(p => p.value === targetValue);
  };

  const spin = () => {
    if (spinning || (user.spinsAvailable || 0) < 1) return;
    setSpinning(true);
    
    const winIndex = determineWinIndex();
    const segmentAngle = 360 / prizes.length;
    // دوران العجلة 10 مرات ثم الوقوف عند الجائزة المحددة
    const targetRotation = rotation + (360 * 10) - (winIndex * segmentAngle);
    
    setRotation(targetRotation);

    setTimeout(() => {
      setSpinning(false);
      const win = prizes[winIndex];
      const updatedUser = { ...user, spinsAvailable: (user.spinsAvailable || 0) - 1 };
      
      if (win.type === 'cash') {
        updatedUser.balance += win.value;
        updatedUser.withdrawableBalance += win.value;
        setLastWin(`مذهل! لقد ربحت الجائزة الكبرى بقيمة ${win.value} جنيه`);
      } else {
        setLastWin('حظ أوفر في اللفة القادمة!');
      }
      
      setUser(updatedUser);
    }, 4000);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white relative overflow-hidden font-['Cairo']">
      {/* Background Decor */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-orange-100 rounded-full blur-[100px] opacity-50"></div>
      
      <div className="flex justify-between items-center p-6 z-20">
        <button onClick={() => setView(View.DASHBOARD)} className="text-gray-400 bg-gray-50 p-2 rounded-xl border border-gray-100">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-2xl font-black text-gray-900 italic tracking-tighter uppercase">GOLDEN <span className="text-orange-500">WHEEL</span></h1>
        <div className="w-10"></div>
      </div>

      <div className="px-8 z-20 mb-8">
        <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-7 rounded-[40px] shadow-2xl flex justify-between items-center border border-white/10">
          <div className="space-y-1">
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-orange-400">محاولاتك المتبقية</p>
            <span className="text-5xl font-black italic tracking-tighter">{user.spinsAvailable || 0}</span>
          </div>
          <div className="bg-orange-500/20 p-4 rounded-3xl border border-orange-500/30">
            <Gift size={36} className="text-orange-500" />
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 px-4">
        {/* The Wheel UI */}
        <div className="relative w-80 h-80 rounded-full border-[15px] border-gray-900 shadow-[0_30px_80px_rgba(0,0,0,0.2)] z-10 flex items-center justify-center bg-gray-100 ring-[12px] ring-orange-50">
          <div className="w-full h-full rounded-full overflow-hidden transition-transform duration-[4000ms] ease-[cubic-bezier(0.15,0,0.1,1)] shadow-inner" style={{ transform: `rotate(${rotation}deg)` }}>
            {prizes.map((prize, i) => (
              <div key={i} className="absolute w-full h-full origin-center" style={{ transform: `rotate(${i * 45}deg)` }}>
                <div className={`w-full h-full absolute ${i % 2 === 0 ? 'bg-orange-500' : 'bg-white'} border-r border-gray-900/5`} style={{ clipPath: 'polygon(50% 50%, 50% 0, 100% 0, 100% 15%)' }}></div>
                <div className="absolute left-[62%] top-12 text-center" style={{ transform: 'rotate(22.5deg)' }}>
                  <p className={`text-[12px] font-black leading-none ${i % 2 === 0 ? 'text-white' : 'text-gray-900'} drop-shadow-sm`}>
                    {prize.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Indicator Pointer */}
          <div className="absolute inset-0 m-auto w-16 h-16 z-30 bg-white rounded-full border-[6px] border-gray-900 shadow-2xl flex items-center justify-center">
             <div className="w-0 h-0 border-l-[18px] border-l-transparent border-r-[18px] border-r-transparent border-b-[35px] border-b-gray-900 absolute top-[-30px]"></div>
             <div className="bg-orange-500 p-2.5 rounded-full text-white shadow-inner animate-pulse">
                <Star size={22} fill="currentColor" />
             </div>
          </div>
        </div>

        <button 
          onClick={spin} 
          disabled={spinning || (user.spinsAvailable || 0) < 1} 
          className={`mt-14 w-full max-w-[320px] py-6 rounded-[35px] font-black text-2xl text-white shadow-[0_20px_40px_rgba(249,115,22,0.3)] transition-all active:scale-95 ${
            (user.spinsAvailable || 0) < 1 
            ? 'bg-gray-200 text-gray-400 cursor-not-allowed shadow-none' 
            : 'bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:brightness-110'
          }`}
        >
          {spinning ? 'جاري السحب...' : (user.spinsAvailable || 0) < 1 ? 'تحتاج إلى لفات' : 'إبدأ السحب الآن'}
        </button>
      </div>

      {/* Footer Info */}
      <div className="p-8">
        <div className="bg-gray-50 border border-gray-100 rounded-[40px] p-6 flex gap-4 items-center">
          <div className="bg-orange-100 p-3 rounded-2xl text-orange-600 shrink-0">
             <Info size={20} />
          </div>
          <div className="text-[10px] text-gray-500 font-bold leading-relaxed">
            <p className="text-gray-900 font-black uppercase tracking-widest mb-1">كيف تحصل على لفات إضافية؟</p>
            <p>قم بإيداع أي مبلغ في حسابك أو قم بدعوة صديق ليقوم بأول عملية إيداع له.</p>
          </div>
        </div>
      </div>

      {/* Win Modal */}
      {lastWin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-8 bg-black/70 backdrop-blur-md animate-in fade-in">
          <div className="bg-white rounded-[50px] p-12 text-center w-full max-w-xs border-b-[10px] border-orange-500 shadow-2xl animate-in zoom-in">
            <div className="w-24 h-24 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                <Trophy className="text-orange-600 animate-bounce" size={56} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-10 tracking-tighter leading-tight italic">{lastWin}</h3>
            <button 
                onClick={() => setLastWin(null)} 
                className="w-full py-5 bg-gray-900 text-white rounded-[25px] font-black text-lg shadow-xl active:scale-95 transition-all"
            >
                إغلاق
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Wheel;
