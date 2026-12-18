import { useState } from 'react';
import { Gamepad2, ArrowUpRight } from 'lucide-react';
import { games, gameStatuses } from '../data/games';
import GameModal from '../components/GameModal';
import { ProgressBar } from '../components/ProgressBar';
import { getAverageProgress } from '../utils/progress';

const statusBadgeStyle = {
  'Релиз': 'bg-emerald-500/15 text-emerald-300 ring-emerald-500/30',
  'Демо': 'bg-lab-amber/15 text-lab-amber ring-lab-amber/30',
  'В разработке': 'bg-lab-accent/15 text-lab-accent ring-lab-accent/30',
};

export default function Games() {
  const [activeStatus, setActiveStatus] = useState('Все');
  const [selectedGame, setSelectedGame] = useState(null);

  const filteredGames =
    activeStatus === 'Все'
      ? games
      : games.filter((game) => game.status === activeStatus);

  return (
    <div className="space-y-8 py-4">
      {/* Заголовок и фильтры */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Игры</h1>
          <p className="mt-2 text-sm text-slate-400">
            Прототипы, демки и готовые проекты лаборатории.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {gameStatuses.map((status) => (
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

      {/* Сетка карточек */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredGames.map((game) => (
          <article
            key={game.id}
            onClick={() => setSelectedGame(game)}
            className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-lab-surface transition-all hover:-translate-y-1 hover:border-lab-accent/40"
          >
            {/* Превью */}
            <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-lab-accent/15 via-lab-bg to-lab-amber/10">
              {game.cover ? (
                <img
                  src={game.cover}
                  alt={game.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <Gamepad2
                  size={44}
                  className="text-slate-600 transition-colors group-hover:text-lab-accent"
                />
              )}
              <span
                className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold ring-1 ${
                  statusBadgeStyle[game.status] || 'bg-white/10 text-white'
                }`}
              >
                {game.status}
              </span>
            </div>

            {/* Описание */}
            <div className="flex flex-1 flex-col p-5">
              <div className="mb-1 flex items-center justify-between gap-2">
                <span className="text-xs text-slate-400">{game.genre}</span>
                <span className="text-xs text-slate-500">{game.year}</span>
              </div>

              <h2 className="text-lg font-bold text-white transition-colors group-hover:text-lab-accent">
                {game.title}
              </h2>

              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">
                {game.shortDescription}
              </p>
              {game.progress && (
                <div className="mt-4">
                  <ProgressBar
                    label="Готовность"
                    value={getAverageProgress(game.progress)}
                    size="sm"
                  />
                </div>
              )}
              <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
                <span className="text-slate-400">{game.platform}</span>
                <span className="inline-flex items-center gap-1 font-semibold text-lab-accent">
                  Подробнее <ArrowUpRight size={14} />
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Модальное окно */}
      <GameModal game={selectedGame} onClose={() => setSelectedGame(null)} />
    </div>
  );
}