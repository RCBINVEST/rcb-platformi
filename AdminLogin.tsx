
import React, { useState } from 'react';
import { ShieldAlert, ChevronRight, Lock, Key } from 'lucide-react';
import Logo from '../components/Logo';

interface AdminLoginProps {
  onLogin: () => void;
  onCancel: () => void;
}

const AdminLogin: React.FC<AdminLoginProps> = ({ onLogin, onCancel }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [securityKey, setSecurityKey] = useState('');
  const [error, setError] = useState('');

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // المفاتيح الصلبة (للتوضيح فقط، في الواقع يفضل استخدام بيئة عمل آمنة)
    if (username === '01153658872' && password === '2004' && securityKey === 'RCB_PRO_X') {
      onLogin();
    } else {
      setError('بيانات المسؤول أو مفتاح الأمان غير صحيحة');
    }
  };

  return (
    <div className="p-6 flex flex-col items-center justify-center min-h-screen bg-slate-900 text-white">
      <div className="mb-8 grayscale">
        <Logo size="large" light />
      </div>
      
      <div className="text-center mb-10">
        <div className="flex items-center justify-center gap-2 mb-2">
           <ShieldAlert className="text-red-500" size={32} />
           <h1 className="text-2xl font-black tracking-tighter uppercase italic text-red-500">Security Terminal</h1>
        </div>
        <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.3em] mt-2">منطقة حماية قصوى - دخول المسؤول</p>
      </div>
      
      <form onSubmit={handleAdminLogin} className="w-full space-y-5 max-w-sm">
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-black text-slate-500 mr-2 tracking-widest">المُعرف الرقمي</label>
          <input
            type="text"
            className="w-full px-5 py-4 rounded-2xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-500 text-lg font-mono"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="ADMIN_ID"
          />
        </div>
        
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-black text-slate-500 mr-2 tracking-widest">كلمة المرور</label>
          <input
            type="password"
            className="w-full px-5 py-4 rounded-2xl bg-slate-800 border border-slate-700 text-white focus:outline-none focus:ring-2 focus:ring-red-500 text-lg"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <div className="space-y-1">
          <label className="text-[10px] uppercase font-black text-slate-500 mr-2 tracking-widest">مفتاح الأمان الثاني (Security Key)</label>
          <div className="relative">
            <input
              type="password"
              className="w-full pl-12 pr-5 py-4 rounded-2xl bg-slate-800 border border-slate-700 text-red-400 focus:outline-none focus:ring-2 focus:ring-red-500 text-lg font-black tracking-widest"
              value={securityKey}
              onChange={(e) => setSecurityKey(e.target.value)}
              placeholder="••••••••"
            />
            <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" size={20} />
          </div>
        </div>
        
        {error && (
          <div className="bg-red-950/50 text-red-400 p-4 rounded-xl text-xs text-center font-bold border border-red-900/50">
            {error}
          </div>
        )}
        
        <button
          type="submit"
          className="w-full py-5 bg-red-600 text-white rounded-2xl font-black text-xl shadow-2xl shadow-red-900/20 hover:bg-red-700 transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <Lock size={20} />
          تجاوز الحماية والدخول
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="w-full py-4 text-slate-500 font-bold hover:text-white transition-colors flex items-center justify-center gap-2"
        >
          <ChevronRight size={18} />
          إغلاق المحطة
        </button>
      </form>
      
      <div className="mt-12 text-slate-700 text-[8px] font-black uppercase tracking-widest">
         Secure Session Control v4.0
      </div>
    </div>
  );
};

export default AdminLogin;
