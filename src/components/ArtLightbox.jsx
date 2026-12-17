import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Palette } from 'lucide-react';

export default function ArtLightbox({ artwork, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!artwork) return;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [artwork, onClose, onPrev, onNext]);

  if (!artwork) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      {/* Кнопка закрытия */}
      <button
        onClick={onClose}
        className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-2.5 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
        aria-label="Закрыть"
      >
        <X size={22} />
      </button>

      {/* Стрелка влево */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-slate-200 transition-colors hover:bg-white/20 hover:text-white sm:left-6"
        aria-label="Предыдущий арт"
      >
        <ChevronLeft size={24} />
      </button>

      {/* Стрелка вправо */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-slate-200 transition-colors hover:bg-white/20 hover:text-white sm:right-6"
        aria-label="Следующий арт"
      >
        <ChevronRight size={24} />
      </button>

      {/* Карточка просмотра */}
      <div
        className="flex w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-lab-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex max-h-[65vh] min-h-[280px] items-center justify-center bg-lab-bg">
          {artwork.image ? (
            <img
              src={artwork.image}
              alt={artwork.title}
              className="max-h-[65vh] w-auto object-contain"
            />
          ) : (
            <div className="flex flex-col items-center gap-3 text-slate-500">
              <Palette size={56} className="text-lab-accent/40" />
              <span className="text-sm">Изображение скоро будет добавлено</span>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-3 p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="font-semibold text-lab-accent">{artwork.category}</span>
              <span>•</span>
              <span>{artwork.year}</span>
            </div>
            <h2 className="mt-1 text-xl font-bold text-white">{artwork.title}</h2>
            <p className="mt-1 text-sm text-slate-300">{artwork.description}</p>
          </div>

          <div className="flex flex-wrap gap-1.5 sm:justify-end">
            {artwork.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}