import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, ArrowRight, Bell } from 'lucide-react';
import { newsItems, newsTypes } from '../data/news';

export default function News() {
  const [activeType, setActiveType] = useState('Все');

  const filteredNews =
    activeType === 'Все'
      ? newsItems
      : newsItems.filter((item) => item.type === activeType);

  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="flex items-center gap-2.5 text-3xl font-bold text-white">
            <Bell size={26} className="text-lab-accent" />
            Новости
          </h1>
          <p className="mt-2 text-sm text-slate-400">
            Короткая лента обновлений, релизов и изменений в лаборатории.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {newsTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeType === type
                  ? 'bg-lab-accent text-lab-bg'
                  : 'border border-white/10 bg-lab-surface text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Лента обновлений */}
      <div className="space-y-4">
        {filteredNews.map((item) => (
          <article
            key={item.id}
            className="rounded-2xl border border-white/10 bg-lab-surface p-5 transition-colors hover:border-lab-accent/40 sm:p-6"
          >
            <div className="flex flex-wrap items-center gap-3 text-xs">
              <span className="rounded-full bg-lab-accent/15 px-2.5 py-0.5 font-semibold text-lab-accent ring-1 ring-lab-accent/30">
                {item.type}
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <Calendar size={13} />
                {item.date}
              </span>
            </div>

            <h2 className="mt-3 text-lg font-bold text-white sm:text-xl">
              {item.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {item.description}
            </p>

            {item.link && (
              <Link
                to={item.link}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-lab-accent hover:underline"
              >
                {item.linkLabel || 'Открыть'}
                <ArrowRight size={15} />
              </Link>
            )}
          </article>
        ))}

        {filteredNews.length === 0 && (
          <div className="rounded-2xl border border-white/10 bg-lab-surface p-8 text-center text-sm text-slate-400">
            В этой категории пока нет новостей.
          </div>
        )}
      </div>
    </div>
  );
}