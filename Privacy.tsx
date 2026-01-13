
import React from 'react';
import { View } from '../types';
import { ChevronRight } from 'lucide-react';

interface PrivacyProps {
  setView: (view: View) => void;
}

const Privacy: React.FC<PrivacyProps> = ({ setView }) => {
  return (
    <div className="flex flex-col bg-white min-h-screen">
      <div className="px-6 py-6 border-b border-gray-100 flex items-center gap-4">
        <button onClick={() => setView(View.PROFILE)} className="text-gray-400">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">سياسة الخصوصية</h1>
      </div>
      <div className="p-6 text-gray-600 space-y-4 text-sm leading-relaxed overflow-y-auto">
        <h2 className="font-bold text-indigo-600 text-lg">مرحباً بك في RCB</h2>
        <p>نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. توضح هذه السياسة كيفية تعاملنا مع معلوماتك.</p>
        
        <h3 className="font-bold text-gray-800">1. حماية البيانات</h3>
        <p>يتم تخزين جميع البيانات بشكل مشفر ولا يتم مشاركتها مع أي أطراف خارجية تحت أي ظرف.</p>
        
        <h3 className="font-bold text-gray-800">2. استخدام البيانات</h3>
        <ul className="list-disc pr-4 space-y-2">
          <li>إنشاء وإدارة حسابك الشخصي.</li>
          <li>تنفيذ عمليات الإيداع والسحب.</li>
          <li>حساب الأرباح اليومية وعمولات الإحالة.</li>
          <li>التواصل معك من قبل الدعم الفني.</li>
        </ul>
        
        <h3 className="font-bold text-gray-800">3. مسؤولية المستخدم</h3>
        <p>المستخدم مسؤول مسؤولية كاملة عن الحفاظ على سرية كلمة المرور الخاصة به. المنصة غير مسؤولة عن أي اختراق ينتج عن مشاركة بيانات الدخول.</p>
        
        <p className="pt-4 text-[10px] text-gray-400 italic">تحديث: يناير 2024</p>
      </div>
    </div>
  );
};

export default Privacy;
