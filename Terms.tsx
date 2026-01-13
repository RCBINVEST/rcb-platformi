
import React from 'react';
import { View } from '../types';
import { ChevronRight } from 'lucide-react';

interface TermsProps {
  setView: (view: View) => void;
}

const Terms: React.FC<TermsProps> = ({ setView }) => {
  return (
    <div className="flex flex-col bg-white min-h-screen">
      <div className="px-6 py-6 border-b border-gray-100 flex items-center gap-4">
        <button onClick={() => setView(View.PROFILE)} className="text-gray-400">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">شروط الاستخدام</h1>
      </div>
      <div className="p-6 text-gray-600 space-y-4 text-sm leading-relaxed overflow-y-auto">
        <h2 className="font-bold text-indigo-600 text-lg">شروط وأحكام المنصة</h2>
        <p>باستخدامك لمنصة RCB، أنت تقر بموافقتك على الشروط التالية:</p>
        
        <h3 className="font-bold text-gray-800">1. طبيعة المنصة</h3>
        <p>RCB هي منصة رقمية للاشتراكات والاستثمار. الأرباح تعتمد على نوع الباقة المختارة وإتمام المهام اليومية.</p>
        
        <h3 className="font-bold text-gray-800">2. الإيداع والسحب</h3>
        <ul className="list-disc pr-4 space-y-2">
          <li>الحد الأدنى للإيداع هو 450 جنيه مصري.</li>
          <li>الحد الأدنى للسحب هو 25 جنيه مصري.</li>
          <li>يتم خصم رسوم إدارية قدرها 10% عند كل عملية سحب.</li>
          <li>يجب امتلاك منتج واحد نشط على الأقل لفتح ميزة السحب.</li>
        </ul>
        
        <h3 className="font-bold text-gray-800">3. نظام الإحالة</h3>
        <p>يمنع منعاً باتاً إنشاء حسابات وهمية للحصول على عمولات الإحالة. في حال اكتشاف ذلك، سيتم تجميد الحساب فوراً.</p>
        
        <p className="pt-4 text-xs text-amber-600 font-bold">تنبيه: الاستثمار الرقمي يحمل مخاطر، والمنصة تخلي مسؤوليتها عن أي قرارات مالية يتخذها المستخدم.</p>
      </div>
    </div>
  );
};

export default Terms;
