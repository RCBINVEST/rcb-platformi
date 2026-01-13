
import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { User, View, Transaction } from '../types';
import { ChevronRight, ShieldCheck, AlertCircle, User as UserIcon, Building2, Phone, ArrowDownCircle } from 'lucide-react';

interface WithdrawProps {
  user: User;
  setUser: (user: User) => void;
  setView: (view: View) => void;
}

const SUPABASE_URL = 'https://odsndrdmgtcohrxxpdov.supabase.co';
const SUPABASE_ANON_KEY = (typeof process !== 'undefined' && process.env.API_KEY) ? process.env.API_KEY : (typeof process !== 'undefined' && process.env.SUPABASE_KEY ? process.env.SUPABASE_KEY : '');
const supabase = (SUPABASE_URL && SUPABASE_ANON_KEY) ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const Withdraw: React.FC<WithdrawProps> = ({ user, setUser, setView }) => {
  const [amount, setAmount] = useState('');
  const [wallet, setWallet] = useState(user.bankAccount?.walletNumber || '');
  const [accountName, setAccountName] = useState(user.bankAccount?.accountName || '');
  const [provider, setProvider] = useState(user.bankAccount?.provider || 'vodafone');
  const [loading, setLoading] = useState(false);

  const handleWithdraw = async () => {
    const val = parseFloat(amount);
    if (!val || val < 25) {
      alert('الحد الأدنى للسحب هو 25 جنيه.');
      return;
    }
    if (val > user.withdrawableBalance) {
      alert('رصيدك القابل للسحب غير كافٍ.');
      return;
    }
    if (!wallet || !accountName) {
      alert('يرجى إكمال جميع بيانات السحب.');
      return;
    }

    if (!supabase) return;

    setLoading(true);
    
    const id = 'WD' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    try {
      // 1. تسجيل العملية في جدول المعاملات
      const { error: txError } = await supabase.from('transactions').insert({
        id,
        userPhone: user.phoneNumber,
        type: 'withdraw',
        amount: val,
        status: 'pending',
        date: new Date().toISOString(),
        description: `سحب أرباح إلى ${provider} (${wallet})`
      });

      if (txError) throw txError;

      // 2. خصم المبلغ من رصيد المستخدم محلياً وفي السحابة
      const updatedUser: User = {
        ...user,
        withdrawableBalance: user.withdrawableBalance - val,
        balance: user.balance - val
      };

      await setUser(updatedUser);

      alert(`تم إرسال طلب السحب بنجاح. سيتم تحويل المبلغ بعد مراجعة البيانات خلال 24 ساعة.`);
      setView(View.DASHBOARD);
    } catch (err) {
      console.error(err);
      alert('حدث خطأ أثناء معالجة الطلب. يرجى المحاولة لاحقاً.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col bg-white min-h-screen">
      <div className="bg-white/95 backdrop-blur-md px-6 py-6 sticky top-0 z-30 border-b border-gray-50 flex items-center justify-between">
        <button onClick={() => setView(View.DASHBOARD)} className="text-gray-400 bg-gray-50 p-2 rounded-xl border border-gray-100">
          <ChevronRight size={22} />
        </button>
        <h1 className="text-lg font-black text-gray-900 italic tracking-tighter uppercase">Get <span className="text-rose-600">Paid</span></h1>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-8">
        <div className="bg-gradient-to-br from-rose-600 via-pink-600 to-rose-800 p-8 rounded-[45px] text-white shadow-2xl shadow-rose-100 relative overflow-hidden border border-white/20">
          <ArrowDownCircle size={100} className="absolute -right-10 -bottom-10 opacity-10" />
          <p className="text-rose-100 text-[10px] font-black uppercase tracking-widest mb-2 opacity-80">أرباحك القابلة للسحب الفوري</p>
          <div className="flex items-baseline gap-2">
            <h2 className="text-4xl font-black italic tracking-tighter">{user.withdrawableBalance.toFixed(2)}</h2>
            <span className="text-rose-200 font-bold uppercase">EGP</span>
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="font-black text-gray-800 text-sm px-2 tracking-tight uppercase">تأكيد بيانات التحويل</h3>
          
          <div className="space-y-4">
            <div className="relative group">
              <input
                type="text"
                placeholder="اسم صاحب الحساب (المحفظة)"
                className="w-full pl-14 pr-6 py-5 rounded-[25px] border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-rose-500 focus:outline-none font-black text-gray-900 transition-all shadow-sm"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
              />
              <UserIcon className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-rose-500 transition-colors" size={22} />
            </div>

            <div className="relative group">
               <select 
                 className="w-full pl-14 pr-6 py-5 rounded-[25px] border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-rose-500 focus:outline-none appearance-none font-black text-gray-900 transition-all shadow-sm"
                 value={provider}
                 onChange={(e) => setProvider(e.target.value)}
               >
                 <option value="vodafone">Vodafone Cash</option>
                 <option value="etisalat">Etisalat Cash</option>
                 <option value="orange">Orange Cash</option>
                 <option value="instapay">InstaPay / Bank</option>
               </select>
               <Building2 className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-rose-500 transition-colors" size={22} />
               <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400">
                 <ChevronRight size={20} className="rotate-90" />
               </div>
            </div>

            <div className="relative group">
              <input
                type="text"
                placeholder="رقم المحفظة / IBAN"
                className="w-full pl-14 pr-6 py-5 rounded-[25px] border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-rose-500 focus:outline-none font-black font-mono text-gray-900 transition-all shadow-sm"
                value={wallet}
                onChange={(e) => setWallet(e.target.value)}
              />
              <Phone className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-300 group-focus-within:text-rose-500 transition-colors" size={22} />
            </div>

            <div className="space-y-1.5 pt-4">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mr-4">المبلغ المراد استلامه</p>
              <input
                type="number"
                placeholder="0.00"
                className="w-full px-6 py-6 rounded-[30px] border-2 border-gray-50 bg-gray-50 focus:bg-white focus:border-rose-500 focus:outline-none font-black text-center text-3xl text-rose-600 transition-all shadow-inner"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="bg-rose-50 p-6 rounded-[35px] border border-rose-100 flex gap-4">
          <AlertCircle className="text-rose-600 shrink-0" size={24} />
          <div className="text-[10px] text-rose-800 leading-relaxed font-black">
            <p className="uppercase tracking-widest mb-1">سياسة السحب</p>
            <p className="opacity-70 font-bold leading-normal">• يتم خصم 10% رسوم إدارية للتحويلات البنكية.<br/>• تأكد من صحة البيانات لتفادي تأخير وصول الأموال.</p>
          </div>
        </div>

        <button
          onClick={handleWithdraw}
          disabled={loading}
          className="w-full py-6 bg-gradient-to-r from-rose-600 to-pink-700 text-white rounded-[30px] font-black text-xl shadow-2xl shadow-rose-100 hover:shadow-rose-200 transition-all active:scale-[0.97] disabled:opacity-50 flex items-center justify-center gap-3"
        >
          {loading ? (
            <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          ) : (
            <ShieldCheck size={26} />
          )}
          {loading ? 'جاري التحقق من الطلب...' : 'تأكيد السحب الآن'}
        </button>
      </div>
    </div>
  );
};

export default Withdraw;
