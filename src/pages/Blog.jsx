import { useState } from 'react';
import { ArrowLeft, Calendar, Clock, FileText } from 'lucide-react';
import { posts, blogCategories } from '../data/blog';

export default function Blog() {
  const [activeCategory, setActiveCategory] = useState('Все');
  const [selectedPost, setSelectedPost] = useState(null);

  const filteredPosts =
    activeCategory === 'Все'
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  // Режим чтения статьи
  if (selectedPost) {
    return (
      <div className="mx-auto max-w-3xl space-y-6 py-4">
        <button
          onClick={() => setSelectedPost(null)}
          className="inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-lab-accent"
        >
          <ArrowLeft size={16} />
          Назад к статьям
        </button>

        <article className="rounded-3xl border border-white/10 bg-lab-surface p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="rounded-full bg-lab-accent/15 px-3 py-1 font-semibold text-lab-accent ring-1 ring-lab-accent/30">
              {selectedPost.category}
            </span>
            <span className="flex items-center gap-1">
              <Calendar size={14} /> {selectedPost.date}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} /> {selectedPost.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-2xl font-bold leading-snug text-white sm:text-3xl">
            {selectedPost.title}
          </h1>

          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-200">
            {selectedPost.content.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {selectedPost.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-lg bg-white/5 px-2.5 py-1 text-xs text-slate-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </article>
      </div>
    );
  }

  // Лента статей
  return (
    <div className="space-y-8 py-4">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white">Блог</h1>
          <p className="mt-2 text-sm text-slate-400">
            Полезные статьи, девлоги, заметки о разработке и писательстве.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {blogCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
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

      <div className="grid gap-5 md:grid-cols-2">
        {filteredPosts.map((post) => (
          <article
            key={post.id}
            onClick={() => setSelectedPost(post)}
            className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-lab-surface p-6 transition-all hover:-translate-y-1 hover:border-lab-accent/40"
          >
            <div>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-lab-accent/15 px-2.5 py-0.5 font-semibold text-lab-accent ring-1 ring-lab-accent/30">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-slate-500">
                  <Clock size={13} /> {post.readTime}
                </span>
              </div>

              <h2 className="text-xl font-bold text-white transition-colors group-hover:text-lab-accent">
                {post.title}
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {post.excerpt}
              </p>
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
              <span className="flex items-center gap-1.5 text-slate-500">
                <Calendar size={13} /> {post.date}
              </span>
              <span className="inline-flex items-center gap-1 font-semibold text-lab-accent">
                <FileText size={14} /> Читать →
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}