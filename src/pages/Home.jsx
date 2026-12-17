import { Link } from 'react-router-dom';
import { ArrowRight, Gamepad2, BookOpen, Palette, Sparkles } from 'lucide-react';
import { featuredWorks, hubSections } from '../data/featured';

const iconMap = {
  Gamepad2,
  BookOpen,
  Palette,
};

export default function Home() {
  return (
    <div className="space-y-16 py-4">
      {/* Hero-секция (Визитка) */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-lab-surface px-6 py-16 sm:px-12 sm:py-20">
        {/* Декоративное свечение на фоне */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-lab-accent/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-lab-amber/10 blur-3xl" />

        <div className="relative z-10 max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-lab-accent/30 bg-lab-accent/10 px-3 py-1 text-xs font-medium text-lab-accent">
            <Sparkles size={14} />
          <span>От игрока — игрокам. От читателя — читателям.</span>
        </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
            Добро пожаловать в <span className="text-lab-accent">Vest-Lab</span>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-300 sm:text-lg">
            Личный архив и мастерская: здесь собираются авторские игры, главы комиксов,
            концепт-арты и творческие эксперименты.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/games"
              className="inline-flex items-center gap-2 rounded-xl bg-lab-accent px-5 py-3 text-sm font-semibold text-lab-bg transition-transform hover:scale-[1.02] hover:bg-teal-300"
            >
              Смотреть проекты
              <ArrowRight size={16} />
            </Link>

            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              О проекте
            </Link>
          </div>
        </div>
      </section>

      {/* Направления (Игры / Книги) */}
      <section className="space-y-6">
        <h2 className="text-2xl font-bold text-white">Разделы лаборатории</h2>

        <div className="grid gap-4 sm:grid-cols-3">
          {hubSections.map((section) => {
            const Icon = iconMap[section.icon];
            return (
              <Link
                key={section.to}
                to={section.to}
                className="group rounded-2xl border border-white/10 bg-lab-surface p-6 transition-all hover:-translate-y-1 hover:border-lab-accent/40 hover:bg-lab-surface/80"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-lab-accent/10 text-lab-accent ring-1 ring-lab-accent/20 transition-colors group-hover:bg-lab-accent group-hover:text-lab-bg">
                  <Icon size={22} />
                </div>
                <h3 className="flex items-center justify-between text-lg font-semibold text-white">
                  {section.title}
                  <ArrowRight
                    size={16}
                    className="text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-lab-accent"
                  />
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {section.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Свежие релизы */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-white">Избранные работы</h2>
          <span className="text-sm text-slate-400">Последние обновления</span>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {featuredWorks.map((item) => (
            <Link
              key={item.id}
              to={item.to}
              className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-lab-surface p-6 transition-all hover:border-white/25"
            >
              <div>
                <div className="mb-4 flex items-center justify-between text-xs font-medium">
                  <span
                    className={
                      item.accent === 'amber' ? 'text-lab-amber' : 'text-lab-accent'
                    }
                  >
                    {item.category}
                  </span>
                  <span className="rounded-md bg-white/5 px-2 py-1 text-slate-300">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white transition-colors group-hover:text-lab-accent">
                  {item.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-1.5 text-sm font-medium text-slate-300 group-hover:text-white">
                Открыть
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}