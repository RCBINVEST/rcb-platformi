
import React, { useState } from 'react';
import { User, View, BankAccount } from '../types';
import { ChevronRight, CreditCard, User as UserIcon, Building2, Phone, Save } from 'lucide-react';

interface BankAccountProps {
  user: User;
  onSave: (details: BankAccount) => void;
  setView: (view: View) => void;
}

const BankAccountView: React.FC<BankAccountProps> = ({ user, onSave, setView }) => {
  const [accountName, setAccountName] = useState(user.bankAccount?.accountName || '');
  const [provider, setProvider] = useState(user.bankAccount?.provider || 'vodafone');
  const [walletNumber, setWalletNumber] = useState(user.bankAccount?.walletNumber || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!accountName || !walletNumber) {
      alert('يرجى ملء جميع الحقول');
      return;
    }
    onSave({ accountName, provider, walletNumber });
  };

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      <div className="bg-white px-6 py-6 sticky top-0 z-10 border-b border-gray-100 flex items-center justify-between">
        <button onClick={() => setView(View.PROFILE)} className="text-gray-400">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">إدارة الحساب البنكي</h1>
        <div className="w-6"></div>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl flex flex-col items-center text-center">
           <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mb-4">
              <CreditCard size={32} />
           </div>
           <h2 className="text-xl font-bold">بيانات السحب الافتراضية</h2>
           <p className="text-indigo-100 text-xs mt-1">تستخدم هذه البيانات لتسريع عمليات سحب الأرباح</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 mr-2">اسم صاحب الحساب</label>
            <div className="relative">
              <input
                type="text"
                placeholder="الاسم الثلاثي كما هو في المحفظة"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white shadow-sm"
                value={accountName}
                onChange={(e) => setAccountName(e.target.value)}
              />
              <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 mr-2">وسيلة السحب</label>
            <div className="relative">
              <select 
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white shadow-sm appearance-none font-bold"
                value={provider}
                onChange={(e) => setProvider(e.target.value)}
              >
                <option value="vodafone">فودافون كاش</option>
                <option value="etisalat">اتصالات كاش</option>
                <option value="orange">أورنج كاش</option>
                <option value="instapay">إنستا باي (IBAN)</option>
              </select>
              <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-400 mr-2">رقم الهاتف أو IBAN</label>
            <div className="relative">
              <input
                type="text"
                placeholder="01xxxxxxxxx"
                className="w-full pl-12 pr-4 py-4 rounded-2xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-600 bg-white shadow-sm font-mono"
                value={walletNumber}
                onChange={(e) => setWalletNumber(e.target.value)}
              />
              <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl hover:bg-indigo-700 transition-all active:scale-95 flex items-center justify-center gap-2 mt-8"
          >
            <Save size={24} />
            حفظ البيانات
          </button>
        </form>
      </div>
    </div>
  );
};

export default BankAccountView;
