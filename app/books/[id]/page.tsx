import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getBookById, books } from '@/lib/books';
import { booksLinks } from '@/src/data/booksLinks';

export async function generateStaticParams() {
  return books.map((book) => ({
    id: book.id.toString(),
  }));
}

export default async function BookDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const book = getBookById(parseInt(resolvedParams.id));

  if (!book) {
    notFound();
  }

  const bookLinks = booksLinks[book.title as keyof typeof booksLinks];

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center text-sm text-stone-500 mb-10">
        <Link href="/" className="hover:text-rose-600">首页</Link>
        <span className="mx-2">/</span>
        <Link href="/books" className="hover:text-rose-600">书目</Link>
        <span className="mx-2">/</span>
        <Link href={`/books?category=${book.category}`} className="hover:text-rose-600">{book.category}</Link>
        <span className="mx-2">/</span>
        <span className="text-stone-800 line-clamp-1">{book.title}</span>
      </div>

      <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-stone-100 mb-12">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Cover */}
          <div className="w-full md:w-1/3 shrink-0">
            <div className="relative aspect-[3/4] rounded-lg overflow-hidden shadow-md">
              <Image
                src={book.cover}
                alt={book.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="mb-2">
              <span className="inline-block bg-rose-50 text-rose-600 text-sm px-3 py-1 rounded-full border border-rose-100 mb-4">
                {book.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 mb-4">
              {book.title}
            </h1>
            <p className="text-xl text-stone-600 mb-8 font-medium">{book.author}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 gap-x-8 text-sm mb-8 bg-stone-50 p-6 rounded-xl">
              <div><span className="text-stone-500 w-20 inline-block">出版社：</span><span className="text-stone-800">{book.publisher}</span></div>
              <div><span className="text-stone-500 w-20 inline-block">出版时间：</span><span className="text-stone-800">{book.year}</span></div>
              <div><span className="text-stone-500 w-20 inline-block">ISBN：</span><span className="text-stone-800">{book.isbn}</span></div>
              <div><span className="text-stone-500 w-20 inline-block">分类号：</span><span className="text-stone-800 font-mono bg-stone-200 px-1.5 py-0.5 rounded">{book.classification}</span></div>
              <div><span className="text-stone-500 w-20 inline-block">内容时间：</span><span className="text-stone-800">{book.period}</span></div>
            </div>

            <div className="mb-8">
              <h3 className="text-lg font-serif font-bold text-stone-900 mb-3 flex items-center">
                <span className="w-1 h-5 bg-rose-500 rounded-full mr-2"></span>
                内容简介
              </h3>
              <p className="text-stone-600 leading-relaxed text-justify">
                {book.description}
              </p>
            </div>

            {/* Action Buttons */}
            {bookLinks && (bookLinks.readUrl || bookLinks.doubanUrl) && (
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                {bookLinks.readUrl && (
                  <a
                    href={bookLinks.readUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-[#ff4d6d] text-white px-[32px] py-[12px] rounded-lg font-medium transition-all duration-300 hover:bg-[#e6395b] hover:-translate-y-0.5"
                  >
                    立即阅读
                  </a>
                )}
                {bookLinks.doubanUrl && (
                  <a
                    href={bookLinks.doubanUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-white text-[#ff4d6d] border border-[#ff4d6d] px-[32px] py-[12px] rounded-lg font-medium transition-all duration-300 hover:bg-rose-50 hover:-translate-y-0.5"
                  >
                    查看豆瓣
                  </a>
                )}
              </div>
            )}

            <div>
              <h3 className="text-sm font-medium text-stone-500 mb-3">相关标签</h3>
              <div className="flex flex-wrap gap-2">
                {book.tags.map(tag => (
                  <span key={tag} className="bg-white border border-stone-200 text-stone-600 text-sm px-3 py-1 rounded-full shadow-sm">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
