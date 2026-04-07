'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/books?search=${encodeURIComponent(searchQuery.trim())}`);
      setMenuOpen(false);
      setSearchQuery('');
    }
  };

  const NavLink = ({ href, label, delay = 0 }: { href: string, label: string, delay?: number }) => {
    const targetHref = isHome ? href.replace('/', '') : href;
    return (
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        <Link
          href={targetHref}
          className="relative text-sm font-medium tracking-widest uppercase text-stone-500 hover:text-stone-900 transition-colors group py-2"
          onClick={() => setMenuOpen(false)}
        >
          {label}
          <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-stone-900 transition-all duration-500 ease-out group-hover:w-full"></span>
        </Link>
      </motion.div>
    );
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled ? 'bg-white/90 backdrop-blur-xl border-b border-stone-200/50 py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-screen-2xl mx-auto px-6 md:px-12 flex items-center justify-between">

        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href="/" className="flex items-end gap-3 group">
            <span className="text-3xl font-serif text-stone-900 tracking-tighter group-hover:text-stone-600 transition-colors">0.2<span className="text-stone-400 text-xl align-top">℃</span></span>
            <span className="hidden md:block text-xs font-mono tracking-widest text-stone-400 uppercase mb-1">Library of Love</span>
          </Link>
        </motion.div>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-10">
          <NavLink href="/#home" label="首页" delay={0.1} />
          <NavLink href="/books" label="书目类型" delay={0.2} />
          <NavLink href="/#about" label="关于我们" delay={0.3} />
          <NavLink href="/#contact" label="联系我们" delay={0.4} />
        </div>

        <motion.div
          className="hidden md:block w-72"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <form onSubmit={handleSearch} className="relative group">
             <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search archive..."
                className="w-full pl-5 pr-10 py-2.5 bg-stone-100/50 border border-stone-200/80 rounded-full text-xs font-mono tracking-wider focus:outline-none focus:bg-white focus:border-stone-400 transition-all duration-500"
             />
             <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-900 transition-colors">
               <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
             </button>
          </form>
        </motion.div>

        {/* Mobile menu button */}
        <button
          className="lg:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5 focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className={`block w-6 h-[1.5px] bg-stone-900 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-[7.5px]' : ''}`}></span>
          <span className={`block w-6 h-[1.5px] bg-stone-900 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block w-6 h-[1.5px] bg-stone-900 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-[7.5px]' : ''}`}></span>
        </button>
      </div>

      {/* Mobile menu full screen overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-stone-50 lg:hidden flex flex-col justify-center px-8"
          >
            <div className="absolute top-20 right-8 text-[12rem] font-serif text-stone-200/50 leading-none pointer-events-none select-none">
              &
            </div>
            <div className="flex flex-col gap-8 relative z-10">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}><Link href="/#home" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-stone-900">首页.</Link></motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}><Link href="/books" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-stone-900">书目类型.</Link></motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}><Link href="/#about" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-stone-900">关于我们.</Link></motion.div>
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}><Link href="/#contact" onClick={() => setMenuOpen(false)} className="text-4xl font-serif text-stone-900">联系我们.</Link></motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
              className="absolute bottom-12 left-8 right-8"
            >
               <form onSubmit={handleSearch}>
                 <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search archive..."
                  className="w-full bg-transparent border-b border-stone-300 py-4 text-stone-900 focus:outline-none focus:border-stone-900 rounded-none font-mono text-sm"
                 />
               </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}