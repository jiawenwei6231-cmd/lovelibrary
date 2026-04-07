import Link from 'next/link';
import Image from 'next/image';
import { Book } from '@/lib/books';

export default function BookCard({ book }: { book: Book }) {
  return (
    <Link href={`/books/${book.id}`} className="group block">
      <div className="bg-white rounded-xl overflow-hidden border border-stone-100 hover:border-rose-200 hover:shadow-lg transition-all duration-300">
        <div className="relative h-56 bg-stone-50 overflow-hidden">
          <Image
            src={book.cover}
            alt={book.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          <div className="absolute top-2 right-2">
            <span className="text-xs bg-rose-50 text-rose-600 px-2 py-1 rounded-full border border-rose-200">
              {book.category}
            </span>
          </div>
        </div>
        <div className="p-4">
          <h3 className="font-medium text-stone-800 text-sm leading-snug mb-1 line-clamp-2 group-hover:text-rose-700 transition-colors">
            {book.title}
          </h3>
          <p className="text-xs text-stone-400 mb-3">{book.author}</p>
          <div className="flex flex-wrap gap-1">
            {book.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-xs bg-stone-50 text-stone-500 px-1.5 py-0.5 rounded">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
