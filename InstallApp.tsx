
import React from 'react';
import { View } from '../types';
import { ChevronRight, Smartphone, Share, PlusSquare, DownloadCloud, CheckCircle2 } from 'lucide-react';
import Logo from '../components/Logo';

interface InstallAppProps {
  setView: (view: View) => void;
}

const InstallApp: React.FC<InstallAppProps> = ({ setView }) => {
  return (
    <div className="flex flex-col bg-gray-50 min-h-screen pb-10 view-transition">
      <div className="bg-white px-6 py-6 sticky top-0 z-10 border-b border-gray-100 flex items-center justify-between">
        <button onClick={() => setView(View.PROFILE)} className="text-gray-400">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">تثبيت التطبيق</h1>
        <div className="w-6"></div>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-indigo-600 rounded-[40px] p-8 text-white flex flex-col items-center text-center shadow-xl">
          <div className="bg-white p-3 rounded-2xl mb-6 shadow-2xl">
            <Logo size="medium" />
          </div>
          <h2 className="text-2xl font-black mb-2">تطبيق RCB الرسمي</h2>
          <p className="text-indigo-100 text-sm opacity-80 leading-relaxed font-bold">
            احصل على تجربة أسرع وأكثر أماناً من خلال تثبيت التطبيق على جوالك مباشرة.
          </p>
        </div>

        {/* Android Guide */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-green-50 text-green-600 rounded-xl flex items-center justify-center">
              <Smartphone size={24} />
            </div>
            <h3 className="text-lg font-black text-gray-800">للأندرويد (Android)</h3>
          </div>
          <ol className="space-y-4 text-sm text-gray-600">
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center shrink-0 font-bold">1</span>
              <span>اضغط على الثلاث نقاط <span className="font-black">⋮</span> في زاوية المتصفح (Chrome).</span>
            </li>
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center shrink-0 font-bold">2</span>
              <span>اختر <span className="font-black text-indigo-600">"تثبيت التطبيق"</span> أو <span className="font-black text-indigo-600">"Add to Home Screen"</span>.</span>
            </li>
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center shrink-0 font-bold">3</span>
              <span>سيظهر الشعار على شاشتك الرئيسية فوراً.</span>
            </li>
          </ol>
        </div>

        {/* iOS Guide */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Smartphone size={24} />
            </div>
            <h3 className="text-lg font-black text-gray-800">للأيفون (iOS)</h3>
          </div>
          <ol className="space-y-4 text-sm text-gray-600">
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center shrink-0 font-bold">1</span>
              <span className="flex items-center gap-1">اضغط على زر المشاركة <Share size={16} className="text-blue-500" /> في متصفح Safari.</span>
            </li>
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center shrink-0 font-bold">2</span>
              <span className="flex items-center gap-1">مرر للأسفل واختر <span className="font-black text-indigo-600">"إضافة إلى الشاشة الرئيسية"</span> <PlusSquare size={16} className="text-indigo-600" />.</span>
            </li>
            <li className="flex gap-4">
              <span className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center shrink-0 font-bold">3</span>
              <span>اضغط على <span className="font-black">"إضافة"</span> في الزاوية العلوية.</span>
            </li>
          </ol>
        </div>

        <div className="bg-amber-50 p-6 rounded-3xl border border-amber-100 space-y-3">
          <div className="flex items-center gap-2 text-amber-700">
            <CheckCircle2 size={20} />
            <span className="font-black">مميزات التطبيق:</span>
          </div>
          <ul className="text-xs text-amber-800 space-y-2 font-bold opacity-80">
            <li>• سرعة فائقة في فتح المنصة وإدارة العمليات.</li>
            <li>• تنبيهات فورية عند وصول الأرباح (قريباً).</li>
            <li>• حماية إضافية للبيانات وواجهة كاملة بدون شريط المتصفح.</li>
          </ul>
        </div>

        <button 
          onClick={() => window.location.reload()}
          className="w-full py-5 bg-indigo-600 text-white rounded-[25px] font-black text-lg shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 active:scale-95 transition-all"
        >
          <DownloadCloud size={24} />
          تحديث التطبيق الآن
        </button>
      </div>
    </div>
  );
};

export default InstallApp;
