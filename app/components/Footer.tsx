'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-stone-900 text-[#999999] py-20 px-6 md:px-12 relative">
      <div className="max-w-screen-2xl mx-auto">
        <div className="grid md:grid-cols-10 gap-12 md:gap-8 mb-16">

          {/* Brand Section (4/10) */}
          <div className="md:col-span-4 pr-8">
            <div className="text-3xl font-serif text-white mb-2 tracking-wide">0.2<span className="text-rose-400 text-xl align-top">℃</span></div>
            <p className="text-rose-400/80 font-serif italic text-sm mb-6">爱情的温度，刚好是比体温高0.2℃</p>
            <p className="text-sm leading-[1.6] max-w-sm">
              我们致力于让读者在书籍中了解爱情，以便更好地在生命中享受爱情。这里汇聚了古今中外的爱情模样，为你提供内心的慰藉与灵魂的共响。
            </p>
          </div>

          {/* Categories Section (3/10) */}
          <div className="md:col-span-3">
            <h4 className="text-white font-medium mb-6 tracking-widest uppercase text-xs font-mono">书目分类 CATEGORIES</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <Link href="/books?filter=contentCategory" className="group inline-flex items-center transition-all">
                  <span className="w-0 h-[1px] bg-rose-400 mr-0 transition-all duration-300 group-hover:w-4 group-hover:mr-2"></span>
                  <span className="group-hover:text-rose-400 transition-colors duration-300">内容分类 Content</span>
                </Link>
              </li>
              <li>
                <Link href="/books?filter=timePeriod" className="group inline-flex items-center transition-all">
                  <span className="w-0 h-[1px] bg-rose-400 mr-0 transition-all duration-300 group-hover:w-4 group-hover:mr-2"></span>
                  <span className="group-hover:text-rose-400 transition-colors duration-300">时期分类 Era</span>
                </Link>
              </li>
              <li>
                <Link href="/books?filter=genre" className="group inline-flex items-center transition-all">
                  <span className="w-0 h-[1px] bg-rose-400 mr-0 transition-all duration-300 group-hover:w-4 group-hover:mr-2"></span>
                  <span className="group-hover:text-rose-400 transition-colors duration-300">体裁分类 Genre</span>
                </Link>
              </li>
              <li>
                <Link href="/books?filter=coreTheme" className="group inline-flex items-center transition-all">
                  <span className="w-0 h-[1px] bg-rose-400 mr-0 transition-all duration-300 group-hover:w-4 group-hover:mr-2"></span>
                  <span className="group-hover:text-rose-400 transition-colors duration-300">主题分类 Theme</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* About Section (3/10) */}
          <div className="md:col-span-3">
            <h4 className="text-white font-medium mb-6 tracking-widest uppercase text-xs font-mono">关于书展 ABOUT US</h4>
            <p className="text-sm leading-[1.6] mb-8">
              0.2℃书展选取主题鲜明、内容有趣的书籍，带你体会一场纯粹的心灵之旅。如果你有任何想分享的故事，欢迎随时与我们联系。
            </p>

            {/* Social Icons */}
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-white hover:text-rose-400 hover:border-rose-400 transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-white hover:text-rose-400 hover:border-rose-400 transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center text-white hover:text-rose-400 hover:border-rose-400 transition-colors duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
            </div>
          </div>

        </div>

        {/* Copyright Line */}
        <div className="border-t border-stone-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs font-mono tracking-widest">
            © 2026 0.2℃爱情书展 保留所有权利
          </div>
          <div className="text-xs font-mono text-stone-600">
            Designed with Love.
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed right-8 bottom-8 w-12 h-12 rounded-full bg-rose-50 border border-rose-200 text-rose-500 shadow-sm flex items-center justify-center transition-all duration-500 hover:bg-rose-400 hover:text-white hover:-translate-y-1 hover:shadow-md z-40 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}
        aria-label="Back to top"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>
      </button>
    </footer>
  );
}