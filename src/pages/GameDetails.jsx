import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Gamepad2,
  Monitor,
  Calendar,
  CheckCircle2,
  Music,
  ExternalLink,
  Download,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { games } from '../data/games';
import { ProgressBar } from '../components/ProgressBar';
import { getAverageProgress } from '../utils/progress';

export default function GameDetails() {
  const { gameId } = useParams();
  const decodedId = decodeURIComponent(gameId || '');
  const game = games.find((g) => g.id === decodedId);

  const [lightboxIndex, setLightboxIndex] = useState(null);

  // Только заполненные скриншоты (если их 3 — выведется ровно 3)
  const screenshots = (game?.screenshots || []).filter(Boolean);

  // Общий список изображений для лайтбокса: сначала обложка (если есть), потом скриншоты
  const viewerImages = [
    ...(game?.cover ? [{ src: game.cover, alt: `Обложка — ${game.title}` }] : []),
    ...screenshots.map((src, i) => ({
      src,
      alt: `Скриншот ${i + 1} — ${game.title}`,
    })),
  ];

  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) =>
      prev === 0 ? viewerImages.length - 1 : prev - 1
    );
  };

  const showNext = () => {
    setLightboxIndex((prev) =>
      prev === viewerImages.length - 1 ? 0 : prev + 1
    );
  };

  useEffect(() => {
    if (lightboxIndex === null) return;

    const total = viewerImages.length;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowLeft' && total > 1) {
        setLightboxIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
      } else if (e.key === 'ArrowRight' && total > 1) {
        setLightboxIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, viewerImages.length]);

  if (!game) {
    return (
      <div className="space-y-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-white">Игра не найдена</h1>
        <Link
          to="/games"
          className="inline-flex items-center gap-2 rounded-xl bg-lab-accent px-5 py-2.5 text-sm font-semibold text-lab-bg"
        >
          <ArrowLeft size={16} />
          Вернуться к играм
        </Link>
      </div>
    );
  }

  const coverOffset = game.cover ? 1 : 0;
  const activeImage = lightboxIndex !== null ? viewerImages[lightboxIndex] : null;

  return (
    <div className="space-y-10 py-4">
      {/* Навигация назад */}
      <Link
        to="/games"
        className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-lab-accent"
      >
        <ArrowLeft size={16} />
        Все игры
      </Link>

      {/* Верхний блок: обложка + основная информация */}
      <section className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
        {/* Обложка */}
        <div
            onClick={() => game.cover && setLightboxIndex(0)}
            className={`group relative flex aspect-video w-full self-start items-center justify-center overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-lab-accent/20 via-lab-surface to-lab-amber/10 ${
                game.cover ? 'cursor-pointer' : ''
            }`}
        >
          {game.cover ? (
            <>
              <img
                src={game.cover}
                alt={game.title}
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              <div className="absolute right-4 top-4 rounded-lg bg-black/55 p-2 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 size={16} />
              </div>
            </>
          ) : (
            <Gamepad2 size={64} className="text-lab-accent/40" />
          )}
          <span className="absolute left-4 top-4 rounded-full bg-lab-bg/85 px-3 py-1 text-xs font-semibold text-lab-accent ring-1 ring-lab-accent/30">
            {game.status}
          </span>
        </div>

        {/* Инфо */}
        <div className="flex flex-col justify-between space-y-5">
          <div className="space-y-4">
            <div>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                {game.title}
              </h1>
              <div className="mt-2 flex flex-wrap gap-4 text-xs text-slate-400">
                <span>{game.genre}</span>
                <span className="flex items-center gap-1">
                  <Monitor size={14} /> {game.platform}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar size={14} /> {game.year}
                </span>
              </div>
            </div>

            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-300 sm:text-base">
              {game.fullDescription}
            </p>

            {game.features?.length > 0 && (
              <ul className="space-y-2 pt-1">
                {game.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 size={15} className="shrink-0 text-lab-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            )}

            {game.tags?.length > 0 && (
              <div className="flex flex-wrap gap-2 pt-1">
                {game.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            {game.links?.play && game.links.play !== '#' ? (
              <a
                href={game.links.play}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-lab-accent px-5 py-2.5 text-sm font-semibold text-lab-bg transition-colors hover:opacity-90"
              >
                <ExternalLink size={16} />
                Играть
              </a>
            ) : null}

            {game.links?.download ? (
              <a
                href={game.links.download}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                <Download size={16} />
                Скачать
              </a>
            ) : null}
          </div>
        </div>
      </section>

      {/* Скриншоты (выводятся ровно столько, сколько добавлено) */}
      {screenshots.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold text-white">Скриншоты</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {screenshots.map((src, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setLightboxIndex(index + coverOffset)}
                className="group relative flex aspect-video cursor-pointer items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-lab-surface transition-colors hover:border-lab-accent/40"
              >
                <img
                  src={src}
                  alt={`Скриншот ${index + 1} — ${game.title}`}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute right-3 top-3 rounded-lg bg-black/55 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
                  <Maximize2 size={15} />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Детальный прогресс + Музыка */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Детальный прогресс */}
        {game.progress && (
          <div className="space-y-4 rounded-2xl border border-white/10 bg-lab-surface p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-white">Прогресс разработки</h2>
              <span className="rounded-full bg-lab-accent/15 px-3 py-1 text-xs font-semibold text-lab-accent ring-1 ring-lab-accent/30">
                Общий: {getAverageProgress(game.progress)}%
              </span>
            </div>

            <div className="space-y-3">
              <ProgressBar label="Сюжет" value={game.progress.story} />
              <ProgressBar label="Визуал" value={game.progress.visuals} />
              <ProgressBar label="Геймплей" value={game.progress.gameplay} />
              <ProgressBar label="Программирование" value={game.progress.programming} />
            </div>
          </div>
        )}

        {/* Музыка (пока пусто) */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-lab-surface p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-white">
            <Music size={20} className="text-lab-accent" />
            Музыка
          </h2>
          <div className="my-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-lab-bg/50 px-4 py-10 text-center text-sm text-slate-400">
            Саундтрек скоро появится
          </div>
        </div>
      </section>

      {/* Полноэкранный просмотр обложки и скриншотов */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-4 top-4 z-20 rounded-full bg-white/10 p-2.5 text-slate-200 transition-colors hover:bg-white/20 hover:text-white"
            aria-label="Закрыть"
          >
            <X size={22} />
          </button>

          {viewerImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className="absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-slate-200 transition-colors hover:bg-white/20 hover:text-white sm:left-6"
                aria-label="Предыдущее изображение"
              >
                <ChevronLeft size={24} />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white/10 p-2.5 text-slate-200 transition-colors hover:bg-white/20 hover:text-white sm:right-6"
                aria-label="Следующее изображение"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div
            className="flex max-w-6xl flex-col items-center gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={activeImage.src}
              alt={activeImage.alt}
              className="max-h-[85vh] max-w-full rounded-2xl object-contain shadow-2xl"
            />
            <p className="text-xs text-slate-300">
              {activeImage.alt} ({lightboxIndex + 1} / {viewerImages.length})
            </p>
          </div>
        </div>
      )}
    </div>
  );
}