
import React, { useState } from 'react';
import { View, Product, Transaction, User } from '../types';
import { 
  Users, 
  Search, 
  Edit3, 
  LogOut, 
  ShieldCheck, 
  Clock, 
  Eye,
  Megaphone,
  X,
  ShieldAlert,
  RefreshCw,
  Wallet,
  ArrowUpDown,
  Database,
  Lock,
  Wifi,
  WifiOff,
  Key,
  Save,
  CheckCircle2,
  UploadCloud,
  AlertTriangle,
  Info,
  Server,
  FileSpreadsheet
} from 'lucide-react';

interface AdminDashboardProps {
  dbStatus: 'connected' | 'offline' | 'error';
  setView: (view: View) => void;
  products: Product[];
  setProducts: (products: Product[]) => void;
  transactions: Transaction[];
  allUsers: User[];
  onUpdateUser: (updatedUser: User) => void;
  onAction: (txId: string, action: 'approve' | 'reject') => void;
  onSyncAll?: () => Promise<void>;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  dbStatus, setView, transactions, allUsers, onUpdateUser, onAction, onSyncAll 
}) => {
  const [activeTab, setActiveTab] = useState<'users' | 'requests' | 'database' | 'marketing'>('requests');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingUser, setEditingUser] = useState<any | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);

  const handleManualSync = async () => {
    if (!onSyncAll) return;
    setIsSyncing(true);
    try {
      await onSyncAll();
      alert('✅ تمت العملية بنجاح!\n- تم رفع جميع الأعضاء.\n- تم رفع جميع سجلات الإيداع والسحب.\nالسحابة الآن محدثة بالكامل.');
      window.location.reload();
    } catch (e) {
      alert('❌ فشلت المزامنة. يرجى التأكد من استقرار الإنترنت والمحاولة مرة أخرى.');
    } finally {
      setIsSyncing(false);
    }
  };

  const filteredUsers = allUsers.filter(u => 
    u.phoneNumber.includes(searchQuery) || 
    (u.referralCode && u.referralCode.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const pendingRequests = transactions.filter(t => t.status === 'pending');
  const totalBalance = allUsers.reduce((acc, u) => acc + (Number(u.balance) || 0), 0);

  return (
    <div className="flex flex-col bg-slate-50 min-h-screen text-gray-900 font-['Cairo'] pb-20">
      <div className="bg-slate-900 px-6 py-6 border-b border-slate-800 flex items-center justify-between sticky top-0 z-40 text-white shadow-xl">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-lg">
            <ShieldCheck className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-lg font-black italic tracking-tighter uppercase leading-none">Admin <span className="text-red-600">Secure</span></h1>
            <div className="flex items-center gap-1 mt-1">
               {dbStatus === 'connected' ? <Wifi size={10} className="text-emerald-500" /> : <WifiOff size={10} className="text-amber-500" />}
               <p className={`text-[8px] font-bold uppercase tracking-widest ${dbStatus === 'connected' ? 'text-emerald-500' : 'text-amber-500'}`}>
                 {dbStatus === 'connected' ? 'Cloud Synced' : 'Local Mode'}
               </p>
            </div>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => { setIsRefreshing(true); window.location.reload(); }} className={`p-3 bg-slate-800 text-emerald-400 rounded-xl transition-all ${isRefreshing ? 'animate-spin' : ''}`}><RefreshCw size={20} /></button>
          <button onClick={() => setView(View.LOGIN)} className="p-3 bg-slate-800 text-slate-400 rounded-xl hover:bg-red-600 hover:text-white transition-all"><LogOut size={20} /></button>
        </div>
      </div>

      <div className="px-6 py-6 grid grid-cols-2 gap-4">
        <div className="bg-white p-5 rounded-[30px] border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2 text-slate-400"><Users size={14} /><span className="text-[10px] font-black uppercase">إجمالي الأعضاء</span></div>
          <p className="text-3xl font-black text-slate-900">{allUsers.length}</p>
        </div>
        <div className="bg-white p-5 rounded-[30px] border border-slate-200 shadow-sm">
          <div className="flex items-center gap-2 mb-2 text-slate-400"><Wallet size={14} /><span className="text-[10px] font-black uppercase">إجمالي الأرصدة</span></div>
          <p className="text-3xl font-black text-emerald-600">{totalBalance.toLocaleString()} <small className="text-[10px]">EGP</small></p>
        </div>
      </div>

      <div className="px-6 flex gap-2 overflow-x-auto py-2 bg-transparent no-scrollbar">
        {[
          { id: 'requests', label: `الطلبات (${pendingRequests.length})`, icon: ArrowUpDown },
          { id: 'users', label: `الأعضاء`, icon: Users },
          { id: 'database', label: `قاعدة البيانات`, icon: Database },
          { id: 'marketing', label: 'التسويق', icon: Megaphone },
        ].map((tab) => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)} 
            className={`shrink-0 px-5 py-4 rounded-2xl font-black text-xs flex items-center gap-2 transition-all border ${activeTab === tab.id ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white text-slate-400 border-slate-200'}`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="px-6 pt-6">
        {activeTab === 'database' && (
          <div className="space-y-6 animate-in zoom-in duration-500 pb-10">
             <div className="bg-white p-8 rounded-[40px] border border-slate-200 text-right space-y-6 shadow-sm">
                <div className="flex items-center gap-4 justify-end">
                  <div className="text-right">
                    <h3 className="text-xl font-black text-slate-900">إدارة السحابة الشاملة</h3>
                    <p className={`text-xs font-bold ${dbStatus === 'connected' ? 'text-emerald-500' : 'text-amber-500'}`}>
                      {dbStatus === 'connected' ? 'أنت متصل بـ Supabase الآن' : 'وضع العمل المنفرد'}
                    </p>
                  </div>
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${dbStatus === 'connected' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                    <Server size={24} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                   <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 flex flex-col items-center">
                      <Users size={18} className="text-indigo-600 mb-2" />
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">أعضاء محليين</span>
                      <span className="font-black text-indigo-700 text-xl">{allUsers.length}</span>
                   </div>
                   <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 flex flex-col items-center">
                      <FileSpreadsheet size={18} className="text-emerald-600 mb-2" />
                      <span className="text-[8px] font-black text-slate-400 uppercase tracking-tighter">سجلات عمليات</span>
                      <span className="font-black text-emerald-700 text-xl">{transactions.length}</span>
                   </div>
                </div>

                {dbStatus === 'connected' && (
                  <div className="space-y-4">
                    <div className="bg-indigo-50 p-6 rounded-3xl border border-indigo-100 flex gap-4 text-right">
                       <div className="flex-1">
                          <h4 className="font-black text-indigo-900 text-sm mb-1">تزامن البيانات الشامل</h4>
                          <p className="text-[10px] font-bold text-indigo-600/80 leading-relaxed">
                            هذا الزر سيقوم برفع (كل الأعضاء) + (كل صور الإيداع) + (كل سجلات السحب) من ذاكرة هذا الهاتف إلى السحابة. بعد هذه الخطوة، ستظهر هذه البيانات فوراً لأي شخص يفتح الموقع من أي مكان.
                          </p>
                       </div>
                       <Info size={24} className="text-indigo-400 shrink-0" />
                    </div>

                    <button 
                      onClick={handleManualSync}
                      disabled={isSyncing}
                      className="w-full py-6 bg-indigo-600 text-white rounded-[30px] font-black text-xl shadow-xl shadow-indigo-100 flex items-center justify-center gap-3 active:scale-95 transition-all disabled:opacity-50"
                    >
                      {isSyncing ? <RefreshCw className="animate-spin" size={24} /> : <UploadCloud size={24} />}
                      {isSyncing ? 'جاري رفع قاعدة البيانات...' : 'تحديث السحابة بكل البيانات'}
                    </button>
                    
                    <p className="text-center text-[9px] font-bold text-slate-400 animate-pulse">
                      * يرجى عدم إغلاق الصفحة أثناء عملية الرفع
                    </p>
                  </div>
                )}
             </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="animate-in fade-in duration-500 space-y-4 pb-10">
            <div className="relative mb-6">
              <input type="text" placeholder="بحث برقم الهاتف..." className="w-full bg-white border border-slate-200 rounded-2xl py-5 px-12 focus:outline-none focus:ring-2 focus:ring-red-600 font-black text-slate-900 shadow-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            </div>
            <div className="space-y-3">
              {filteredUsers.length === 0 ? (
                <div className="text-center py-10">
                   <Users className="mx-auto text-slate-200 mb-2" size={40} />
                   <p className="text-slate-400 font-bold">لم يتم العثور على أعضاء</p>
                </div>
              ) : (
                filteredUsers.map((u, i) => (
                  <div key={i} className={`bg-white p-5 rounded-[28px] border flex items-center justify-between shadow-sm ${u.isBanned ? 'border-red-100 bg-red-50/20' : 'border-slate-100'}`}>
                    <div className="flex items-center gap-4 text-right">
                      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-lg border ${u.isBanned ? 'bg-red-600 text-white' : 'bg-slate-50 text-slate-600 border-slate-100'}`}>{u.phoneNumber.substring(u.phoneNumber.length - 2)}</div>
                      <div>
                        <p className={`font-black text-lg ${u.isBanned ? 'text-red-700 line-through opacity-50' : 'text-slate-900'}`}>{u.phoneNumber}</p>
                        <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">{Number(u.balance).toFixed(2)} EGP</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setEditingUser(u)} className="p-3.5 bg-slate-100 text-slate-800 rounded-xl"><Edit3 size={18} /></button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="animate-in fade-in duration-500 space-y-4 pb-10">
            {pendingRequests.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-slate-200">
                <Clock size={48} className="mx-auto text-slate-200 mb-4" />
                <p className="text-slate-400 font-bold">لا توجد طلبات معلقة</p>
              </div>
            ) : (
              pendingRequests.map((req) => (
                <div key={req.id} className="bg-white p-6 rounded-[32px] border border-slate-100 space-y-4 shadow-sm relative overflow-hidden">
                  <div className={`absolute top-0 right-0 w-1.5 h-full ${req.type === 'deposit' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                  <div className="flex justify-between items-start">
                    <div>
                      <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest inline-block mb-3 ${req.type === 'deposit' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-red-50 text-red-600 border border-red-100'}`}>
                        {req.type === 'deposit' ? 'إيداع رصيد' : 'سحب أرباح'}
                      </div>
                      <h3 className="font-black text-lg text-slate-900">{req.userPhone}</h3>
                      <p className="text-2xl font-black text-slate-900">{req.amount} <small className="text-xs text-slate-400 font-bold">EGP</small></p>
                    </div>
                    {req.screenshot && (
                      <button onClick={() => window.open(req.screenshot, '_blank')} className="w-14 h-14 bg-slate-100 rounded-2xl flex items-center justify-center text-indigo-600 border border-slate-200">
                        <Eye size={24} />
                      </button>
                    )}
                  </div>
                  <div className="pt-4 grid grid-cols-2 gap-3 border-t border-slate-50">
                    <button onClick={() => onAction(req.id, 'approve')} className="py-4 bg-emerald-600 text-white rounded-2xl font-black text-sm">موافقة</button>
                    <button onClick={() => onAction(req.id, 'reject')} className="py-4 bg-white text-red-600 border border-red-100 rounded-2xl font-black text-sm">رفض</button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {editingUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/60 backdrop-blur-md">
          <div className="bg-white w-full max-w-md rounded-[50px] shadow-2xl p-10 text-right">
            <div className="flex justify-between items-center mb-8">
              <button onClick={() => setEditingUser(null)} className="text-slate-300"><X size={32} /></button>
              <h3 className="text-2xl font-black text-slate-900">تعديل الحساب</h3>
            </div>
            <div className="space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase mr-4">رصيد الحساب</label>
                <input type="number" className="w-full bg-slate-50 border-2 border-slate-100 rounded-[25px] p-6 font-black text-3xl text-emerald-600 text-center" value={editingUser.balance} onChange={(e) => setEditingUser({...editingUser, balance: Number(e.target.value) || 0})} />
              </div>
              <button onClick={() => { onUpdateUser(editingUser); setEditingUser(null); }} className="w-full py-6 bg-slate-900 text-white rounded-[30px] font-black text-xl shadow-xl">حفظ التغييرات</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
