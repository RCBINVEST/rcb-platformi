
import React from 'react';
import { View } from '../types';
import { Home, Package, Award, User } from 'lucide-react';

interface BottomNavProps {
  currentView: View;
  setView: (view: View) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  const tabs = [
    { id: View.DASHBOARD, label: 'الرئيسية', icon: Home, activeColor: 'text-blue-600', glow: 'shadow-blue-100' },
    { id: View.PRODUCTS, label: 'الباقات', icon: Package, activeColor: 'text-orange-500', glow: 'shadow-orange-100' },
    { id: View.TASKS, label: 'المهام', icon: Award, activeColor: 'text-amber-500', glow: 'shadow-amber-100' },
    { id: View.PROFILE, label: 'حسابي', icon: User, activeColor: 'text-violet-600', glow: 'shadow-violet-100' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 max-w-[500px] mx-auto px-6 pb-6">
      <nav className="bg-white/90 backdrop-blur-2xl border border-white/50 flex justify-around items-center py-4 rounded-[35px] shadow-[0_15px_40px_rgba(0,0,0,0.12)]">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentView === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setView(tab.id)}
              className={`flex flex-col items-center gap-1.5 transition-all duration-500 relative ${
                isActive ? `${tab.activeColor} scale-110` : 'text-gray-300 hover:text-gray-400'
              }`}
            >
              {isActive && (
                <div className={`absolute -top-1 w-1 h-1 rounded-full ${tab.activeColor.replace('text', 'bg')} animate-pulse`}></div>
              )}
              <div className={`p-1 rounded-xl transition-all ${isActive ? `bg-white ${tab.glow} shadow-lg` : ''}`}>
                <Icon size={24} className={isActive ? 'stroke-[3px]' : 'stroke-[2.5px]'} />
              </div>
              <span className={`text-[9px] font-black uppercase tracking-[0.1em] ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

export default BottomNav;
