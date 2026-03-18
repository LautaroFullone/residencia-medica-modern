import { useParams } from 'react-router-dom';
import { categories, articles } from '../data/mock';
import { ArticleCard } from '../components/ArticleCard';

export const CategoryDetail = () => {
  const { slug } = useParams();
  const category = categories.find(c => c.slug === slug);
  const categoryArticles = articles.filter(a => a.categoryId === category?.id);

  if (!category) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-16">
        <span className="text-xs uppercase tracking-widest font-bold text-accent mb-4 block">Categoría</span>
        <h1 className="text-7xl mb-6 tracking-tighter">{category.name}</h1>
        <p className="text-2xl text-ink/60 font-serif italic max-w-2xl">{category.description}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 border-t border-ink/5 pt-16">
        {categoryArticles.map(article => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};
