import { useState } from 'react';
import {
  FlaskConical,
  Code2,
  BookOpen,
  Gamepad2,
  Send,
  Mail,
  CheckCircle2,
  Sparkles,
  Star,
  Heart,
} from 'lucide-react';

const directions = [
  {
    icon: Gamepad2,
    title: 'Игры и прототипы',
    text: 'Небольшие инди-проекты, механики и эксперименты — от первых набросков до готовых сборок.',
  },
  {
    icon: BookOpen,
    title: 'Книги и миры',
    text: 'Авторские истории, продуманный лор, хроники эпох и драматические сюжеты в работе.',
  },
  {
    icon: Code2,
    title: 'Разработка и инструменты',
    text: 'Веб-приложения, полезные скрипты и заметки из практики, которые собираются в блоге.',
  },
];

const contacts = [
  {
    label: 'Boosty',
    value: 'Поддержать подпиской',
    href: 'https://boosty.to/vest_lab/donate',
    icon: Star,
  },
  {
    label: 'Донаты',
    value: 'Поддержать развитие проектов',
    href: 'https://www.donationalerts.com/r/dark_vest',
    icon: Heart,
  },
  {
    label: 'Email',
    value: 'vest.sami@mail.ru',
    href: 'mailto:vest.sami@mail.ru',
    icon: Mail,
  },
];

export default function About() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;
    setSent(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="space-y-12 py-4">
      {/* Шапка-визитка */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-lab-surface p-6 sm:p-10">
        <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lab-accent/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-lab-accent/30 bg-lab-accent/10 px-3 py-1 text-xs font-medium text-lab-accent">
            <FlaskConical size={14} />
            <span>О проекте Vest-Lab</span>
          </div>

          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Личное пространство для идей, кода и историй
          </h1>

          <p className="text-base leading-relaxed text-slate-300">
            <span className="font-semibold text-white">Vest-Lab</span> — это творческая
            лаборатория и цифровой архив. Здесь нет привязки к одному формату: рядом
            живут игровые прототипы, главы будущих книг, концепт-арты и полезные заметки
            о разработке.
          </p>
        </div>
      </section>

      {/* Чем наполнена лаборатория */}
      <section className="space-y-5">
        <h2 className="flex items-center gap-2 text-2xl font-bold text-white">
          <Sparkles size={20} className="text-lab-amber" />
          Направления
        </h2>

        <div className="grid gap-5 md:grid-cols-3">
          {directions.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-white/10 bg-lab-surface p-6"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-lab-accent/10 text-lab-accent ring-1 ring-lab-accent/20">
                  <Icon size={20} />
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.text}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Контакты, поддержка и форма обратной связи */}
      <section className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        {/* Контакты и поддержка */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-white">Поддержать и связаться</h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Если нравятся проекты Vest-Lab — можешь поддержать развитие лаборатории
            А для вопросов, идей и отзывов всегда открыта почта и форма справа.
          </p>

          <div className="space-y-3 pt-2">
            {contacts.map((contact) => {
              const Icon = contact.icon;
              return (
                <a
                  key={contact.label}
                  href={contact.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-lab-surface px-5 py-4 transition-all hover:border-lab-accent/40"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-slate-300 transition-colors group-hover:bg-lab-accent/15 group-hover:text-lab-accent">
                      <Icon size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">{contact.label}</p>
                      <p className="text-sm font-semibold text-white group-hover:text-lab-accent">
                        {contact.value}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-lab-accent">
                    →
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Форма */}
        <div className="rounded-3xl border border-white/10 bg-lab-surface p-6 sm:p-8">
          <h3 className="text-xl font-bold text-white">Написать сообщение</h3>
          <p className="mt-1 text-xs text-slate-400">
            Пока работает в демо-режиме.
          </p>

          {sent ? (
            <div className="mt-6 flex flex-col items-center gap-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
              <CheckCircle2 size={32} className="text-emerald-400" />
              <p className="text-base font-semibold text-white">
                Сообщение зафиксировано!
              </p>
              <p className="text-sm text-slate-300">
                Позже сюда можно подключить Telegram-бота или почтовый сервис.
              </p>
              <button
                onClick={() => setSent(false)}
                className="mt-2 rounded-xl bg-white/10 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20"
              >
                Отправить ещё
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-300">Имя *</span>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Как к тебе обращаться"
                    className="w-full rounded-xl border border-white/10 bg-lab-bg px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-lab-accent"
                  />
                </label>

                <label className="block space-y-1.5">
                  <span className="text-xs font-medium text-slate-300">Email / Telegram</span>
                  <input
                    type="text"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="Куда ответить"
                    className="w-full rounded-xl border border-white/10 bg-lab-bg px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-lab-accent"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-300">Сообщение *</span>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Напиши свой вопрос, идею или отзыв..."
                  className="w-full resize-none rounded-xl border border-white/10 bg-lab-bg px-4 py-2.5 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-lab-accent"
                />
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-lab-accent px-5 py-3 text-sm font-semibold text-lab-bg transition-colors hover:bg-teal-300 sm:w-auto"
              >
                <Send size={16} />
                Отправить
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}