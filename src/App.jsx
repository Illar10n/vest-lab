import { useEffect } from 'react';
import { HashRouter, Routes, Route, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Games from './pages/Games';
import Books from './pages/Books';
import Gallery from './pages/Gallery';
import Blog from './pages/Blog';
import About from './pages/About';
import News from './pages/News';
import Roadmap from './pages/Roadmap';
import GameDetails from './pages/GameDetails';

const themeMap = {
  '/games': 'games',
  '/books': 'books',
  '/gallery': 'gallery',
};

function AppLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    const theme = pathname.startsWith('/games')
      ? 'games'
      : themeMap[pathname] || '';
    if (theme) {
      document.documentElement.setAttribute('data-theme', theme);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-lab-bg text-slate-200">
      <Header />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/games" element={<Games />} />
          <Route path="/games/:gameId" element={<GameDetails />} />
          <Route path="/books" element={<Books />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/news" element={<News />} />
          <Route path="/roadmap" element={<Roadmap />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <HashRouter>
      <AppLayout />
    </HashRouter>
  );
}