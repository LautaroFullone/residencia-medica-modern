import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ArticleList } from './pages/ArticleList';
import { ArticleDetail } from './pages/ArticleDetail';
import { CategoryList } from './pages/CategoryList';
import { CategoryDetail } from './pages/CategoryDetail';
import { AuthorList } from './pages/AuthorList';
import { AuthorDetail } from './pages/AuthorDetail';
import { About } from './pages/About';
import { Contact } from './pages/Contact';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/articulos" element={<ArticleList />} />
            <Route path="/articulos/:slug" element={<ArticleDetail />} />
            <Route path="/categorias" element={<CategoryList />} />
            <Route path="/categorias/:slug" element={<CategoryDetail />} />
            <Route path="/autores" element={<AuthorList />} />
            <Route path="/autores/:slug" element={<AuthorDetail />} />
            <Route path="/sobre" element={<About />} />
            <Route path="/contacto" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
