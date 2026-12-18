import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FlaskConical, Menu, X } from 'lucide-react';

const navLinks = [
  { to: '/', label: 'Главная' },
  { to: '/news', label: 'Новости' },
  { to: '/roadmap', label: 'В работе' },
  { to: '/blog', label: 'Блог' },
  { to: '/about', label: 'О проекте' },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
      isActive
        ? 'bg-lab-accent/15 text-lab-accent'
        : 'text-slate-300 hover:text-white hover:bg-white/5'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-lab-bg/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Логотип */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-lab-accent/15 text-lab-accent ring-1 ring-lab-accent/30 transition-transform group-hover:scale-105">
            <FlaskConical size={20} />
          </div>
          <span className="text-lg font-bold tracking-wide text-white">
            Vest<span className="text-lab-accent">-Lab</span>
          </span>
        </Link>

        {/* Десктоп-навигация */}
        <nav className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Кнопка мобильного меню */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden rounded-lg p-2 text-slate-300 hover:bg-white/5 hover:text-white"
          aria-label="Открыть меню"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Мобильное меню */}
      {menuOpen && (
        <nav className="md:hidden border-t border-white/10 bg-lab-surface px-4 py-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={linkClass}
              end={link.to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}