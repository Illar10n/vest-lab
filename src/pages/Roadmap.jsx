import { Link } from 'react-router-dom';
import { Wrench, ArrowUpRight } from 'lucide-react';
import { roadmapColumns } from '../data/roadmap';
import { books } from '../data/books';
import { games } from '../data/games';
import { ProgressBar } from '../components/ProgressBar';
import { getAverageProgress } from '../utils/progress';

const columnStyles = {
  'in-progress': {
    borderHover: 'hover:border-lab-accent/40',
    titleHover: 'group-hover:text-lab-accent',
    iconHover: 'group-hover:text-lab-accent',
    bar: 'bg-lab-accent',
  },
  planned: {
    borderHover: 'hover:border-lab-amber/40',
    titleHover: 'group-hover:text-lab-amber',
    iconHover: 'group-hover:text-lab-amber',
    bar: 'bg-lab-amber',
  },
  ideas: {
    borderHover: 'hover:border-slate-300/40',
    titleHover: 'group-hover:text-slate-200',
    iconHover: 'group-hover:text-slate-200',
    bar: 'bg-slate-300',
  },
};

function getItemProgress(item) {
  if (item.state?.bookId) {
    const book = books.find((b) => b.id === item.state.bookId);
    if (book?.progress) return getAverageProgress(book.progress);
  }

  if (item.state?.gameId) {
    const game = games.find((g) => g.id === item.state.gameId);
    if (game?.progress) return getAverageProgress(game.progress);
  }

  return typeof item.progress === 'number' ? item.progress : null;
}

export default function Roadmap() {
  return (
    <div className="space-y-8 py-4">
      <div>
        <h1 className="flex items-center gap-2.5 text-3xl font-bold text-white">
          <Wrench size={26} className="text-lab-accent" />
          В работе
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Чем сейчас занята лаборатория, что готовится к выходу и какие идеи ждут своей очереди.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {roadmapColumns.map((column) => {
          const styles = columnStyles[column.id] || columnStyles['in-progress'];

          return (
            <section
              key={column.id}
              className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-lab-surface p-5"
            >
              <h2 className={`text-lg font-bold ${column.accent}`}>
                {column.title}
              </h2>

              <div className="space-y-3">
                {column.items.map((item) => {
                  const progressValue = getItemProgress(item);

                  const cardContent = (
                    <>
                      <div className="flex items-start justify-between gap-2">
                        <h3
                          className={`text-sm font-semibold text-white transition-colors ${styles.titleHover}`}
                        >
                          {item.title}
                        </h3>
                        <div className="flex shrink-0 items-center gap-1.5">
                          <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-slate-300">
                            {item.category}
                          </span>
                          {item.to && (
                            <ArrowUpRight
                              size={14}
                              className={`text-slate-500 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${styles.iconHover}`}
                            />
                          )}
                        </div>
                      </div>

                      <p className="mt-2 text-xs leading-relaxed text-slate-400">
                        {item.note}
                      </p>

                      {progressValue !== null && (
                        <div className="mt-3">
                          <ProgressBar
                            label="Готовность"
                            value={progressValue}
                            barClassName={styles.bar}
                            size="sm"
                          />
                        </div>
                      )}
                    </>
                  );

                  return item.to ? (
                    <Link
                      key={item.title}
                      to={item.to}
                      state={item.state}
                      className={`group block rounded-xl border border-white/10 bg-lab-bg/70 p-4 transition-all hover:-translate-y-0.5 hover:bg-lab-bg ${styles.borderHover}`}
                    >
                      {cardContent}
                    </Link>
                  ) : (
                    <div
                      key={item.title}
                      className="rounded-xl border border-white/10 bg-lab-bg/70 p-4"
                    >
                      {cardContent}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}