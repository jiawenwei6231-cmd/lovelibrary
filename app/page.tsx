import Link from 'next/link';
import Image from 'next/image';
import HeroSlider from '@/app/components/HeroSlider';
import Testimonial from '@/app/components/Testimonial';
import Contact from '@/app/components/Contact';
import AboutModal from '@/app/components/AboutModal';

export default function Home() {
  return (
    <div className="bg-stone-50 selection:bg-rose-200 selection:text-stone-900">
      <div id="home">
        <HeroSlider />
      </div>

      {/* Categories Section - Editorial Redesign with New Images */}
      <section id="types" className="py-32 px-6 md:px-12 max-w-screen-2xl mx-auto relative">
        <div className="absolute top-0 left-12 w-px h-32 bg-stone-200"></div>
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-end mb-24">
          <div className="flex-1">
            <h2 className="text-sm font-mono tracking-[0.2em] text-stone-400 uppercase mb-6">Curated Categories</h2>
            <h3 className="text-4xl md:text-6xl font-serif font-medium text-stone-900 leading-tight tracking-tight">
              描绘爱情的书有很多<br/>但我更想看...
            </h3>
          </div>
          <div className="md:w-1/3">
            <p className="text-stone-500 text-lg leading-relaxed border-l border-stone-300 pl-6">
              A meticulously curated collection organized across five distinct dimensions, designed to guide you to the exact resonance your heart seeks today.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-12 gap-6 md:gap-8">
          {/* Link queries added so clicking maps to the exact dimension in books page */}
          <Link href="/books?filter=contentCategory" className="md:col-span-8 group block relative h-[450px] overflow-hidden bg-stone-100">
            <Image src="/hero-images/img_v2_91176418-e886-4b98-9ca3-eb01384ec8bg_MIDDLE_WEBP.webp" alt="内容分类" fill className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent group-hover:opacity-70 transition-opacity duration-500"></div>
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end relative z-10">
              <div>
                <span className="text-xs font-mono tracking-widest text-stone-300 uppercase mb-2 block">01 / Content</span>
                <h4 className="text-3xl font-serif text-white group-hover:text-stone-200 transition-colors">内容分类</h4>
              </div>
              <div className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-white group-hover:bg-white group-hover:text-stone-900 transition-all duration-300 -rotate-45 group-hover:rotate-0">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </div>
            </div>
          </Link>

          <Link href="/books?filter=timePeriod" className="md:col-span-4 group block relative h-[450px] overflow-hidden bg-stone-900">
            <Image src="/images/time.jpg" alt="时期分类" fill className="object-cover opacity-50 group-hover:opacity-70 group-hover:scale-105 transition-all duration-700 ease-out grayscale group-hover:grayscale-0 mix-blend-overlay" />
            <div className="absolute inset-0 bg-stone-900/40 group-hover:bg-stone-900/20 transition-colors duration-500"></div>
            <div className="absolute top-8 left-8">
               <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-stone-300"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            </div>
            <div className="absolute bottom-8 left-8 right-8 relative z-10">
              <span className="text-xs font-mono tracking-widest text-stone-400 uppercase mb-2 block">02 / Era</span>
              <h4 className="text-3xl font-serif text-white group-hover:text-stone-200 transition-colors">时期分类</h4>
            </div>
          </Link>

          <Link href="/books?filter=genre" className="md:col-span-5 group block relative h-[350px] overflow-hidden bg-stone-100">
            <Image src="/images/genre.jpg" alt="体裁分类" fill className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out" />
            <div className="absolute inset-0 bg-gradient-to-r from-stone-900/70 to-transparent group-hover:opacity-80 transition-opacity duration-500"></div>
            <div className="absolute top-8 left-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-stone-300"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path></svg>
            </div>
            <div className="absolute bottom-8 left-8 relative z-10">
              <span className="text-xs font-mono tracking-widest text-stone-300 uppercase mb-2 block">03 / Genre</span>
              <h4 className="text-3xl font-serif text-white group-hover:text-stone-200 transition-colors">体裁分类</h4>
            </div>
          </Link>

          <div className="md:col-span-2 hidden md:flex items-center justify-center border-y border-stone-200 relative">
             <div className="absolute inset-x-0 h-px top-1/2 -translate-y-1/2 bg-stone-200"></div>
             <div className="text-stone-300 font-serif italic text-6xl bg-stone-50 px-4 relative z-10">&</div>
          </div>

          <Link href="/books?filter=coreTheme" className="md:col-span-5 group block relative h-[350px] overflow-hidden bg-emerald-50">
             <Image src="/images/theme.jpg" alt="主题分类" fill className="object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700 ease-out mix-blend-multiply" />
             <div className="absolute inset-0 bg-emerald-900/30 group-hover:bg-emerald-900/10 transition-colors duration-500"></div>
            <div className="absolute top-8 right-8">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-emerald-100"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
            </div>
            <div className="absolute bottom-8 left-8 relative z-10">
              <span className="text-xs font-mono tracking-widest text-emerald-200 uppercase mb-2 block">04 / Theme</span>
              <h4 className="text-3xl font-serif text-white group-hover:text-emerald-100 transition-colors">主题分类</h4>
            </div>
          </Link>
        </div>
      </section>

      {/* About Section - Editorial Redesign */}
      <section id="about" className="py-32 bg-stone-900 text-stone-50 relative overflow-hidden">
        {/* Decorative background typography */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[30vw] font-serif text-stone-800/30 whitespace-nowrap pointer-events-none select-none">
          ABOUT
        </div>

        <div className="max-w-screen-2xl mx-auto px-6 md:px-12 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-20">
            <div className="w-full lg:w-5/12 relative">
              <div className="absolute -top-6 -left-6 w-32 h-32 border-t-2 border-l-2 border-stone-500/50"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 border-b-2 border-r-2 border-stone-500/50"></div>
              <div className="relative aspect-[3/4] overflow-hidden group">
                <Image
                  src="/hero-images/img_v2_a9cfb217-e5a5-4bf9-b4f6-a948478cb16g_MIDDLE_WEBP.webp"
                  alt="About Us"
                  fill
                  className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-stone-900/20 mix-blend-multiply"></div>
              </div>
            </div>

            <div className="w-full lg:w-7/12 lg:pl-10">
              <span className="text-stone-400 font-mono tracking-widest uppercase text-xs mb-6 block">The Concept</span>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-white mb-10 leading-[1.1]">
                寻找内心慰藉与<br/><span className="italic font-light text-stone-400">灵魂共响</span>
              </h2>

              <div className="space-y-8 text-stone-300 leading-relaxed text-lg md:text-xl font-serif max-w-2xl">
                <p>
                  在你青春懵懂，心怀对爱情的向往时，是否曾被“备胎”“舔狗”的流行说法当头一棒，不敢将真实的想法宣之于口；若你对日久生情深信不疑，对一见钟情产生疑问时，是否想过在书中寻求答案？
                </p>
                <p>
                  0.2℃书展选取主题鲜明、内容有趣的书籍，汇集了古今中外爱情的模样，致力于为读者提供内心的慰藉与灵魂的共响，欢迎各位读者体会心灵之旅。
                </p>
              </div>

              <div className="mt-16 flex gap-6 items-center">
                <Link href="/books" className="group relative inline-flex items-center gap-4 py-3">
                  <span className="relative z-10 text-white font-medium tracking-widest uppercase text-sm">Discover the Archive</span>
                  <div className="w-12 h-[1px] bg-white group-hover:w-24 transition-all duration-500 ease-out relative z-10"></div>
                  <div className="absolute inset-0 bg-stone-700 scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out -z-0 -mx-6 px-6"></div>
                </Link>

                <AboutModal />
              </div>
            </div>
          </div>
        </div>
      </section>

      <Testimonial />
      <Contact />
    </div>
  );
}