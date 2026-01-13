
import React, { useState } from 'react';
import { User, View } from '../types';
import { ChevronRight, CreditCard, AlertCircle, ShieldCheck, Wallet, ArrowUpCircle } from 'lucide-react';

interface DepositProps {
  user: User;
  onDeposit: (amount: number, method: string) => void;
  setView: (view: View) => void;
}

const Deposit: React.FC<DepositProps> = ({ user, onDeposit, setView }) => {
  const [amount, setAmount] = useState<string>('');
  const [method, setMethod] = useState('vodafone');

  const amounts = [450, 1000, 2500, 5000, 10000, 25000];

  const handleInitiate = () => {
    const val = parseInt(amount);
    if (!val || val < 450) {
      alert('الحد الأدنى للإيداع هو 450 جنيه مصري.');
      return;
    }
    onDeposit(val, method);
  };

  return (
    <div className="flex flex-col bg-white min-h-screen">
      {/* Professional Emerald Header */}
      <div className="bg-white/95 backdrop-blur-md px-6 py-6 sticky top-0 z-30 border-b border-gray-50 flex items-center justify-between">
        <button onClick={() => setView(View.DASHBOARD)} className="text-gray-400 bg-gray-50 p-2 rounded-xl border border-gray-100">
          <ChevronRight size={22} />
        </button>
        <h1 className="text-lg font-black text-gray-900 italic tracking-tighter uppercase">Add <span className="text-emerald-600">Funds</span></h1>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-8">
        <div className="bg-gradient-to-br from-emerald-600 via-teal-600 to-indigo-700 p-8 rounded-[45px] text-white shadow-2xl shadow-emerald-100 relative overflow-hidden border border-white/20">
          <ArrowUpCircle size={100} className="absolute -right-10 -bottom-10 opacity-10" />
          <p className="text-emerald-100 text-[10px] font-black uppercase tracking-widest mb-2 opacity-80">الرصيد المتوفر حالياً</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-4xl font-black italic tracking-tighter">{user.balance.toFixed(2)}</h2>
            <span className="text-emerald-200 font-bold uppercase">EGP</span>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center px-2">
            <h3 className="font-black text-gray-800 text-sm tracking-tight uppercase">المبالغ المقترحة</h3>
            <span className="text-emerald-600 text-[10px] font-black uppercase tracking-widest">شحن سريع</span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {amounts.map((amt) => (
              <button
                key={amt}
                onClick={() => setAmount(amt.toString())}
                className={`py-4 rounded-[22px] border-2 transition-all font-black text-sm tracking-tight ${
                  amount === amt.toString() ? 'border-emerald-600 bg-emerald-50 text-emerald-700 shadow-md' : 'border-gray-50 bg-gray-50 text-gray-400'
                }`}
              >
                {amt}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-black text-gray-800 text-sm px-2 tracking-tight uppercase">بوابات الدفع الذكية</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { id: 'vodafone', label: 'Vodafone Cash', color: 'bg-rose-500' },
              { id: 'etisalat', label: 'Etisalat Cash', color: 'bg-emerald-500' },
              { id: 'orange', label: 'Orange Cash', color: 'bg-orange-500' },
              { id: 'instapay', label: 'InstaPay', color: 'bg-indigo-600' }
            ].map((m) => (
              <button
                key={m.id}
                onClick={() => setMethod(m.id)}
                className={`p-5 rounded-[30px] border-2 flex flex-col items-center gap-3 transition-all ${
                  method === m.id ? 'border-emerald-600 bg-white shadow-xl' : 'border-gray-50 bg-gray-50'
                }`}
              >
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg ${method === m.id ? m.color : 'bg-gray-300'}`}>
                  <CreditCard size={22} />
                </div>
                <span className={`text-[10px] font-black uppercase tracking-tighter ${method === m.id ? 'text-gray-900' : 'text-gray-400'}`}>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <input
            type="number"
            placeholder="أدخل مبلغاً مخصصاً (450+)"
            className="w-full px-8 py-5 rounded-[25px] border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-emerald-600 focus:outline-none font-black text-center text-xl transition-all text-gray-900"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
          />
        </div>

        <div className="bg-emerald-50 p-6 rounded-[35px] border border-emerald-100 flex gap-4">
          <AlertCircle className="text-emerald-600 shrink-0" size={24} />
          <div className="text-[10px] text-emerald-800 leading-relaxed font-black">
            <p className="uppercase tracking-widest mb-1">دفع مشفر وآمن</p>
            <p className="opacity-70 font-bold leading-normal">تستخدم RCB أعلى معايير التشفير البنكي لحماية معاملاتك المالية وضمان وصول رصيدك فوراً.</p>
          </div>
        </div>

        <button
          onClick={handleInitiate}
          className="w-full py-6 bg-gradient-to-r from-emerald-600 to-indigo-700 text-white rounded-[30px] font-black text-xl shadow-2xl shadow-emerald-100 hover:shadow-emerald-200 transition-all active:scale-[0.97] flex items-center justify-center gap-3"
        >
          <ShieldCheck size={26} />
          بدء الإيداع الآمن
        </button>
      </div>
    </div>
  );
};

export default Deposit;
