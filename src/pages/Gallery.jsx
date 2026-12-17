import { useState } from 'react';
import { Palette, Maximize2 } from 'lucide-react';
import { artworks, artCategories } from '../data/gallery';
import ArtLightbox from '../components/ArtLightbox';

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('Все');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const filteredArtworks =
    activeCategory === 'Все'
      ? artworks
      : artworks.filter((art) => art.category === activeCategory);

  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setSelectedIndex(null);
  };

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? filteredArtworks.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === filteredArtworks.length - 1 ? 0 : prev + 1
    );
  };

  const selectedArtwork =
    selectedIndex !== null ? filteredArtworks[selectedIndex] : null;

  return (
    <div className="space-y-8 py-4">
      {/* Заголовок и фильтры */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Галерея артов</h1>
          <p className="mt-2 text-sm text-slate-400">
            Иллюстрации, концепты персонажей, локации и скетчи.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {artCategories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors ${
                activeCategory === category
                  ? 'bg-lab-accent text-lab-bg'
                  : 'border border-white/10 bg-lab-surface text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Сетка артов */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredArtworks.map((art, index) => (
          <article
            key={art.id}
            onClick={() => setSelectedIndex(index)}
            className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/10 bg-lab-surface transition-all hover:-translate-y-1 hover:border-lab-accent/40"
          >
            {/* Превью */}
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden bg-gradient-to-br from-lab-accent/15 via-lab-bg to-lab-amber/10">
              {art.image ? (
                <img
                  src={art.image}
                  alt={art.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <Palette
                  size={44}
                  className="text-slate-600 transition-colors group-hover:text-lab-accent"
                />
              )}

              {/* Иконка увеличения при наведении */}
              <div className="absolute right-3 top-3 rounded-lg bg-black/50 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100">
                <Maximize2 size={15} />
              </div>

              <span className="absolute bottom-3 left-3 rounded-full bg-lab-bg/85 px-2.5 py-0.5 text-[11px] font-semibold text-lab-accent ring-1 ring-lab-accent/30">
                {art.category}
              </span>
            </div>

            {/* Подпись */}
            <div className="p-4">
              <div className="flex items-center justify-between gap-2">
                <h2 className="truncate text-base font-bold text-white transition-colors group-hover:text-lab-accent">
                  {art.title}
                </h2>
                <span className="shrink-0 text-xs text-slate-500">{art.year}</span>
              </div>
              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-400">
                {art.description}
              </p>
            </div>
          </article>
        ))}
      </div>

      {/* Лайтбокс */}
      <ArtLightbox
        artwork={selectedArtwork}
        onClose={() => setSelectedIndex(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}