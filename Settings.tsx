
import React, { useState } from 'react';
import { View } from '../types';
import { ChevronRight, Globe, Bell, Lock, Info, ShieldCheck, ChevronLeft } from 'lucide-react';

interface SettingsProps {
  setView: (view: View) => void;
}

const Settings: React.FC<SettingsProps> = ({ setView }) => {
  const [notifications, setNotifications] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);

  const handlePasswordChange = () => {
    alert('سيتم إرسال كود التحقق لرقم هاتفك لتغيير كلمة المرور.');
  };

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      <div className="bg-white px-6 py-6 sticky top-0 z-10 border-b border-gray-100 flex items-center justify-between">
        <button onClick={() => setView(View.PROFILE)} className="text-gray-400">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">إعدادات الحساب</h1>
        <div className="w-6"></div>
      </div>

      <div className="p-6 space-y-6">
        {/* Section: App Preferences */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">تفضيلات التطبيق</h3>
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            <div className="p-5 flex items-center justify-between border-b border-gray-50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <Globe size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-700">لغة التطبيق</p>
                  <p className="text-[10px] text-gray-400">العربية (الافتراضية)</p>
                </div>
              </div>
              <ChevronLeft size={18} className="text-gray-300" />
            </div>

            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600">
                  <Bell size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-700">تنبيهات الأرباح</p>
                  <p className="text-[10px] text-gray-400">إشعار عند إضافة أرباح الباقة</p>
                </div>
              </div>
              <button 
                onClick={() => setNotifications(!notifications)}
                className={`w-12 h-6 rounded-full transition-colors relative ${notifications ? 'bg-indigo-600' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${notifications ? 'right-7' : 'right-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Section: Security */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">الأمان والحماية</h3>
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
            <button 
              onClick={handlePasswordChange}
              className="w-full p-5 flex items-center justify-between border-b border-gray-50 active:bg-indigo-50 transition-colors text-right"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center text-rose-500">
                  <Lock size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-700">تغيير كلمة المرور</p>
                  <p className="text-[10px] text-gray-400">آخر تغيير منذ 3 أشهر</p>
                </div>
              </div>
              <ChevronLeft size={18} className="text-gray-300" />
            </button>

            <div className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <p className="font-bold text-gray-700">التحقق بخطوتين</p>
                  <p className="text-[10px] text-gray-400">حماية إضافية لحسابك</p>
                </div>
              </div>
              <button 
                onClick={() => setMarketingEmails(!marketingEmails)}
                className={`w-12 h-6 rounded-full transition-colors relative ${marketingEmails ? 'bg-indigo-600' : 'bg-gray-200'}`}
              >
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${marketingEmails ? 'right-7' : 'right-1'}`}></div>
              </button>
            </div>
          </div>
        </div>

        {/* Section: About */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mr-2">عن المنصة</h3>
          <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 p-5 space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-amber-50 rounded-xl flex items-center justify-center text-amber-500">
                <Info size={20} />
              </div>
              <div>
                <p className="font-bold text-gray-700">إصدار التطبيق</p>
                <p className="text-[10px] text-gray-400">Version 1.2.0 (Stable)</p>
              </div>
            </div>
            <p className="text-[10px] text-gray-400 leading-relaxed text-center px-4 pt-4 border-t border-gray-50">
              منصة RCB مرخصة وتعمل بنظام التشفير المتطور لحماية أصول المستخدمين الرقمية. جميع الحقوق محفوظة لشركة RCB للاستثمار © 2024.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
