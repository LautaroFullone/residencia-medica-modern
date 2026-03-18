import { useParams } from 'react-router-dom';
import { authors, articles } from '../data/mock';
import { ArticleCard } from '../components/ArticleCard';

export const AuthorDetail = () => {
  const { slug } = useParams();
  const author = authors.find(a => a.slug === slug);
  const authorArticles = articles.filter(a => a.authorId === author?.id);

  if (!author) return null;

  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="flex flex-col md:flex-row items-center md:items-start gap-12 mb-20">
        <div className="w-48 h-48 rounded-full overflow-hidden grayscale shrink-0 shadow-xl">
          <img src={author.avatar} alt={author.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        </div>
        <div className="text-center md:text-left">
          <span className="text-xs uppercase tracking-widest font-bold text-accent mb-2 block">{author.role}</span>
          <h1 className="text-6xl mb-6 tracking-tighter">{author.name}</h1>
          <p className="text-2xl text-ink/60 font-serif italic max-w-2xl leading-relaxed">{author.bio}</p>
        </div>
      </div>

      <div className="border-t border-ink/5 pt-16">
        <h2 className="text-xs uppercase tracking-widest font-bold mb-12 text-ink/40">Artículos publicados por {author.name}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {authorArticles.map(article => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </div>
    </div>
  );
};
