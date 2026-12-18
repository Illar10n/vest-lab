import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BookOpen, ArrowLeft, ChevronRight, Feather } from 'lucide-react';
import { books, bookStatuses } from '../data/books';
import { ProgressBar } from '../components/ProgressBar';
import { getAverageProgress } from '../utils/progress';

const statusBadgeStyle = {
  'Написание': 'bg-lab-accent/15 text-lab-accent ring-lab-accent/30',
  'Завершена': 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  'Черновик': 'bg-slate-500/20 text-slate-300 ring-slate-400/30',
};

export default function Books() {
  const location = useLocation();
  const [activeStatus, setActiveStatus] = useState('Все');
  const [selectedBook, setSelectedBook] = useState(() => {
    if (location.state?.bookId) {
      return books.find((b) => b.id === location.state.bookId) || null;
    }
    return null;
  });
  const [activeChapter, setActiveChapter] = useState(null);

  const filteredBooks =
    activeStatus === 'Все'
      ? books
      : books.filter((book) => book.status === activeStatus);

  // Режим чтения конкретной главы
  if (selectedBook && activeChapter) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 py-4">
        <button
          onClick={() => setActiveChapter(null)}
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-lab-accent"
        >
          <ArrowLeft size={16} />
          Назад к «{selectedBook.title}»
        </button>

        <article className="rounded-3xl border border-white/10 bg-lab-surface p-6 sm:p-10">
          <p className="text-xs font-medium uppercase tracking-wider text-lab-accent">
            {selectedBook.title}
          </p>
          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            {activeChapter.title}
          </h1>

          <div className="mt-8 space-y-4 whitespace-pre-line text-base leading-relaxed text-slate-200">
            {activeChapter.content}
          </div>
        </article>
      </div>
    );
  }

  // Страница выбранной книги
  if (selectedBook) {
    return (
      <div className="space-y-8 py-4">
        <button
          onClick={() => setSelectedBook(null)}
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-lab-accent"
        >
          <ArrowLeft size={16} />
          Все книги
        </button>

        <div className="grid gap-8 md:grid-cols-[240px_1fr]">
          {/* Обложка */}
          <div className="flex h-80 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-lab-accent/15 via-lab-surface to-lab-accent/10">
            {selectedBook.cover ? (
              <img
                src={selectedBook.cover}
                alt={selectedBook.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <BookOpen size={56} className="text-lab-accent/50" />
            )}
          </div>

          {/* Информация о книге */}
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${
                  statusBadgeStyle[selectedBook.status] || 'bg-white/10 text-white'
                }`}
              >
                {selectedBook.status}
              </span>
              <span className="text-xs text-slate-400">{selectedBook.genre}</span>
              <span className="text-xs text-slate-500">{selectedBook.year}</span>
            </div>

            <h1 className="text-3xl font-bold text-white sm:text-4xl">
              {selectedBook.title}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300">
              {selectedBook.synopsis}
            </p>

            <div className="flex flex-wrap gap-2">
              {selectedBook.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                >
                  #{tag}
                </span>
              ))}
            </div>
            {selectedBook.progress && (
              <div className="max-w-xl space-y-3 rounded-2xl border border-white/10 bg-lab-surface p-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-semibold text-white">Прогресс работы</h2>
                    <span className="text-xs font-semibold text-lab-accent">
                      Общий: {getAverageProgress(selectedBook.progress)}%
                    </span>
                  </div>
                <div className="space-y-3">
                  <ProgressBar label="Сюжет" value={selectedBook.progress.story} />
                  <ProgressBar label="Визуал" value={selectedBook.progress.visuals} />
                  <ProgressBar label="Написание" value={selectedBook.progress.writing} />
                </div>
              </div>
            )}
            {/* Список глав */}
            <div className="space-y-3 pt-4">
              <h2 className="text-lg font-semibold text-white">Главы</h2>
              <div className="space-y-2">
                {selectedBook.chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    onClick={() => setActiveChapter(chapter)}
                    className="flex w-full items-center justify-between rounded-xl border border-white/10 bg-lab-surface px-4 py-3 text-left text-sm text-slate-200 transition-colors hover:border-lab-accent/40 hover:text-white"
                  >
                    <span className="flex items-center gap-2.5">
                      <Feather size={15} className="text-lab-accent" />
                      {chapter.title}
                    </span>
                    <ChevronRight size={16} className="text-slate-500" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Каталог книг
  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Книги</h1>
          <p className="mt-2 text-sm text-slate-400">
            Авторские романы, циклы и истории в работе.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {bookStatuses.map((status) => (
            <button
              key={status}
              onClick={() => setActiveStatus(status)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeStatus === status
                  ? 'bg-lab-accent text-lab-bg'
                  : 'border border-white/10 bg-lab-surface text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filteredBooks.map((book) => (
          <article
            key={book.id}
            onClick={() => setSelectedBook(book)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-lab-surface transition-all hover:-translate-y-1 hover:border-lab-accent/40 sm:flex-row"
          >
            <div className="flex h-44 shrink-0 items-center justify-center bg-gradient-to-br from-lab-accent/15 via-lab-bg to-lab-accent/10 sm:h-auto sm:w-44">
              {book.cover ? (
                <img
                  src={book.cover}
                  alt={book.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <BookOpen
                  size={40}
                  className="text-slate-600 transition-colors group-hover:text-lab-accent"
                />
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <div className="mb-2 flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ring-1 ${
                    statusBadgeStyle[book.status] || 'bg-white/10 text-white'
                  }`}
                >
                  {book.status}
                </span>
                <span className="text-xs text-slate-500">{book.year}</span>
              </div>

              <h2 className="text-xl font-bold text-white transition-colors group-hover:text-lab-accent">
                {book.title}
              </h2>
              <p className="mt-1 text-xs text-slate-400">{book.genre}</p>

              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300">
                {book.shortDescription}
              </p>
              {book.progress && (
                <div className="mt-4">
                  <ProgressBar
                    label="Готовность"
                    value={getAverageProgress(book.progress)}
                    size="sm"
                  />
                </div>
              )}
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                <span className="text-slate-400">
                  Глав: {book.chapters.length}
                </span>
                <span className="font-semibold text-lab-accent">
                  Открыть книгу →
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}