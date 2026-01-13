import React, { useState, useEffect } from 'react';
import { User, View } from '../types';
import { TASKS_DATA, CARTOON_TASKS } from '../constants';
import { ChevronRight, Play, CheckCircle, Clock, Sparkles, Award, Film, Star, TrendingUp, Lock, CheckCircle2, AlertTriangle, PlayCircle } from 'lucide-react';

interface TasksProps {
  user: User;
  setUser: (user: User) => void;
  setView: (view: View) => void;
}

const Tasks: React.FC<TasksProps> = ({ user, setUser, setView }) => {
  const [watching, setWatching] = useState(false);
  const [timer, setTimer] = useState(0);
  const [currentVideo, setCurrentVideo] = useState<any>(null);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const completedCount = user.lastTaskDate === today ? (user.tasksCompletedToday || 0) : 0;
  const levelIndex = user.activeProducts.length;
  const currentLevel = TASKS_DATA[Math.min(levelIndex, TASKS_DATA.length - 1)];
  const isAllDone = completedCount >= currentLevel.videos;

  const startTask = (video: any, index: number) => {
    // التحقق من صلاحية المهمة بناءً على المستوى
    if (index >= currentLevel.videos) {
      setShowUpgradeModal(true);
      return;
    }

    if (isAllDone) {
      alert("ممتاز! لقد أنجزت جميع مهامك لهذا اليوم بنجاح.");
      return;
    }

    setCurrentVideo(video);
    setWatching(true);
    setTimer(15); 
  };

  useEffect(() => {
    let interval: any;
    if (watching && timer > 0) {
      interval = setInterval(() => setTimer(prev => prev - 1), 1000);
    } else if (watching && timer === 0) {
      finishTask();
    }
    return () => clearInterval(interval);
  }, [watching, timer]);

  const finishTask = () => {
    if (!watching) return;
    setWatching(false);
    const reward = currentLevel.rewardPerVideo;
    const newCompletedCount = completedCount + 1;

    const updatedUser = {
      ...user,
      balance: user.balance + reward,
      totalEarnings: user.totalEarnings + reward,
      withdrawableBalance: user.withdrawableBalance + reward,
      lastTaskDate: today,
      tasksCompletedToday: newCompletedCount
    };

    setUser(updatedUser);
    setCurrentVideo(null);
  };

  return (
    <div className="flex flex-col bg-[#FDFDFD] min-h-screen pb-24 font-['Cairo']">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-xl px-6 py-6 border-b border-gray-50 flex items-center justify-between sticky top-0 z-40">
        <button onClick={() => setView(View.DASHBOARD)} className="text-gray-400 bg-gray-50 p-2.5 rounded-2xl border border-gray-100 shadow-sm active:scale-90 transition-all">
          <ChevronRight size={22} />
        </button>
        <div className="flex flex-col items-center">
          <h1 className="text-sm font-black text-gray-900 tracking-tighter uppercase">Daily <span className="text-indigo-600">Earnings</span></h1>
          <div className="h-1 w-8 bg-indigo-600 rounded-full mt-0.5"></div>
        </div>
        <div className="w-10"></div>
      </div>

      <div className="p-6 space-y-8">
        {/* Progress Card */}
        <div className="bg-gradient-to-br from-indigo-600 via-blue-600 to-indigo-900 p-10 rounded-[50px] text-white shadow-2xl shadow-indigo-100 flex flex-col items-center text-center relative overflow-hidden border border-white/20">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -mr-10 -mt-10 blur-3xl"></div>
          <Sparkles size={100} className="absolute -left-10 -bottom-10 opacity-10 rotate-12" />
          
          <div className="bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-[10px] font-black tracking-widest uppercase mb-4">
            {currentLevel.level} Status
          </div>
          
          <h2 className="text-4xl font-black italic tracking-tighter drop-shadow-lg uppercase leading-none mb-6">قوة المهام</h2>
          
          <div className="w-full bg-black/20 backdrop-blur-lg h-4 rounded-full overflow-hidden border border-white/10 p-0.5">
            <div className="h-full bg-gradient-to-r from-emerald-400 to-cyan-300 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(52,211,153,0.5)]" style={{ width: `${(completedCount / currentLevel.videos) * 100}%` }}></div>
          </div>
          <p className="text-[10px] font-black mt-4 uppercase tracking-[0.2em] text-indigo-100">الإنجاز: {completedCount} من {currentLevel.videos} فيديوهات</p>
        </div>

        {isAllDone && !watching ? (
          <div className="bg-white p-10 rounded-[50px] border border-emerald-50 shadow-xl shadow-emerald-50/50 flex flex-col items-center text-center space-y-4 animate-in zoom-in duration-500">
            <div className="w-24 h-24 bg-emerald-500 text-white rounded-[35px] flex items-center justify-center shadow-lg shadow-emerald-200 transform rotate-3">
              <CheckCircle2 size={56} />
            </div>
            <h3 className="text-2xl font-black text-gray-900 tracking-tighter italic">أحسنت يا بطل! ⚡</h3>
            <p className="text-sm font-bold text-gray-400 leading-relaxed px-4">لقد استلمت كافة أرباح اليوم. البنك الآن في وضع الراحة، عد غداً لزيادة رصيدك.</p>
            <button onClick={() => setView(View.DASHBOARD)} className="px-10 py-4 bg-gray-900 text-white rounded-[25px] font-black text-sm shadow-xl active:scale-95 transition-all">العودة للمحفظة</button>
          </div>
        ) : watching ? (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-black aspect-video rounded-[45px] overflow-hidden shadow-2xl relative border-4 border-indigo-500/20 ring-[12px] ring-gray-50">
              <iframe width="100%" height="100%" src={currentVideo.url} className="pointer-events-none scale-105" allow="autoplay"></iframe>
              <div className="absolute top-6 left-6 bg-gray-900/80 backdrop-blur-xl px-5 py-3 rounded-2xl text-white font-black text-sm shadow-xl flex items-center gap-3 border border-white/10">
                <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                0:{timer < 10 ? `0${timer}` : timer}
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="font-black text-gray-900 text-xl tracking-tight">{currentVideo.title}</h3>
              <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-1.5 rounded-full border border-emerald-100">
                 <TrendingUp size={14} />
                 <span className="text-xs font-black uppercase tracking-widest">جاري إضافة {currentLevel.rewardPerVideo} ج.م</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-10">
            <div className="flex justify-between items-center px-4">
              <div className="flex items-center gap-2">
                 <PlayCircle size={18} className="text-indigo-600" />
                 <h3 className="font-black text-gray-900 text-sm tracking-tight uppercase">مكتبة المهام</h3>
              </div>
              <div className="flex items-center gap-1.5 bg-indigo-50 px-4 py-1.5 rounded-2xl border border-indigo-100">
                <Star size={14} className="text-indigo-500 fill-indigo-500" />
                <span className="text-[10px] font-black text-indigo-700 uppercase tracking-widest">مكافأة مميزة</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5">
              {CARTOON_TASKS.map((task, idx) => {
                const isLocked = idx >= currentLevel.videos;
                const isCompleted = idx < completedCount;
                return (
                  <div key={task.id} className="relative group">
                    <button 
                      onClick={() => !isCompleted && startTask(task, idx)}
                      disabled={isCompleted}
                      className={`w-full bg-white p-6 rounded-[40px] border flex items-center gap-5 transition-all text-right active:scale-95 ${
                        isLocked ? 'opacity-40 grayscale border-gray-100' : 
                        isCompleted ? 'opacity-80 border-emerald-100 bg-emerald-50/10' : 
                        'shadow-sm hover:shadow-2xl hover:border-indigo-100 border-gray-50'
                      }`}
                    >
                      <div className="relative w-28 h-28 rounded-[35px] overflow-hidden shrink-0 border border-gray-100 shadow-inner">
                        <img src={task.thumbnail} className="w-full h-full object-cover" alt="" />
                        <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px] flex items-center justify-center">
                            {isCompleted ? <CheckCircle size={32} className="text-emerald-400" /> : isLocked ? <Lock size={24} className="text-white opacity-60" /> : <Play size={28} className="text-white fill-white translate-x-0.5" />}
                        </div>
                      </div>
                      <div className="flex-1 space-y-1">
                        <div className="flex items-center gap-2">
                          <Film size={12} className={isCompleted ? 'text-emerald-500' : 'text-indigo-500'} />
                          <span className="text-[9px] font-black text-gray-400 uppercase tracking-[0.2em]">
                            {isCompleted ? 'تم الاستلام ✅' : isLocked ? 'باقة أعلى مطلوبة' : 'بث مباشر نشط'}
                          </span>
                        </div>
                        <h4 className="font-black text-gray-900 text-lg leading-tight">{task.title}</h4>
                        <div className={`flex items-center gap-1.5 font-black text-sm ${isCompleted ? 'text-emerald-500' : isLocked ? 'text-gray-300' : 'text-emerald-600'}`}>
                          <Award size={14} />
                          <span>{isCompleted ? 'أرباح مكتسبة' : `أربح ${isLocked ? '???' : currentLevel.rewardPerVideo} ج.م`}</span>
                        </div>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Upgrade Logic Modal (App Mechanic) */}
      {showUpgradeModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-8 bg-black/60 backdrop-blur-md animate-in fade-in duration-300">
          <div className="bg-white rounded-[50px] w-full max-w-sm overflow-hidden shadow-2xl animate-in zoom-in duration-300 border border-gray-100 p-10 text-center">
            <div className="bg-amber-100 w-24 h-24 rounded-[35px] flex items-center justify-center mx-auto mb-8 transform rotate-6 shadow-inner">
              <AlertTriangle size={48} className="text-amber-600" />
            </div>
            <h3 className="text-2xl font-black text-gray-900 mb-3 tracking-tighter italic">باقة استثمارية محدودة</h3>
            <p className="text-gray-400 text-xs font-bold leading-relaxed mb-10 px-4">
              هذه المهمة متاحة فقط للمستثمرين في الباقات الأعلى. قم بترقية باقتك الحالية لزيادة عدد مهامك اليومية ومضاعفة أرباحك فوراً.
            </p>
            <div className="space-y-4">
              <button 
                onClick={() => setView(View.PRODUCTS)}
                className="w-full py-5 bg-indigo-600 text-white rounded-[25px] font-black text-lg shadow-xl shadow-indigo-100 active:scale-95 transition-all"
              >
                تطوير الباقة الآن
              </button>
              <button 
                onClick={() => setShowUpgradeModal(false)}
                className="w-full py-5 bg-gray-50 text-gray-400 rounded-[25px] font-black text-sm active:scale-95 transition-all"
              >
                ربما لاحقاً
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Tasks;