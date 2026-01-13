
import React, { useState, useRef } from 'react';
import { ShieldCheck, Lock, ChevronRight, CheckCircle, Wallet, Copy, Upload, AlertCircle } from 'lucide-react';

interface PaymentGatewayProps {
  amount: number;
  method: string;
  onSubmit: (senderPhone: string, screenshot: string) => void;
  onCancel: () => void;
}

const PaymentGateway: React.FC<PaymentGatewayProps> = ({ amount, method, onSubmit, onCancel }) => {
  const [screenshot, setScreenshot] = useState<string | null>(null);
  const [senderPhone, setSenderPhone] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const depositNumber = "01153658872";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(depositNumber);
    alert('تم نسخ الرقم بنجاح: ' + depositNumber);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setScreenshot(event.target?.result as string);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleConfirm = () => {
    if (!senderPhone || senderPhone.length < 11) {
      alert('يرجى إدخال رقم المحفظة الذي قمت بالتحويل منه بشكل صحيح.');
      return;
    }
    if (!screenshot) {
      alert('يرجى إرفاق لقطة شاشة لعملية التحويل للتأكيد.');
      return;
    }
    onSubmit(senderPhone, screenshot);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 view-transition">
      <div className="bg-white px-6 py-6 border-b border-gray-200 flex items-center justify-between sticky top-0 z-30">
        <button onClick={onCancel} className="text-gray-400"><ChevronRight size={24} /></button>
        <div className="flex items-center gap-2">
          <Lock size={16} className="text-green-500" />
          <span className="text-sm font-bold text-gray-800 tracking-tight">بوابة تأكيد التحويل</span>
        </div>
        <div className="w-6"></div>
      </div>

      <div className="p-6 space-y-6">
        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 space-y-4">
          <div className="flex justify-between items-center pb-4 border-b border-gray-50">
            <span className="text-gray-400 text-xs font-bold uppercase">المبلغ المطلوب</span>
            <span className="text-2xl font-black text-indigo-600">{amount} EGP</span>
          </div>

          <div className="space-y-3">
            <p className="text-[10px] font-black text-gray-500 uppercase tracking-widest">حول المبلغ للرقم التالي:</p>
            <div className="bg-indigo-50 p-5 rounded-2xl flex items-center justify-between border border-indigo-100">
              <span className="text-2xl font-black text-indigo-700 tracking-widest font-mono">{depositNumber}</span>
              <button onClick={copyToClipboard} className="bg-white p-3 rounded-xl text-indigo-600 shadow-md active:scale-90 transition-all border border-indigo-100">
                <Copy size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-[32px] shadow-sm border border-gray-100 space-y-6">
          <div className="space-y-2">
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">رقم محفظتك (المُرسِل)</label>
            <div className="relative">
               <input 
                type="tel" 
                placeholder="01xxxxxxxxx" 
                className="w-full p-5 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-600 font-mono text-lg font-bold"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
               />
               <Wallet className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" size={20} />
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mr-2">إثبات التحويل (سكرين شوت)</label>
            <input type="file" accept="image/*" className="hidden" ref={fileInputRef} onChange={handleFileChange} />
            <button 
              onClick={() => fileInputRef.current?.click()}
              className={`w-full border-2 border-dashed rounded-3xl p-10 flex flex-col items-center gap-3 transition-all ${
                screenshot ? 'border-emerald-500 bg-emerald-50' : 'border-gray-200 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {screenshot ? (
                <>
                  <img src={screenshot} alt="Preview" className="w-20 h-20 object-cover rounded-xl shadow-lg border-2 border-white" />
                  <span className="text-xs font-black text-emerald-700">تم تحميل الإثبات بنجاح ✓</span>
                </>
              ) : (
                <>
                  <Upload className="text-indigo-400" size={40} />
                  <div className="text-center">
                    <span className="text-sm font-black text-gray-600 block">اضغط لرفع الصورة</span>
                    <span className="text-[10px] text-gray-400 mt-1 font-bold">يجب أن تكون الصورة واضحة تماماً</span>
                  </div>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="bg-amber-50 p-5 rounded-[25px] border border-amber-100 flex gap-4">
          <AlertCircle className="text-amber-600 shrink-0" size={24} />
          <p className="text-[10px] text-amber-800 leading-relaxed font-bold">
            ملاحظة: محاولة التلاعب بالبيانات أو رفع صور مزيفة ستعرض حسابك للحظر النهائي فوراً. جميع العمليات تُراجع بدقة.
          </p>
        </div>

        <button
          onClick={handleConfirm}
          className="w-full py-5 bg-indigo-600 text-white rounded-[25px] font-black text-xl shadow-2xl shadow-indigo-100 active:scale-95 transition-all flex items-center justify-center gap-3 mb-10"
        >
          <ShieldCheck size={24} />
          إرسال للتأكيد اليدوي
        </button>
      </div>
    </div>
  );
};

export default PaymentGateway;
