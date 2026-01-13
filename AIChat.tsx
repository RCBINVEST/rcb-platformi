
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { X, Send, Bot, User as UserIcon, Loader2, Sparkles } from 'lucide-react';
import { User } from '../types';

interface AIChatProps {
  isOpen: boolean;
  onClose: () => void;
  user: User;
  apiKey?: string;
}

const AIChat: React.FC<AIChatProps> = ({ isOpen, onClose, user, apiKey }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: `مرحباً بك يا ${user.phoneNumber.substring(user.phoneNumber.length - 4)}! أنا مساعدك الذكي في منصة RCB. كيف يمكنني مساعدتك اليوم في استثماراتك؟` }
  ]);
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input.trim();
    const currentApiKey = apiKey || process.env.API_KEY;

    if (!currentApiKey) {
      setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
      setMessages(prev => [...prev, { role: 'bot', text: "عذراً، يجب إعداد مفتاح API الخاص بـ Gemini في ملف App.tsx لتفعيل المحادثة الذكية." }]);
      setInput('');
      return;
    }

    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: currentApiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: userMsg,
        config: {
          systemInstruction: `أنت مساعد ذكي لمنصة استثمار رقمية تسمى RCB Invest. 
          تحدث بلهجة مصرية محترمة وودودة. 
          معلومات المنصة: 
          - أقل إيداع 450 ج.م.
          - أقل سحب 25 ج.م.
          - يوجد باقات استثمار تبدأ من 450 إلى 25000 ج.م.
          - الربح يومي ويتم عبر مشاهدة فيديوهات مهام.
          - يوجد عجلة حظ وجوائز دعوة أصدقاء (12%).
          رصيد المستخدم الحالي هو ${user.balance} ج.م.
          أجب باختصار واحترافية.`,
        }
      });

      const botResponse = response.text || "عذراً، واجهت مشكلة في الاتصال. يرجى المحاولة لاحقاً.";
      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'bot', text: "واجهت خطأ تقنياً، يرجى التأكد من صحة مفتاح الـ API." }]);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="mt-auto bg-white w-full max-w-[500px] mx-auto rounded-t-[40px] shadow-2xl flex flex-col h-[80vh] overflow-hidden border-t-4 border-indigo-600">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 flex justify-between items-center text-white">
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
              <Bot size={24} />
            </div>
            <div>
              <h3 className="font-black text-lg leading-none">مساعد RCB الذكي</h3>
              <p className="text-[10px] opacity-80 mt-1 font-bold">مدعوم بتقنية Gemini AI</p>
            </div>
          </div>
          <button onClick={onClose} className="bg-white/10 p-2 rounded-full hover:bg-white/20">
            <X size={24} />
          </button>
        </div>

        {/* Messages List */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4 bg-gray-50/50">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
              <div className={`max-w-[85%] p-4 rounded-3xl text-sm font-bold leading-relaxed shadow-sm ${
                msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white text-gray-800 rounded-tl-none border border-gray-100'
              }`}>
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-white p-4 rounded-3xl border border-gray-100 flex items-center gap-2">
                <Loader2 className="animate-spin text-indigo-600" size={16} />
                <span className="text-xs font-black text-gray-400">جاري التفكير...</span>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-white border-t border-gray-100">
          <div className="relative flex items-center gap-2">
            <input 
              type="text" 
              placeholder="اسألني أي شيء عن المنصة..." 
              className="flex-1 bg-gray-100 border-none rounded-2xl py-4 px-6 focus:ring-2 focus:ring-indigo-600 font-bold text-sm outline-none"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="bg-indigo-600 text-white p-4 rounded-2xl shadow-lg shadow-indigo-100 active:scale-95 transition-all"
            >
              <Send size={20} />
            </button>
          </div>
          <p className="text-center text-[8px] text-gray-300 mt-3 font-black uppercase tracking-widest flex items-center justify-center gap-1">
            <Sparkles size={8} /> تم تطويره لشركة RCB بواسطة الذكاء الاصطناعي
          </p>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
