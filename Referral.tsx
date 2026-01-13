
import React from 'react';
import { User, View } from '../types';
import { ChevronRight, Copy, Users2, User as UserIcon, ShieldCheck, Clock, Link as LinkIcon, TrendingUp, DollarSign } from 'lucide-react';

interface ReferralProps {
  user: User;
  allUsers: User[];
  setView: (view: View) => void;
}

const Referral: React.FC<ReferralProps> = ({ user, allUsers, setView }) => {
  const currentBaseUrl = window.location.origin + window.location.pathname;
  const referralLink = `${currentBaseUrl}?ref=${user.referralCode}`;
  
  // جلب الأعضاء الذين سجلوا بكود هذا المستخدم
  const teamMembers = allUsers.filter(u => u.invitedBy === user.referralCode);
  
  // حساب إجمالي أرباح الفريق (12% من إجمالي استثماراتهم - فرضاً أننا نحسبها من إجمالي رصيدهم أو قيمة الإيداع)
  // ملاحظة: في النسخة المتقدمة يتم حسابها من حركات الإيداع الفعلية، هنا سنعرضها كإحصائية تحفيزية
  const activeMembersCount = teamMembers.filter(m => m.hasMadeDeposit).length;
  const estimatedCommission = teamMembers.reduce((acc, m) => {
    // حساب تقريبي للعمولة بناءً على النشاط
    return acc + (m.hasMadeDeposit ? 54 : 0); // 54 ج.م هي عمولة 12% من أقل باقة 450
  }, 0);

  const copyToClipboard = (text: string, message: string) => {
    navigator.clipboard.writeText(text);
    alert(message);
  };

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen pb-24 font-['Cairo']">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-md px-6 py-6 sticky top-0 z-30 border-b border-gray-100 flex items-center justify-between">
        <button onClick={() => setView(View.DASHBOARD)} className="text-gray-400 bg-gray-50 p-2 rounded-xl border border-gray-100">
          <ChevronRight size={22} />
        </button>
        <h1 className="text-lg font-black text-gray-900 italic tracking-tighter uppercase">My <span className="text-violet-600">Network</span></h1>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-6">
        {/* Main Referral Card */}
        <div className="bg-gradient-to-br from-violet-600 via-indigo-600 to-purple-800 p-8 rounded-[45px] text-white shadow-2xl shadow-violet-100 relative overflow-hidden border border-white/20">
          <Users2 size={120} className="absolute -right-8 -top-8 opacity-10 rotate-12" />
          
          <div className="relative z-10 text-right space-y-6">
            <div>
              <h2 className="text-2xl font-black italic tracking-tighter mb-1">دعوة الأصدقاء</h2>
              <p className="text-violet-100 text-[10px] font-bold opacity-80 leading-relaxed">اربح عمولة 12% فورية عند إيداع أي عضو من فريقك</p>
            </div>
            
            <div className="space-y-3">
              <div className="bg-white/10 backdrop-blur-xl p-5 rounded-3xl border border-white/10 flex justify-between items-center">
                <button 
                  onClick={() => copyToClipboard(user.referralCode, 'تم نسخ كود الإحالة')} 
                  className="bg-white text-violet-600 p-3 rounded-xl shadow-lg active:scale-90 transition-all"
                >
                  <Copy size={18} />
                </button>
                <div className="text-right">
                  <p className="text-[8px] text-violet-200 uppercase font-black tracking-[0.2em] mb-1">كود الإحالة الخاص بك</p>
                  <p className="text-xl font-black italic tracking-widest">{user.referralCode}</p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur-xl p-5 rounded-3xl border border-white/10 flex justify-between items-center gap-4">
                <button 
                  onClick={() => copyToClipboard(referralLink, 'تم نسخ رابط الإحالة المباشر')} 
                  className="bg-emerald-500 text-white p-3 rounded-xl shadow-lg active:scale-90 transition-all shrink-0"
                >
                  <LinkIcon size={18} />
                </button>
                <div className="text-right overflow-hidden">
                  <p className="text-[8px] text-violet-200 uppercase font-black tracking-[0.2em] mb-1">رابط التسجيل السريع</p>
                  <p className="text-[10px] font-bold text-white/90 truncate dir-ltr">{referralLink}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
           <div className="bg-white p-6 rounded-[35px] border border-slate-100 shadow-sm text-right space-y-1">
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <Users2 size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">أعضاء الفريق</span>
              </div>
              <p className="text-3xl font-black text-slate-900 tracking-tighter">{teamMembers.length}</p>
              <p className="text-[9px] font-bold text-emerald-600">{activeMembersCount} مستثمر نشط</p>
           </div>
           <div className="bg-white p-6 rounded-[35px] border border-slate-100 shadow-sm text-right space-y-1">
              <div className="flex items-center gap-2 text-slate-400 mb-1">
                <TrendingUp size={14} />
                <span className="text-[10px] font-black uppercase tracking-widest">أرباح الفريق</span>
              </div>
              <p className="text-3xl font-black text-indigo-600 tracking-tighter">{estimatedCommission}</p>
              <p className="text-[9px] font-bold text-slate-400">جنيه مصري (مكافآت)</p>
           </div>
        </div>

        {/* Team Members List */}
        <div className="space-y-4">
          <div className="flex justify-between items-center px-2">
            <h3 className="font-black text-slate-800 text-sm tracking-tight uppercase">قائمة الفريق المباشر</h3>
            <span className="bg-slate-200 text-slate-600 text-[10px] font-black px-2 py-0.5 rounded-lg">{teamMembers.length}</span>
          </div>
          
          <div className="space-y-3">
            {teamMembers.length === 0 ? (
              <div className="bg-white py-16 rounded-[45px] text-center border border-slate-100 shadow-sm">
                 <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                   <UserIcon className="text-slate-200" size={32} />
                 </div>
                 <p className="text-slate-400 font-black text-xs">لا يوجد أعضاء مسجلين في فريقك حالياً</p>
                 <p className="text-slate-300 text-[10px] mt-1 font-bold">شارك رابطك وابدأ في بناء إمبراطوريتك</p>
              </div>
            ) : (
              teamMembers.map((member, i) => (
                <div key={i} className="bg-white p-5 rounded-[30px] border border-slate-100 flex items-center justify-between shadow-sm group hover:shadow-md transition-all">
                  <div className="text-left">
                    <div className={`px-3 py-1 rounded-full border flex items-center gap-1.5 ${
                      member.hasMadeDeposit 
                      ? 'bg-emerald-50 text-emerald-600 border-emerald-100' 
                      : 'bg-slate-50 text-slate-400 border-slate-100'
                    }`}>
                      {member.hasMadeDeposit ? <ShieldCheck size={12} /> : <Clock size={12} />}
                      <span className="text-[8px] font-black uppercase tracking-widest">
                        {member.hasMadeDeposit ? 'مستثمر نشط' : 'غير مفعل'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 text-right">
                    <div className="space-y-0.5">
                      <p className="font-black text-slate-900 text-lg tracking-tight">
                        {member.phoneNumber.substring(0, 5)}****{member.phoneNumber.substring(member.phoneNumber.length - 2)}
                      </p>
                      <div className="flex items-center justify-end gap-1.5">
                        <span className="text-[9px] font-black text-slate-400 uppercase tracking-tighter">الحالة: {member.activeProducts.length > 0 ? 'Tier ' + member.activeProducts.length : 'مجاني'}</span>
                        <div className="w-1 h-1 bg-slate-200 rounded-full"></div>
                        <span className="text-[9px] font-black text-indigo-500">مكافأة: {member.hasMadeDeposit ? '54.00' : '0.00'} EGP</span>
                      </div>
                    </div>
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-black text-sm border ${
                      member.hasMadeDeposit ? 'bg-indigo-50 text-indigo-600 border-indigo-100' : 'bg-slate-50 text-slate-400 border-slate-100'
                    }`}>
                      {member.phoneNumber.substring(member.phoneNumber.length - 2)}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Helper Info */}
        <div className="bg-indigo-50 p-6 rounded-[35px] border border-indigo-100 flex gap-4">
          <div className="bg-white p-3 rounded-2xl text-indigo-600 shadow-sm shrink-0">
            <DollarSign size={20} />
          </div>
          <div className="text-[10px] text-indigo-900 leading-relaxed font-black">
            <p className="uppercase tracking-widest mb-1">كيف تعمل العمولات؟</p>
            <p className="opacity-70 font-bold leading-normal">
              تحصل فوراً على 12% من قيمة أول إيداع يقوم به العضو الذي سجل من خلالك. يمكنك سحب هذه العمولات مباشرة دون قيود.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Referral;
