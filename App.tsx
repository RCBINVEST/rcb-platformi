
import React, { useState, useEffect, useCallback } from 'react';
import { createClient } from '@supabase/supabase-js';
import { View, User, Transaction, Product } from './types';
import { PRODUCTS as DEFAULT_PRODUCTS } from './constants';

// --- 🛑 إعدادات الربط الهامة (تم تحديث المفتاح بناءً على طلبك) 🛑 ---
const SUPABASE_URL = 'https://odsndrdmgtcohrxxpdov.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_aSaflBGd9eYOkmKwXactQg_txtFdLBh'; // 👈 تم وضع مفتاحك هنا
const GEMINI_API_KEY = '';    // 👈 الصق هنا مفتاح Gemini إذا أردت تفعيل المساعد الذكي
// --------------------------------------------------------

// استيراد المكونات
import Login from './views/Login';
import Register from './views/Register';
import Dashboard from './views/Dashboard';
import Products from './views/Products';
import Deposit from './views/Deposit';
import Withdraw from './views/Withdraw';
import Referral from './views/Referral';
import Tasks from './views/Tasks';
import Wheel from './views/Wheel';
import CustomerService from './views/CustomerService';
import Profile from './views/Profile';
import History from './views/History';
import PaymentGateway from './views/PaymentGateway';
import BankAccountView from './views/BankAccount';
import AdminLogin from './views/AdminLogin';
import AdminDashboard from './views/AdminDashboard';
import BottomNav from './components/BottomNav';
import InstallApp from './views/InstallApp';
import Settings from './views/Settings';
import Privacy from './views/Privacy';
import Terms from './views/Terms';
import AIChat from './components/AIChat';
import { Sparkles, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LOGIN);
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [dbStatus, setDbStatus] = useState<'connected' | 'offline' | 'error'>('offline');
  const [supabaseInstance, setSupabaseInstance] = useState<any>(null);
  const [initialRefCode, setInitialRefCode] = useState<string>('');
  const [showAIChat, setShowAIChat] = useState(false);

  const initSupabase = useCallback((key: string) => {
    if (SUPABASE_URL && key) {
      const client = createClient(SUPABASE_URL, key);
      setSupabaseInstance(client);
      return client;
    }
    return null;
  }, []);

  const fetchData = useCallback(async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const ref = urlParams.get('ref');
    if (ref) {
      setInitialRefCode(ref.toUpperCase());
      setCurrentView(View.REGISTER);
    }

    const localUsersStr = localStorage.getItem('rcb_all_users');
    const localTxStr = localStorage.getItem('rcb_all_transactions');
    const localUsers: User[] = localUsersStr ? JSON.parse(localUsersStr) : [];
    const localTx: Transaction[] = localTxStr ? JSON.parse(localTxStr) : [];
    
    setAllUsers(localUsers);
    setTransactions(localTx);

    const savedUser = localStorage.getItem('rcb_user');
    if (savedUser) setUser(JSON.parse(savedUser));

    const key = SUPABASE_ANON_KEY || '';
    const sb = initSupabase(key);

    if (!sb || !key) {
      setDbStatus('offline');
      setLoading(false);
      return;
    }

    try {
      const { data: cloudUsers, error: usersError } = await sb.from('users').select('*');
      if (usersError) throw usersError;
      
      setDbStatus('connected');

      if (cloudUsers) {
        setAllUsers(cloudUsers);
        localStorage.setItem('rcb_all_users', JSON.stringify(cloudUsers));
      }

      const { data: cloudTx } = await sb.from('transactions').select('*').order('date', { ascending: false });
      if (cloudTx) {
        setTransactions(cloudTx);
        localStorage.setItem('rcb_all_transactions', JSON.stringify(cloudTx));
      }
    } catch (e) {
      console.error("Cloud connection failed:", e);
      setDbStatus('error');
    } finally {
      setLoading(false);
    }
  }, [initSupabase]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    setProducts(DEFAULT_PRODUCTS);
  }, []);

  const handleUpdateUser = async (updatedUser: User) => {
    const newAllUsers = allUsers.map(u => u.phoneNumber === updatedUser.phoneNumber ? updatedUser : u);
    if (!newAllUsers.find(u => u.phoneNumber === updatedUser.phoneNumber)) {
        newAllUsers.push(updatedUser);
    }
    setAllUsers(newAllUsers);
    localStorage.setItem('rcb_all_users', JSON.stringify(newAllUsers));

    if (user?.phoneNumber === updatedUser.phoneNumber) {
        setUser(updatedUser);
        localStorage.setItem('rcb_user', JSON.stringify(updatedUser));
    }

    if (supabaseInstance) {
      try {
        await supabaseInstance.from('users').upsert(updatedUser, { onConflict: 'phoneNumber' });
      } catch (e) {
        console.warn("Cloud update failed, data remains local.");
      }
    }
  };

  const handleSyncAll = async () => {
    if (!supabaseInstance) return;
    try {
      if (allUsers.length > 0) {
        await supabaseInstance.from('users').upsert(allUsers, { onConflict: 'phoneNumber' });
      }
      if (transactions.length > 0) {
        await supabaseInstance.from('transactions').upsert(transactions, { onConflict: 'id' });
      }
    } catch (e) {
      console.error("Sync error:", e);
      throw e;
    }
  };

  const handleAdminAction = async (txId: string, action: 'approve' | 'reject') => {
    const txIndex = transactions.findIndex(t => t.id === txId);
    if (txIndex === -1) return;
    const tx = transactions[txIndex];
    const status = action === 'approve' ? 'completed' : 'rejected';
    const newTx = [...transactions];
    newTx[txIndex] = { ...tx, status };
    setTransactions(newTx);
    localStorage.setItem('rcb_all_transactions', JSON.stringify(newTx));
    const targetUser = allUsers.find(u => u.phoneNumber === tx.userPhone);
    if (targetUser) {
      const amount = Number(tx.amount);
      const updates: any = {};
      if (action === 'approve' && tx.type === 'deposit') {
        updates.balance = (Number(targetUser.balance) || 0) + amount;
        updates.hasMadeDeposit = true;
        updates.spinsAvailable = (Number(targetUser.spinsAvailable) || 0) + 1;
      } else if (action === 'reject' && tx.type === 'withdraw') {
        updates.balance = (Number(targetUser.balance) || 0) + amount;
        updates.withdrawableBalance = (Number(targetUser.withdrawableBalance) || 0) + amount;
      }
      if (Object.keys(updates).length > 0) {
        await handleUpdateUser({ ...targetUser, ...updates } as User);
      }
    }
    if (supabaseInstance) {
      try { await supabaseInstance.from('transactions').update({ status }).eq('id', txId); } catch (e) {}
    }
  };

  const renderView = () => {
    if (loading) return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-white font-['Cairo']">
        <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mb-4" />
        <h2 className="text-xl font-black text-gray-900 tracking-tighter">جاري تحميل المنصة...</h2>
        <p className="text-gray-400 text-xs mt-2 font-bold">بوابة المستثمر الآمنة</p>
      </div>
    );

    switch (currentView) {
      case View.REGISTER: return <Register initialRefCode={initialRefCode} allUsers={allUsers} onRegister={async (u) => { await handleUpdateUser(u); setUser(u); setCurrentView(View.DASHBOARD); }} onNavigateLogin={() => setCurrentView(View.LOGIN)} />;
      case View.LOGIN: return <Login allUsers={allUsers} onLogin={(u) => { setUser(u); localStorage.setItem('rcb_user', JSON.stringify(u)); setCurrentView(View.DASHBOARD); }} onNavigateRegister={() => setCurrentView(View.REGISTER)} onNavigateAdmin={() => setCurrentView(View.ADMIN_LOGIN)} />;
      case View.ADMIN_DASHBOARD: return <AdminDashboard dbStatus={dbStatus} setView={setCurrentView} products={products} setProducts={setProducts} transactions={transactions} allUsers={allUsers} onUpdateUser={handleUpdateUser} onAction={handleAdminAction} onSyncAll={handleSyncAll} />;
      case View.DASHBOARD: return user ? <Dashboard user={user} setView={setCurrentView} /> : <Login allUsers={allUsers} onLogin={(u) => { setUser(u); setCurrentView(View.DASHBOARD); }} onNavigateRegister={() => setCurrentView(View.REGISTER)} onNavigateAdmin={() => setCurrentView(View.ADMIN_LOGIN)} />;
      case View.PRODUCTS: return user ? <Products user={user} setUser={handleUpdateUser} setView={setCurrentView} products={products} /> : null;
      case View.TASKS: return user ? <Tasks user={user} setUser={handleUpdateUser} setView={setCurrentView} /> : null;
      case View.REFERRAL: return user ? <Referral user={user} allUsers={allUsers} setView={setCurrentView} /> : null;
      case View.WHEEL: return user ? <Wheel user={user} setUser={handleUpdateUser} setView={setCurrentView} /> : null;
      case View.PROFILE: return user ? <Profile user={user} onLogout={() => { localStorage.removeItem('rcb_user'); setUser(null); setCurrentView(View.LOGIN); }} setView={setCurrentView} /> : null;
      case View.HISTORY: return <History transactions={transactions.filter(t => t.userPhone === user?.phoneNumber)} setView={setCurrentView} />;
      case View.DEPOSIT: return user ? <Deposit user={user} onDeposit={(amt) => { (window as any)._pendingAmt = amt; setCurrentView(View.PAYMENT_GATEWAY); }} setView={setCurrentView} /> : null;
      case View.PAYMENT_GATEWAY: return <PaymentGateway amount={(window as any)._pendingAmt} method="vodafone" onSubmit={async (phone, img) => {
        const id = 'TX' + Math.random().toString(36).substr(2, 9).toUpperCase();
        const tx: Transaction = { id, userPhone: user!.phoneNumber, type: 'deposit', amount: (window as any)._pendingAmt, status: 'pending', date: new Date().toISOString(), description: 'إيداع رصيد من ' + phone, screenshot: img };
        const updatedTx = [tx, ...transactions];
        setTransactions(updatedTx);
        localStorage.setItem('rcb_all_transactions', JSON.stringify(updatedTx));
        if (supabaseInstance) {
          try { await supabaseInstance.from('transactions').insert(tx); } catch (e) {}
        }
        alert('تم الإرسال بنجاح.'); setCurrentView(View.DASHBOARD);
      }} onCancel={() => setCurrentView(View.DEPOSIT)} />;
      case View.WITHDRAW: return user ? <Withdraw user={user} setUser={handleUpdateUser} setView={setCurrentView} /> : null;
      case View.ADMIN_LOGIN: return <AdminLogin onLogin={() => setCurrentView(View.ADMIN_DASHBOARD)} onCancel={() => setCurrentView(View.LOGIN)} />;
      case View.CUSTOMER_SERVICE: return <CustomerService setView={setCurrentView} />;
      case View.BANK_ACCOUNT: return user ? <BankAccountView user={user} onSave={(d) => { handleUpdateUser({...user, bankAccount: d}); }} setView={setCurrentView} /> : null;
      case View.INSTALL_APP: return <InstallApp setView={setCurrentView} />;
      case View.SETTINGS: return <Settings setView={setCurrentView} />;
      case View.PRIVACY: return <Privacy setView={setCurrentView} />;
      case View.TERMS: return <Terms setView={setCurrentView} />;
      default: return <Login allUsers={allUsers} onLogin={(u) => { setUser(u); setCurrentView(View.DASHBOARD); }} onNavigateRegister={() => setCurrentView(View.REGISTER)} onNavigateAdmin={() => setCurrentView(View.ADMIN_LOGIN)} />;
    }
  };

  const showNav = user && ![View.LOGIN, View.REGISTER, View.ADMIN_LOGIN, View.ADMIN_DASHBOARD, View.PAYMENT_GATEWAY].includes(currentView);

  return (
    <div className="flex flex-col min-h-screen relative pb-20 font-['Cairo'] bg-white">
      {renderView()}
      {showNav && <BottomNav currentView={currentView} setView={setCurrentView} />}
      
      {/* مساعد الذكاء الاصطناعي العائم */}
      {user && currentView !== View.ADMIN_DASHBOARD && (
        <div className="fixed bottom-28 right-6 z-[60]">
          <button 
            onClick={() => setShowAIChat(true)}
            className="w-16 h-16 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-full shadow-2xl flex items-center justify-center text-white animate-bounce hover:animate-none active:scale-90 transition-all border-4 border-white"
          >
            <Sparkles size={28} />
          </button>
        </div>
      )}

      {showAIChat && <AIChat isOpen={showAIChat} onClose={() => setShowAIChat(false)} user={user} apiKey={GEMINI_API_KEY} />}
    </div>
  );
};

export default App;
