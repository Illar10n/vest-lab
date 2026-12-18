import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ExternalLink,
  Download,
  Gamepad2,
  Monitor,
  Calendar,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';
import { ProgressBar } from './ProgressBar';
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
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-lab-surface shadow-2xl"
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
        <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden bg-gradient-to-br from-lab-accent/20 via-lab-bg to-lab-amber/15">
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

          {/* Только общий прогресс-бар */}
          {game.progress && (
            <div className="rounded-2xl border border-white/10 bg-lab-bg/60 p-4">
              <ProgressBar
                label="Общая готовность"
                value={getAverageProgress(game.progress)}
              />
            </div>
          )}

          {/* Кнопки действий */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to={`/games/${encodeURIComponent(game.id)}`}
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-xl bg-lab-accent px-5 py-2.5 text-sm font-semibold text-lab-bg transition-colors hover:opacity-90"
            >
              Подробности
              <ArrowRight size={16} />
            </Link>

            {game.links.play && game.links.play !== '#' ? (
              <a
                href={game.links.play}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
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
          </div>
        </div>
      </div>
    </div>
  );
}