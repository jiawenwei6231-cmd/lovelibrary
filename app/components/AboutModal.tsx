'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AboutModal() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className="group relative inline-flex items-center gap-4 py-3 text-stone-400 hover:text-white transition-colors duration-300"
      >
        <span className="relative z-10 font-mono tracking-widest uppercase text-sm">了解更多 Learn More</span>
        <div className="w-12 h-[1px] bg-stone-600 group-hover:bg-white group-hover:w-24 transition-all duration-500 ease-out"></div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="absolute inset-0 bg-stone-900/80 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full max-w-2xl bg-stone-50 rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              <div className="absolute top-0 right-0 p-6 z-20">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-10 h-10 rounded-full bg-stone-200/50 flex items-center justify-center text-stone-600 hover:bg-stone-200 hover:text-stone-900 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </div>

              <div className="p-10 md:p-14">
                <span className="text-rose-400 font-mono tracking-widest uppercase text-xs mb-6 block">Selection Criteria</span>
                <h3 className="text-3xl md:text-4xl font-serif text-stone-900 mb-10 leading-tight">
                  选书标准与<span className="italic text-stone-500 font-light">收录说明</span>
                </h3>

                <div className="space-y-8 text-stone-600 leading-relaxed text-lg font-serif relative">
                  {/* Decorative quote mark */}
                  <div className="absolute -top-6 -left-6 text-6xl text-stone-200 font-serif opacity-50 select-none pointer-events-none">"</div>

                  <div className="flex gap-4 items-start">
                    <span className="text-rose-400 font-mono font-bold mt-1">01</span>
                    <p>本书单书籍均参考优秀馆配商书单，豆瓣评分均在 <strong className="text-stone-900 font-medium">7.5分以上</strong>，部分高分网文经严格考察后纳入，品质有所保证。</p>
                  </div>

                  <div className="w-full h-px bg-stone-200"></div>

                  <div className="flex gap-4 items-start">
                    <span className="text-rose-400 font-mono font-bold mt-1">02</span>
                    <p>书籍信息页的“<strong className="text-stone-900 font-medium">内容时间</strong>”根据书目核心故事发生的时间脉络确定，而非书籍出版时间，旨在让读者更好地代入时代背景。</p>
                  </div>
                </div>

                <div className="mt-12 pt-8 border-t border-stone-200 flex justify-between items-center">
                  <div className="text-stone-400 text-xs font-mono tracking-widest uppercase">
                    0.2℃ Library
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="text-sm font-medium tracking-widest uppercase text-stone-900 hover:text-rose-500 transition-colors"
                  >
                    Close / 关闭
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}