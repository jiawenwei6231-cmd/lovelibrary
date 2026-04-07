'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { books, DIMENSIONS } from '@/lib/books';
import BookCard from '@/app/components/BookCard';

function BooksContent() {
  const searchParams = useSearchParams();
  const initialFilter = searchParams.get('filter');

  const [filters, setFilters] = useState<{
    contentCategory: string;
    timePeriod: string;
    genre: string;
    region: string;
    coreTheme: string;
    searchQuery: string;
  }>({
    contentCategory: '',
    timePeriod: '',
    genre: '',
    region: '',
    coreTheme: '',
    searchQuery: ''
  });

  // Initialize filter from URL if present
  useEffect(() => {
    if (initialFilter && Object.keys(filters).includes(initialFilter)) {
      const el = document.getElementById(`filter-section-${initialFilter}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('ring-2', 'ring-stone-400', 'ring-offset-4', 'rounded-lg', 'transition-all', 'duration-1000');
        setTimeout(() => {
          el.classList.remove('ring-2', 'ring-stone-400', 'ring-offset-4', 'rounded-lg');
        }, 2000);
      }
    }
  }, [initialFilter]);

  const handleFilterChange = (dimension: keyof typeof filters, value: string) => {
    setFilters(prev => ({
      ...prev,
      [dimension]: prev[dimension] === value ? '' : value
    }));
  };

  const clearFilters = () => {
    setFilters({
      contentCategory: '',
      timePeriod: '',
      genre: '',
      region: '',
      coreTheme: '',
      searchQuery: ''
    });
  };

  const filteredBooks = books.filter(book => {
    if (filters.contentCategory && book.contentCategory !== filters.contentCategory) return false;
    if (filters.timePeriod && book.timePeriod !== filters.timePeriod) return false;
    if (filters.genre && book.genre !== filters.genre) return false;
    if (filters.region && book.region !== filters.region) return false;
    if (filters.coreTheme && book.coreTheme !== filters.coreTheme) return false;

    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      if (!book.title.toLowerCase().includes(q) &&
          !book.author.toLowerCase().includes(q) &&
          !book.tags.some(t => t.toLowerCase().includes(q))) {
        return false;
      }
    }
    return true;
  });

  const activeFiltersCount = Object.entries(filters).filter(([k, v]) => k !== 'searchQuery' && v !== '').length;

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-12 py-12">
      <div className="mb-16">
        <h1 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 mb-4">The Archive</h1>
        <p className="text-stone-500 font-serif italic text-lg border-l border-stone-300 pl-4">Discover the resonance your heart seeks.</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Filters - Redesigned to be more minimal/editorial */}
        <div className="w-full lg:w-80 shrink-0">
          <div className="sticky top-32">
            <div className="flex justify-between items-end mb-8 pb-4 border-b border-stone-200">
              <h2 className="font-mono text-xs tracking-widest uppercase text-stone-900">Filters</h2>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearFilters}
                  className="text-[10px] font-mono tracking-wider uppercase text-stone-500 hover:text-stone-900 transition-colors border-b border-transparent hover:border-stone-900"
                >
                  Clear ({activeFiltersCount})
                </button>
              )}
            </div>

            <div className="mb-8">
              <input
                type="text"
                placeholder="Search titles, authors..."
                className="w-full px-0 py-2 bg-transparent border-b border-stone-300 text-sm font-medium text-stone-900 focus:outline-none focus:border-stone-900 transition-colors placeholder:text-stone-400 placeholder:font-normal"
                value={filters.searchQuery}
                onChange={(e) => setFilters(prev => ({...prev, searchQuery: e.target.value}))}
              />
            </div>

            <div className="space-y-10 max-h-[65vh] overflow-y-auto pr-4 custom-scrollbar">
              {/* Dimension 1 */}
              <div id="filter-section-contentCategory" className="p-1">
                <h3 className="text-[11px] font-mono font-medium text-stone-400 uppercase tracking-[0.2em] mb-4">01 / Content</h3>
                <div className="flex flex-col gap-2">
                  {DIMENSIONS.contentCategory.map(item => (
                    <button
                      key={item}
                      onClick={() => handleFilterChange('contentCategory', item)}
                      className={`text-sm py-1 transition-all text-left group flex items-center gap-3 ${
                        filters.contentCategory === item
                          ? 'text-stone-900 font-medium'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full transition-colors ${filters.contentCategory === item ? 'bg-stone-900' : 'bg-transparent border border-stone-300 group-hover:border-stone-500'}`}></span>
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dimension 2 */}
              <div id="filter-section-timePeriod" className="p-1">
                <h3 className="text-[11px] font-mono font-medium text-stone-400 uppercase tracking-[0.2em] mb-4">02 / Era</h3>
                <div className="flex flex-col gap-2">
                  {DIMENSIONS.timePeriod.map(item => (
                    <button
                      key={item}
                      onClick={() => handleFilterChange('timePeriod', item)}
                      className={`text-sm py-1 transition-all text-left group flex items-center gap-3 ${
                        filters.timePeriod === item
                          ? 'text-stone-900 font-medium'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full transition-colors ${filters.timePeriod === item ? 'bg-stone-900' : 'bg-transparent border border-stone-300 group-hover:border-stone-500'}`}></span>
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dimension 3 */}
              <div id="filter-section-genre" className="p-1">
                <h3 className="text-[11px] font-mono font-medium text-stone-400 uppercase tracking-[0.2em] mb-4">03 / Genre</h3>
                <div className="flex flex-col gap-2">
                  {DIMENSIONS.genre.map(item => (
                    <button
                      key={item}
                      onClick={() => handleFilterChange('genre', item)}
                      className={`text-sm py-1 transition-all text-left group flex items-center gap-3 ${
                        filters.genre === item
                          ? 'text-stone-900 font-medium'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full transition-colors ${filters.genre === item ? 'bg-stone-900' : 'bg-transparent border border-stone-300 group-hover:border-stone-500'}`}></span>
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dimension 4 */}
              <div id="filter-section-region" className="p-1">
                <h3 className="text-[11px] font-mono font-medium text-stone-400 uppercase tracking-[0.2em] mb-4">Culture</h3>
                <div className="flex flex-col gap-2">
                  {DIMENSIONS.region.map(item => (
                    <button
                      key={item}
                      onClick={() => handleFilterChange('region', item)}
                      className={`text-sm py-1 transition-all text-left group flex items-center gap-3 ${
                        filters.region === item
                          ? 'text-stone-900 font-medium'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full transition-colors ${filters.region === item ? 'bg-stone-900' : 'bg-transparent border border-stone-300 group-hover:border-stone-500'}`}></span>
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Dimension 5 */}
              <div id="filter-section-coreTheme" className="p-1">
                <h3 className="text-[11px] font-mono font-medium text-stone-400 uppercase tracking-[0.2em] mb-4">04 / Theme</h3>
                <div className="flex flex-col gap-2">
                  {DIMENSIONS.coreTheme.map(item => (
                    <button
                      key={item}
                      onClick={() => handleFilterChange('coreTheme', item)}
                      className={`text-sm py-1 transition-all text-left group flex items-center gap-3 ${
                        filters.coreTheme === item
                          ? 'text-stone-900 font-medium'
                          : 'text-stone-500 hover:text-stone-900'
                      }`}
                    >
                      <span className={`w-1.5 h-1.5 rounded-full transition-colors ${filters.coreTheme === item ? 'bg-stone-900' : 'bg-transparent border border-stone-300 group-hover:border-stone-500'}`}></span>
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        <div className="flex-1">
          <div className="flex justify-between items-center mb-8 pb-4 border-b border-stone-200">
            <div className="text-stone-500 text-sm font-mono uppercase tracking-widest">
              Showing <span className="font-medium text-stone-900">{filteredBooks.length}</span> Results
            </div>
          </div>

          {filteredBooks.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-x-8 gap-y-12">
              {filteredBooks.map(book => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="text-center py-40 flex flex-col items-center">
              <div className="text-4xl font-serif text-stone-300 mb-6 italic">&</div>
              <h3 className="text-xl font-serif text-stone-900 mb-4">No matching titles found</h3>
              <p className="text-stone-500 mb-8 max-w-sm mx-auto">
                Adjust your filters or try a different search term to explore other works in the archive.
              </p>
              <button
                onClick={clearFilters}
                className="border-b border-stone-900 text-stone-900 pb-1 hover:text-stone-500 hover:border-stone-500 transition-colors text-xs font-mono uppercase tracking-widest"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function BooksPage() {
  return (
    <Suspense fallback={<div className="h-screen flex items-center justify-center text-stone-400 font-mono text-sm tracking-widest uppercase">Loading Archive...</div>}>
      <BooksContent />
    </Suspense>
  );
}