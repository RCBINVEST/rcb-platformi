
import React, { useState } from 'react';
import { User, View, Product } from '../types';
import { ChevronRight, ShieldCheck, Clock, TrendingUp, Wallet, Zap, Lock, Info, Table as TableIcon } from 'lucide-react';
import Logo from '../components/Logo';

interface ProductsProps {
  user: User;
  setUser: (user: User) => void;
  setView: (view: View) => void;
  products: Product[];
}

const Products: React.FC<ProductsProps> = ({ user, setUser, setView, products }) => {
  const [showTable, setShowTable] = useState(false);

  const handlePurchase = (product: Product) => {
    if (product.isLocked) {
      alert("هذه الباقة غير متوفرة حالياً. ترقبوا إطلاقها قريباً!");
      return;
    }

    const currentBalance = Number(user.balance);
    const productPrice = Number(product.price);

    if (currentBalance < productPrice) {
      alert(`رصيدك الحالي غير كافٍ. تحتاج إلى ${productPrice} EGP.`);
      setView(View.DEPOSIT);
      return;
    }

    if (window.confirm(`هل تود الاشتراك في باقة ${product.name}؟`)) {
      const updatedUser: User = {
        ...user,
        balance: currentBalance - productPrice,
        activeProducts: [...(user.activeProducts || []), product.id],
        hasMadeDeposit: true
      };
      setUser(updatedUser);
      alert("تم الشراء بنجاح");
      setView(View.DASHBOARD);
    }
  };

  return (
    <div className="flex flex-col bg-white min-h-screen pb-28 font-['Cairo']">
      {/* Dynamic Header */}
      <div className="bg-white/90 backdrop-blur-md px-6 py-6 sticky top-0 z-30 border-b border-gray-100 flex items-center justify-between">
        <button onClick={() => setView(View.DASHBOARD)} className="text-gray-400 bg-gray-50 p-2 rounded-xl border border-gray-100 transition-all hover:text-indigo-600">
          <ChevronRight size={22} />
        </button>
        <h1 className="text-lg font-black text-gray-900 tracking-tighter italic uppercase">Investment <span className="text-orange-500 underline decoration-2 underline-offset-4">Packs</span></h1>
        <div className="w-10"></div>
      </div>

      <div className="px-6 mt-6">
        <div className="bg-gradient-to-r from-orange-500 to-amber-500 p-6 rounded-[35px] flex items-center justify-between text-white shadow-xl shadow-orange-100 border border-white/20">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2.5 rounded-2xl backdrop-blur-sm"><Wallet size={22} /></div>
            <div>
              <p className="text-[10px] font-black uppercase opacity-80 tracking-widest">رصيدك الحالي</p>
              <span className="text-sm font-black">جاهز للاستثمار</span>
            </div>
          </div>
          <span className="text-3xl font-black italic tracking-tighter">{Number(user.balance).toFixed(2)} <small className="text-xs">EGP</small></span>
        </div>
      </div>

      <div className="p-6 space-y-8">
        {products.map((product, idx) => {
          const isActive = (user.activeProducts || []).includes(product.id);
          const isLocked = product.isLocked;
          
          const gradients = [
            'from-indigo-600 to-blue-500',
            'from-amber-500 to-orange-600',
            'from-emerald-600 to-teal-500',
            'from-rose-600 to-pink-600',
            'from-violet-600 to-indigo-700',
            'from-slate-800 to-gray-900'
          ];
          const currentGradient = gradients[idx % gradients.length];

          return (
            <div key={product.id} className={`bg-white rounded-[45px] overflow-hidden border border-gray-100 flex flex-col relative group shadow-sm transition-all duration-500 ${isLocked ? 'grayscale opacity-75' : 'hover:shadow-2xl'}`}>
              <div className={`h-48 bg-gradient-to-br ${currentGradient} relative flex items-center justify-center overflow-hidden`}>
                 <div className="absolute right-[-10%] bottom-[-10%] opacity-10 scale-150 rotate-12">
                    <Logo size="large" />
                 </div>
                 <div className="absolute top-6 left-6 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 flex items-center gap-2">
                    {isLocked && <Lock size={12} className="text-white" />}
                    <span className="text-white text-[10px] font-black uppercase tracking-[0.2em]">{isLocked ? 'قريباً' : `Tier ${idx + 1}`}</span>
                 </div>
                 <h2 className="text-white text-5xl font-black italic tracking-tighter z-10 drop-shadow-2xl">{product.name}</h2>
                 
                 {isLocked && (
                   <div className="absolute inset-0 bg-black/20 backdrop-blur-[2px] flex items-center justify-center z-20">
                      <div className="bg-white/90 px-6 py-2 rounded-2xl shadow-xl flex items-center gap-3">
                         <Lock size={20} className="text-slate-900" />
                         <span className="font-black text-slate-900 tracking-tighter uppercase italic">Coming Soon</span>
                      </div>
                   </div>
                 )}
              </div>

              <div className="p-8">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <p className="text-gray-400 text-[10px] font-black uppercase mb-2 tracking-widest">تكلفة الباقة</p>
                    <div className="flex items-baseline gap-1">
                      <p className="text-4xl font-black text-gray-900 tracking-tighter">{product.price}</p>
                      <span className="text-sm font-black text-gray-400">EGP</span>
                    </div>
                  </div>
                  <div className={`text-left px-5 py-3 rounded-3xl border ${isLocked ? 'bg-slate-50 border-slate-100' : 'bg-emerald-50 border-emerald-100'}`}>
                    <p className={`${isLocked ? 'text-slate-400' : 'text-emerald-700'} text-[10px] font-black uppercase mb-1 tracking-widest`}>ربح يومي</p>
                    <p className={`text-xl font-black tracking-tighter ${isLocked ? 'text-slate-400' : 'text-emerald-600'}`}>{product.dailyIncomeMin}-{product.dailyIncomeMax}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-gray-50 p-5 rounded-3xl flex items-center gap-4 border border-gray-100">
                    <div className="bg-white p-2.5 rounded-xl shadow-sm"><Clock size={20} className={isLocked ? 'text-slate-300' : 'text-indigo-600'} /></div>
                    <div><p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-0.5">المدة</p><p className="text-sm font-black text-gray-800">{product.duration} أيام</p></div>
                  </div>
                  <div className="bg-gray-50 p-5 rounded-3xl flex items-center gap-4 border border-gray-100">
                    <div className="bg-white p-2.5 rounded-xl shadow-sm"><TrendingUp size={20} className={isLocked ? 'text-slate-300' : 'text-orange-500'} /></div>
                    <div><p className="text-[9px] text-gray-400 font-black uppercase tracking-widest mb-0.5">إجمالي العائد</p><p className="text-sm font-black text-gray-800">{(product.dailyIncomeMin * product.duration).toFixed(0)}+ EGP</p></div>
                  </div>
                </div>

                <button
                  onClick={() => handlePurchase(product)}
                  disabled={isLocked}
                  className={`w-full py-5 rounded-[25px] font-black text-xl transition-all active:scale-[0.97] shadow-lg flex items-center justify-center gap-3 ${
                    isLocked ? 'bg-slate-200 text-slate-400 shadow-none cursor-not-allowed' :
                    isActive ? 'bg-indigo-600 text-white shadow-indigo-100' : 
                    'bg-gradient-to-r from-orange-500 to-amber-600 text-white shadow-orange-100 hover:shadow-orange-200'
                  }`}
                >
                  {isLocked ? <Lock size={24} /> : isActive ? <ShieldCheck size={24} /> : <Zap size={24} />}
                  {isLocked ? 'قريباً جداً' : isActive ? 'إعادة الاستثمار' : 'تفعيل الباقة الآن'}
                </button>
              </div>
            </div>
          );
        })}

        {/* Product Comparison Table Section */}
        <div className="mt-12 bg-slate-50 rounded-[40px] p-8 border border-slate-100">
           <div className="flex items-center justify-between mb-6">
              <button 
                onClick={() => setShowTable(!showTable)}
                className="bg-white p-3 rounded-2xl shadow-sm border border-slate-200 text-indigo-600 active:scale-90 transition-all"
              >
                <TableIcon size={20} />
              </button>
              <div className="text-right">
                <h3 className="font-black text-slate-900 text-xl tracking-tighter">جدول تحليل العوائد</h3>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">مقارنة شاملة لجميع الفئات</p>
              </div>
           </div>

           {showTable ? (
             <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-white animate-in fade-in slide-in-from-top-4">
                <table className="w-full text-right text-xs">
                   <thead className="bg-slate-900 text-white uppercase font-black tracking-widest">
                      <tr>
                        <th className="px-4 py-4 border-l border-slate-800">الباقة</th>
                        <th className="px-4 py-4 border-l border-slate-800">السعر</th>
                        <th className="px-4 py-4 border-l border-slate-800">الربح/يوم</th>
                        <th className="px-4 py-4">الإجمالي</th>
                      </tr>
                   </thead>
                   <tbody className="font-bold text-slate-600">
                      {products.map((p, i) => (
                        <tr key={p.id} className={`${i % 2 === 0 ? 'bg-white' : 'bg-slate-50'} border-b border-slate-100 ${p.isLocked ? 'opacity-50 grayscale bg-slate-100' : ''}`}>
                          <td className="px-4 py-4 font-black text-slate-900">{p.name}</td>
                          <td className="px-4 py-4">{p.price} EGP</td>
                          <td className="px-4 py-4 text-emerald-600">{p.dailyIncomeMin}-{p.dailyIncomeMax}</td>
                          <td className="px-4 py-4 text-indigo-600">{(p.dailyIncomeMin * p.duration)}+</td>
                        </tr>
                      ))}
                   </tbody>
                </table>
             </div>
           ) : (
             <button 
               onClick={() => setShowTable(true)}
               className="w-full py-4 bg-white border border-dashed border-slate-300 rounded-3xl text-slate-400 font-black text-xs hover:bg-slate-100 transition-all"
             >
               اضغط لعرض تفاصيل الربح لكل الباقات
             </button>
           )}

           <div className="mt-6 bg-white/50 p-4 rounded-2xl border border-slate-200 flex gap-3">
              <Info size={16} className="text-slate-400 shrink-0 mt-0.5" />
              <p className="text-[9px] font-bold text-slate-500 leading-relaxed">
                * جميع الأرباح المحتسبة في الجدول أعلاه هي تقديرية بناءً على الحد الأدنى للدخل اليومي لكل باقة خلال مدة استثمار 7 أيام.
              </p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Products;
