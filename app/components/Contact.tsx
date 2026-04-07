'use client';
import { motion } from 'framer-motion';

export default function Contact() {
  return (
    <section id="contact" className="py-0 relative bg-white">
      <div className="flex flex-col md:flex-row min-h-[800px]">
        {/* Left Form Section (50%) */}
        <div className="w-full md:w-1/2 py-24 px-6 md:px-12 lg:px-20 flex flex-col justify-center">
          <div className="max-w-xl w-full mx-auto md:mx-0 md:ml-auto">
            <span className="text-sm font-mono tracking-[0.2em] text-rose-400 uppercase mb-4 block">Inquiries</span>
            <h2 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 mb-10">
              联系我们
            </h2>

            <form className="space-y-6">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-bold text-stone-700 tracking-wide">
                  姓名 Name
                </label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-stone-50 rounded-lg px-4 py-3 text-stone-800 border border-transparent focus:border-rose-300 focus:bg-white focus:shadow-[0_4px_20px_-10px_rgba(225,29,72,0.15)] focus:outline-none transition-all duration-300 ease-out"
                  placeholder="How should we call you?"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-bold text-stone-700 tracking-wide">
                  邮箱 Email
                </label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-stone-50 rounded-lg px-4 py-3 text-stone-800 border border-transparent focus:border-rose-300 focus:bg-white focus:shadow-[0_4px_20px_-10px_rgba(225,29,72,0.15)] focus:outline-none transition-all duration-300 ease-out"
                  placeholder="Where can we reach you?"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="phone" className="text-sm font-bold text-stone-700 tracking-wide">
                  电话号码 Phone <span className="font-normal text-stone-400 text-xs ml-1">(Optional)</span>
                </label>
                <input
                  type="text"
                  id="phone"
                  className="w-full bg-stone-50 rounded-lg px-4 py-3 text-stone-800 border border-transparent focus:border-rose-300 focus:bg-white focus:shadow-[0_4px_20px_-10px_rgba(225,29,72,0.15)] focus:outline-none transition-all duration-300 ease-out"
                  placeholder="Your contact number"
                />
              </div>

              <div className="flex flex-col gap-2 pt-2">
                <label htmlFor="message" className="text-sm font-bold text-stone-700 tracking-wide">
                  消息内容 Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  className="w-full bg-stone-50 rounded-lg px-4 py-3 text-stone-800 border border-transparent focus:border-rose-300 focus:bg-white focus:shadow-[0_4px_20px_-10px_rgba(225,29,72,0.15)] focus:outline-none transition-all duration-300 ease-out resize-none"
                  placeholder="What's on your mind?"
                ></textarea>
              </div>

              <div className="pt-4">
                <button
                  type="button"
                  className="w-full bg-rose-400 hover:bg-rose-500 hover:-translate-y-1 text-white font-medium py-3.5 px-6 rounded-lg transition-all duration-300 ease-out shadow-sm hover:shadow-md flex justify-center items-center gap-2"
                >
                  发送 Send Message
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right SVG Illustration Section (50%) */}
        <div className="w-full md:w-1/2 bg-rose-50/50 flex flex-col items-center justify-center p-12 relative overflow-hidden">
          {/* Subtle background circle */}
          <div className="absolute w-[600px] h-[600px] rounded-full bg-rose-100/50 blur-3xl -top-20 -right-20"></div>

          <div className="relative z-10 max-w-md w-full">
            {/* Custom SVG Illustration: Typewriter with flying hearts/letters */}
            <svg viewBox="0 0 400 400" className="w-full h-auto drop-shadow-xl" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <linearGradient id="rose-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#fda4af" />
                  <stop offset="100%" stopColor="#f43f5e" />
                </linearGradient>
                <filter id="soft-shadow">
                  <feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#f43f5e" floodOpacity="0.15" />
                </filter>
              </defs>

              {/* Typewriter Base */}
              <rect x="80" y="220" width="240" height="80" rx="12" fill="#292524" />
              <rect x="60" y="260" width="280" height="60" rx="16" fill="#1c1917" />

              {/* Keyboard steps */}
              <rect x="90" y="240" width="220" height="15" rx="4" fill="#44403c" />
              <rect x="85" y="265" width="230" height="15" rx="4" fill="#44403c" />
              <rect x="80" y="290" width="240" height="15" rx="4" fill="#44403c" />

              {/* Paper roller */}
              <rect x="110" y="190" width="180" height="20" rx="10" fill="#a8a29e" />
              <rect x="95" y="195" width="210" height="10" rx="5" fill="#d6d3d1" />
              <circle cx="100" cy="200" r="15" fill="#78716c" />
              <circle cx="300" cy="200" r="15" fill="#78716c" />

              {/* Paper / Letter */}
              <path d="M 130 200 L 130 80 Q 130 70 140 70 L 260 70 Q 270 70 270 80 L 270 200 Z" fill="#fafaf9" filter="url(#soft-shadow)" />

              {/* Writing on paper */}
              <line x1="150" y1="100" x2="210" y2="100" stroke="#d6d3d1" strokeWidth="3" strokeLinecap="round" />
              <line x1="150" y1="120" x2="250" y2="120" stroke="#d6d3d1" strokeWidth="3" strokeLinecap="round" />
              <line x1="150" y1="140" x2="230" y2="140" stroke="#d6d3d1" strokeWidth="3" strokeLinecap="round" />
              <line x1="150" y1="160" x2="240" y2="160" stroke="#d6d3d1" strokeWidth="3" strokeLinecap="round" />

              <path d="M 180 180 L 190 190 L 210 170" fill="none" stroke="#fb7185" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />

              {/* Floating Hearts */}
              <motion.path
                animate={{ y: [0, -20, 0], opacity: [0.7, 1, 0.7], scale: [1, 1.1, 1] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                d="M210,50 A15,15 0 0,0 180,50 A15,15 0 0,0 150,50 Q150,70 180,95 Q210,70 210,50 Z"
                fill="url(#rose-grad)"
              />

              <motion.path
                animate={{ y: [0, -30, 0], x: [0, 10, 0], opacity: [0.5, 0.8, 0.5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                d="M280,100 A10,10 0 0,0 260,100 A10,10 0 0,0 240,100 Q240,115 260,130 Q280,115 280,100 Z"
                fill="#fda4af"
              />

              <motion.path
                animate={{ y: [0, -15, 0], x: [0, -5, 0], opacity: [0.6, 0.9, 0.6] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                d="M130,120 A8,8 0 0,0 114,120 A8,8 0 0,0 98,120 Q98,132 114,144 Q130,132 130,120 Z"
                fill="#f43f5e"
              />
            </svg>
          </div>

          <div className="absolute bottom-16 text-center">
            <p className="font-serif italic text-stone-500 text-lg">“写下一封信，寄给未来的爱情。”</p>
          </div>
        </div>
      </div>
    </section>
  );
}