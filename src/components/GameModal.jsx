import { useEffect } from 'react';
import { X, ExternalLink, Download, Gamepad2, Monitor, Calendar, CheckCircle2 } from 'lucide-react';
import { ProgressBar } from '../components/ProgressBar';
import { getAverageProgress } from '../utils/progress';

export default function GameModal({ game, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/15 bg-lab-surface shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Кнопка закрытия */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/50 p-2 text-slate-300 transition-colors hover:bg-black/80 hover:text-white"
          aria-label="Закрыть"
        >
          <X size={20} />
        </button>

        {/* Обложка / заглушка */}
        <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-lab-accent/20 via-lab-bg to-lab-amber/15">
          {game.cover ? (
            <img src={game.cover} alt={game.title} className="h-full w-full object-cover" />
          ) : (
            <Gamepad2 size={56} className="text-lab-accent/40" />
          )}
          <span className="absolute bottom-3 left-6 rounded-full bg-lab-bg/85 px-3 py-1 text-xs font-semibold text-lab-accent ring-1 ring-lab-accent/30">
            {game.status}
          </span>
        </div>

        {/* Контент */}
        <div className="space-y-5 p-6 sm:p-8">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{game.title}</h2>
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

          <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
            {game.fullDescription}
          </p>

          {game.features?.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-white">Особенности:</h3>
              <ul className="space-y-1.5">
                {game.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-300">
                    <CheckCircle2 size={15} className="shrink-0 text-lab-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {game.progress && (
            <div className="space-y-3 rounded-2xl border border-white/10 bg-lab-bg/60 p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-white">Прогресс разработки</h3>
                <span className="text-xs font-semibold text-lab-accent">
                  Общий: {getAverageProgress(game.progress)}%
                </span>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <ProgressBar label="Сюжет" value={game.progress.story} />
                <ProgressBar label="Визуал" value={game.progress.visuals} />
                <ProgressBar label="Геймплей" value={game.progress.gameplay} />
                <ProgressBar label="Программирование" value={game.progress.programming} />
              </div>
            </div>
          )}
          {/* Кнопки действий */}
          <div className="flex flex-wrap gap-3 pt-2">
            {game.links.play ? (
              <a
                href={game.links.play}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-lab-accent px-5 py-2.5 text-sm font-semibold text-lab-bg transition-colors hover:bg-teal-300"
              >
                <ExternalLink size={16} />
                Играть
              </a>
            ) : null}

            {game.links.download ? (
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

            {!game.links.play && !game.links.download && (
              <span className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-slate-400">
                Ссылки скоро появятся
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}