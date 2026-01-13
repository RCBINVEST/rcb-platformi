
import React from 'react';
import { View } from '../types';
import { ChevronRight, MessageCircle, Send, Users, ShieldCheck } from 'lucide-react';
import Logo from '../components/Logo';

interface CustomerServiceProps {
  setView: (view: View) => void;
}

const CustomerService: React.FC<CustomerServiceProps> = ({ setView }) => {
  const contacts = [
    { label: 'محادثة الدعم المباشر', icon: MessageCircle, color: 'bg-indigo-600', link: 'https://t.me/RCB_Official1' },
    { label: 'القناة الرسمية', icon: Send, color: 'bg-blue-500', link: 'https://t.me/RCB_INVEST' },
    { label: 'المجموعة الرسمية', icon: Users, color: 'bg-emerald-500', link: 'https://t.me/+4viXwYxnbyplOTc0' },
  ];

  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      <div className="bg-indigo-600 p-10 rounded-b-[60px] text-white flex flex-col items-center text-center shadow-xl relative overflow-hidden">
        <div className="absolute top-[-20px] left-[-20px] w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
        <div className="mb-6 bg-white/10 p-4 rounded-3xl backdrop-blur-md shadow-inner border border-white/20">
          <Logo size="medium" light />
        </div>
        <h1 className="text-3xl font-black mb-2 tracking-tight">مركز المساعدة</h1>
        <p className="text-indigo-100 text-sm max-w-[280px] font-bold opacity-80 leading-relaxed">نحن هنا لخدمتكم وتأمين استثماراتكم على مدار الساعة.</p>
      </div>

      <div className="p-6 -mt-10 space-y-4">
        {contacts.map((contact, i) => {
          const Icon = contact.icon;
          return (
            <a
              key={i}
              href={contact.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-5 rounded-[32px] border border-gray-100 shadow-sm flex items-center justify-between active:scale-[0.98] transition-all hover:border-indigo-200"
            >
              <div className="flex items-center gap-5">
                <div className={`${contact.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                  <Icon size={28} />
                </div>
                <span className="font-black text-gray-700 text-lg">{contact.label}</span>
              </div>
              <ChevronRight size={20} className="text-gray-300" />
            </a>
          );
        })}

        <div className="bg-white p-8 rounded-[40px] border border-gray-100 shadow-sm mt-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            <ShieldCheck className="text-indigo-600" size={24} />
            <h3 className="font-black text-gray-800 text-xl tracking-tight">توجيهات أمنية</h3>
          </div>
          <ul className="space-y-5 text-sm text-gray-500 leading-relaxed font-bold">
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-red-50 text-red-500 rounded-full flex items-center justify-center shrink-0 text-xs">!</span>
              <span>فريق الدعم لن يطلب منك كلمة المرور الخاصة بك أو كود التحقق أبداً.</span>
            </li>
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-indigo-50 text-indigo-500 rounded-full flex items-center justify-center shrink-0 text-xs">✓</span>
              <span>تأكد من استخدام الروابط الرسمية الموجودة في هذه الصفحة فقط.</span>
            </li>
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center shrink-0 text-xs">⚠️</span>
              <span>احذر من الحسابات المزيفة التي تطلب تحويل مبالغ خارج نظام المنصة.</span>
            </li>
          </ul>
        </div>

        <button
          onClick={() => setView(View.DASHBOARD)}
          className="w-full py-5 bg-gray-100 text-gray-600 rounded-[25px] font-black text-lg transition-all active:scale-95"
        >
          العودة للرئيسية
        </button>
      </div>
    </div>
  );
};

export default CustomerService;
