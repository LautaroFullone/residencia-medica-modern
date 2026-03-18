import React from 'react';
import { articles, categories } from '../data/mock';
import { ArticleCard } from '../components/ArticleCard';
import { Search, Filter } from 'lucide-react';

export const ArticleList = () => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('all');

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.summary.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.categoryId === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-16 text-center max-w-2xl mx-auto">
        <h1 className="text-6xl mb-6 tracking-tighter">Archivo</h1>
        <p className="text-xl text-ink/60 font-serif italic">Explora nuestra colección completa de artículos, ensayos y análisis.</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-6 mb-12 items-center justify-between border-y border-ink/5 py-8">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" size={18} />
          <input 
            type="text" 
            placeholder="Buscar artículos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-ink/5 rounded-full text-sm focus:outline-none focus:ring-1 focus:ring-accent"
          />
        </div>

        <div className="flex items-center space-x-4 overflow-x-auto w-full md:w-auto pb-2 md:pb-0">
          <button 
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest font-bold whitespace-nowrap transition-colors ${
              selectedCategory === 'all' ? 'bg-ink text-paper' : 'bg-ink/5 hover:bg-ink/10'
            }`}
          >
            Todos
          </button>
          {categories.map(cat => (
            <button 
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs uppercase tracking-widest font-bold whitespace-nowrap transition-colors ${
                selectedCategory === cat.id ? 'bg-ink text-paper' : 'bg-ink/5 hover:bg-ink/10'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {filteredArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-2xl font-serif italic text-ink/40">No se encontraron artículos que coincidan con tu búsqueda.</p>
        </div>
      )}
    </div>
  );
};
