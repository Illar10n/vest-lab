import { FlaskConical } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-lab-surface/50 mt-auto">
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-4 py-6 sm:px-6 text-sm text-slate-400">
        <Link to="/" className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors">
          <FlaskConical size={16} className="text-lab-accent" />
          <span className="font-semibold">Vest-Lab</span>
        </Link>

        <p>© {year} Vest-Lab. Игры, комиксы, арты и эксперименты.</p>
      </div>
    </footer>
  );
}