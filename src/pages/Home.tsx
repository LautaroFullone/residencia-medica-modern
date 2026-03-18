import { articles } from '../data/mock';
import { ArticleCard } from '../components/ArticleCard';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  const featuredArticles = articles.filter(a => a.featured);
  const latestArticles = articles.slice(0, 4);

  return (
    <div className="space-y-24 py-12">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6">
        {featuredArticles.length > 0 && (
          <ArticleCard article={featuredArticles[0]} variant="large" />
        )}
      </section>

      {/* Latest Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-12 border-b border-ink/10 pb-4">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-accent mb-2 block">Reciente</span>
            <h2 className="text-5xl tracking-tighter">Últimas Historias</h2>
          </div>
          <Link to="/articulos" className="flex items-center space-x-2 text-sm uppercase tracking-widest font-bold hover:text-accent transition-colors">
            <span>Ver todo</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {latestArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>

      {/* Two Column Layout */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-16">
        <div className="lg:col-span-2 space-y-12">
          <h3 className="text-3xl border-b border-ink/5 pb-4">Destacados de la Semana</h3>
          {articles.slice(1, 3).map(article => (
            <ArticleCard key={article.id} article={article} variant="large" />
          ))}
        </div>
        
        <div className="space-y-12">
          <h3 className="text-xs uppercase tracking-widest font-bold text-ink/40 border-b border-ink/5 pb-4">Más Leídos</h3>
          <div className="space-y-8">
            {articles.map(article => (
              <ArticleCard key={article.id} article={article} variant="minimal" />
            ))}
          </div>
          
          <div className="bg-accent/5 p-8 rounded-2xl">
            <h4 className="text-xl mb-4">Suscríbete a Lumina</h4>
            <p className="text-sm text-ink/60 mb-6 font-serif italic">Recibe lo mejor de nuestra edición semanal directamente en tu bandeja de entrada.</p>
            <div className="flex flex-col space-y-3">
              <input 
                type="email" 
                placeholder="tu@email.com" 
                className="bg-paper border border-ink/10 px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-accent"
              />
              <button className="bg-ink text-paper py-3 rounded-lg text-xs uppercase tracking-widest font-bold hover:bg-accent transition-colors">
                Suscribirse
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
