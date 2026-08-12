import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { clsx } from 'clsx';

interface Message {
  id: string;
  role: 'user' | 'ai';
  content: string;
}

const INITIAL_MESSAGES: Message[] = [
  { id: '1', role: 'ai', content: 'Hello. I am the AEGIS Maintenance Assistant. I can analyze telemetry, summarize alerts, or explain failure predictions. How can I help?' },
  { id: '2', role: 'user', content: 'Why is engine 2 on AC-104 flagged?' },
  { id: '3', role: 'ai', content: 'Based on the latest edge inference from AC-104, Engine 2 is showing a 15% increase in broadband vibration combined with a 8°C EGT margin degradation over the last 10 flights. The XGBoost model classifies this as early-stage bearing wear with 88% confidence. The RUL prediction is currently 45 cycles.' },
];

const SUGGESTIONS = [
  "Summarize today's critical alerts",
  "Which aircraft needs attention first?",
  "Explain the RUL model for landing gear"
];

export const AIMaintenanceAssistant = () => {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: text };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let responseContent = "I've reviewed the fleet data, but I don't have a specific pre-computed insight for that query. Please check the Fleet Overview or Alerts page for real-time status.";
      
      const lowerText = text.toLowerCase();
      if (lowerText.includes('critical') || lowerText.includes('first')) {
        responseContent = "AC-112 currently requires the most immediate attention. It has a Critical alert for the LH Landing Gear actuator with a 98% confidence of failure within 5 cycles. I recommend generating a work order immediately.";
      } else if (lowerText.includes('rul') || lowerText.includes('landing gear')) {
        responseContent = "The RUL (Remaining Useful Life) model for landing gear utilizes a Long Short-Term Memory (LSTM) network running locally on the Jetson edge node. It factors in hard landing events (G-force spikes), brake temperature profiles, and strut pressure cycles to predict wear.";
      }

      setMessages(prev => [...prev, { id: (Date.now() + 1).toString(), role: 'ai', content: responseContent }]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="p-8 max-w-5xl mx-auto h-[calc(100vh-4rem)] flex flex-col">
      <header className="mb-6 flex items-center space-x-3">
        <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
          <Sparkles className="text-accent" size={20} />
        </div>
        <div>
          <h1 className="text-2xl font-heading font-bold">Generative AI Assistant</h1>
          <p className="text-gray-400 text-sm">Powered by AEGIS Core LLM</p>
        </div>
      </header>

      <div className="flex-1 card flex flex-col overflow-hidden">
        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map(msg => (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              key={msg.id} 
              className={clsx(
                "flex max-w-[80%]",
                msg.role === 'user' ? "ml-auto flex-row-reverse" : "mr-auto"
              )}
            >
              <div className={clsx(
                "w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1",
                msg.role === 'user' ? "bg-white/10 ml-3" : "bg-accent/20 text-accent mr-3"
              )}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
              </div>
              <div className={clsx(
                "p-4 rounded-2xl text-sm leading-relaxed",
                msg.role === 'user' 
                  ? "bg-accent text-navy font-medium rounded-tr-none" 
                  : "bg-navy border border-white/10 text-gray-200 rounded-tl-none shadow-sm"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
          
          {isTyping && (
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="flex max-w-[80%] mr-auto"
            >
              <div className="w-8 h-8 rounded-full bg-accent/20 text-accent mr-3 flex items-center justify-center shrink-0 mt-1">
                <Bot size={16} />
              </div>
              <div className="bg-navy border border-white/10 p-4 rounded-2xl rounded-tl-none flex space-x-2 items-center">
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-4 border-t border-white/10 bg-navy/50">
          <div className="flex flex-wrap gap-2 mb-4">
            {SUGGESTIONS.map(s => (
              <button 
                key={s}
                onClick={() => handleSend(s)}
                className="bg-navy border border-white/10 hover:border-accent/50 text-xs px-3 py-1.5 rounded-full text-gray-300 transition-colors whitespace-nowrap"
              >
                {s}
              </button>
            ))}
          </div>
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="flex items-center space-x-2"
          >
            <input 
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Ask about aircraft health, anomalies, or predictions..."
              className="flex-1 bg-navy border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-accent text-white"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isTyping}
              className="bg-accent hover:bg-accent/90 disabled:opacity-50 text-navy p-3 rounded-xl transition-colors"
            >
              <Send size={20} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
