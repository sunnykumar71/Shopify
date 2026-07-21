import React, { useState } from 'react';
import { MessageCircle, X, Send, User, CheckCheck } from 'lucide-react';

export default function WhatsAppButton() {
  const [isOpen, setIsOpen] = useState(false);
  const [chatLog, setChatLog] = useState<{ sender: 'user' | 'agent'; text: string; time: string }[]>([
    {
      sender: 'agent',
      text: 'Hey there! 👋 I am Sarah from the Pocket RC Support Team. Which microscopic racer or crawler are you checking out today?',
      time: 'Just now'
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  const quickQuestions = [
    'Do you support Cash on Delivery (COD)?',
    'Which pocket car is the fastest?',
    'What is the standard shipping time?',
    'How do these micro cars charge?'
  ];

  const handleQuickQuestion = (question: string) => {
    // Add User Message
    const userMsg = { sender: 'user' as const, text: question, time: 'Just now' };
    setChatLog((prev) => [...prev, userMsg]);
    setIsTyping(true);

    // Simulate Agent response
    setTimeout(() => {
      let replyText = '';
      if (question.includes('COD') || question.includes('Cash on Delivery')) {
        replyText = 'Yes, we 100% support Cash on Delivery (COD)! You pay nothing in advance. Simply complete checkout, verify your phone call with our agent, and pay the courier cash upon delivery.';
      } else if (question.includes('fastest')) {
        replyText = 'The HyperSpeed Micro Racer is our pure-speed king, reaching actual speeds of 15km/h! In micro terms, that is a scale speed of 150mph—absolutely lightning-fast across tiles or wooden tables!';
      } else if (question.includes('shipping')) {
        replyText = 'We dispatch all packages in 24 hours. Express shipping takes between 3 to 5 business days, and we send a live tracking link straight to your email and WhatsApp!';
      } else {
        replyText = 'They charge via a standard USB-C cable (included in the box). You can plug them directly into your computer, laptop, wall plug, or even from the remote transmitter itself in just 15-20 minutes!';
      }

      const agentMsg = { sender: 'agent' as const, text: replyText, time: 'Just now' };
      setChatLog((prev) => [...prev, agentMsg]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="whatsapp-support-widget">
      {/* Interactive Chat Window Bubble */}
      {isOpen && (
        <div className="w-80 sm:w-96 h-[450px] bg-white rounded-3xl border border-zinc-100 shadow-2xl overflow-hidden flex flex-col justify-between mb-4 animate-fade-in-up">
          
          {/* Header */}
          <div className="bg-emerald-600 text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center font-bold">
                  S
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-emerald-600" />
              </div>
              <div className="flex flex-col text-left">
                <span className="font-bold text-sm">Sarah</span>
                <span className="text-[10px] text-emerald-100 font-semibold">Active Support Agent</span>
              </div>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className="p-1 text-white/80 hover:text-white rounded-full transition hover:bg-white/10 cursor-pointer"
              aria-label="Close chat"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Chat Logs Area */}
          <div className="flex-1 bg-zinc-50 p-4 overflow-y-auto flex flex-col gap-3 custom-scrollbar text-left text-xs">
            {chatLog.map((msg, i) => (
              <div 
                key={i} 
                className={`flex flex-col max-w-[85%] rounded-2xl p-3.5 ${
                  msg.sender === 'agent' 
                    ? 'bg-white text-zinc-800 border border-zinc-100 self-start' 
                    : 'bg-emerald-600 text-white self-end'
                }`}
              >
                <p className="leading-relaxed">{msg.text}</p>
                <div className="flex items-center justify-end gap-1 text-[9px] mt-1 text-zinc-400 uppercase font-semibold">
                  <span>{msg.time}</span>
                  {msg.sender === 'user' && <CheckCheck className="w-3 h-3 text-emerald-300" />}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="bg-white border border-zinc-100 text-zinc-500 rounded-2xl p-3 self-start text-[10px] italic flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-zinc-400 animate-ping" />
                <span>Sarah is typing...</span>
              </div>
            )}
          </div>

          {/* Quick FAQ Tap Prompts */}
          <div className="bg-zinc-100 border-t border-zinc-200 p-3 flex flex-col gap-2">
            <span className="text-[9px] font-bold text-zinc-400 uppercase tracking-widest text-left pl-1">Tap a quick question:</span>
            <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto custom-scrollbar">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleQuickQuestion(q)}
                  disabled={isTyping}
                  className="bg-white hover:border-emerald-600 border border-zinc-200 text-[10px] text-zinc-700 font-semibold px-2.5 py-1.5 rounded-lg transition cursor-pointer text-left leading-tight"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger Switch */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-full p-4 shadow-xl shadow-emerald-600/10 transition transform hover:scale-105 hover:rotate-6 flex items-center justify-center cursor-pointer gap-2"
        aria-label="Open support chat"
        id="whatsapp-chat-trigger"
      >
        <MessageCircle className="w-6 h-6 fill-current" />
        {!isOpen && (
          <span className="text-xs font-bold tracking-wider uppercase pr-1 hidden sm:inline-block">Chat with Support</span>
        )}
      </button>
    </div>
  );
}
