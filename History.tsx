
import React from 'react';
import { View, Transaction } from '../types';
import { ChevronRight, ArrowUpRight, ArrowDownLeft, Clock } from 'lucide-react';

interface HistoryProps {
  transactions: Transaction[];
  setView: (view: View) => void;
}

const History: React.FC<HistoryProps> = ({ transactions, setView }) => {
  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      <div className="bg-white px-6 py-6 sticky top-0 z-10 border-b border-gray-100 flex items-center justify-between">
        <button onClick={() => setView(View.DASHBOARD)} className="text-gray-400">
          <ChevronRight size={24} />
        </button>
        <h1 className="text-lg font-bold text-gray-800">سجل المعاملات</h1>
        <div className="w-6"></div>
      </div>

      <div className="p-6 space-y-4">
        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Clock size={60} className="opacity-20 mb-4" />
            <p className="font-bold">لا يوجد معاملات مسجلة حتى الآن</p>
          </div>
        ) : (
          transactions.map((tx) => (
            <div key={tx.id} className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${
                  tx.type === 'deposit' ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'
                }`}>
                  {tx.type === 'deposit' ? <ArrowUpRight size={24} /> : <ArrowDownLeft size={24} />}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{tx.description}</p>
                  <p className="text-[10px] text-gray-400">{new Date(tx.date).toLocaleString('ar-EG')}</p>
                </div>
              </div>
              <div className="text-left">
                <p className={`font-black ${tx.type === 'deposit' ? 'text-green-600' : 'text-red-600'}`}>
                  {tx.type === 'deposit' ? '+' : '-'}{tx.amount}
                </p>
                <span className={`text-[8px] px-2 py-0.5 rounded-full font-bold ${
                  tx.status === 'completed' ? 'bg-green-100 text-green-700' : 
                  tx.status === 'pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                }`}>
                  {tx.status === 'completed' ? 'ناجحة' : tx.status === 'pending' ? 'قيد المراجعة' : 'مرفوضة'}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default History;
