import { useParams, Link, useNavigate } from 'react-router-dom';
import { articles, authors, categories } from '../data/mock';
import { motion } from 'motion/react';
import { ArrowLeft, Share2, Bookmark, MessageSquare } from 'lucide-react';

export const ArticleDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = articles.find(a => a.slug === slug);
  
  if (!article) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-20 text-center">
        <h1 className="text-4xl mb-4">Artículo no encontrado</h1>
        <button onClick={() => navigate('/articulos')} className="text-accent hover:underline">Volver al archivo</button>
      </div>
    );
  }

  const author = authors.find(a => a.id === article.authorId);
  const category = categories.find(c => c.id === article.categoryId);
  const relatedArticles = articles.filter(a => a.categoryId === article.categoryId && a.id !== article.id).slice(0, 3);

  return (
    <motion.article 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="pb-20"
    >
      {/* Header */}
      <header className="max-w-4xl mx-auto px-6 pt-12 md:pt-20 pb-12 text-center">
        <Link to={`/categorias/${category?.slug}`} className="text-xs uppercase tracking-[0.3em] font-bold text-accent mb-6 block">
          {category?.name}
        </Link>
        <h1 className="text-4xl md:text-7xl mb-8 tracking-tighter leading-[1.1]">
          {article.title}
        </h1>
        <p className="text-xl md:text-2xl text-ink/60 font-serif italic mb-10 max-w-2xl mx-auto leading-relaxed">
          {article.summary}
        </p>
        
        <div className="flex flex-col md:flex-row items-center justify-center space-y-4 md:space-y-0 md:space-x-8 pt-8 border-t border-ink/5">
          <div className="flex items-center space-x-3">
            <img src={author?.avatar} alt={author?.name} className="w-12 h-12 rounded-full grayscale" referrerPolicy="no-referrer" />
            <div className="text-left">
              <Link to={`/autores/${author?.slug}`} className="font-bold block hover:text-accent transition-colors">{author?.name}</Link>
              <span className="text-xs text-ink/40 uppercase tracking-widest">{article.date}</span>
            </div>
          </div>
          <div className="hidden md:block w-px h-8 bg-ink/10"></div>
          <div className="flex items-center space-x-6 text-ink/40">
            <button className="hover:text-ink transition-colors flex items-center space-x-2">
              <Share2 size={18} />
              <span className="text-[10px] uppercase tracking-widest font-bold">Compartir</span>
            </button>
            <button className="hover:text-ink transition-colors flex items-center space-x-2">
              <Bookmark size={18} />
              <span className="text-[10px] uppercase tracking-widest font-bold">Guardar</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Image */}
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl">
          <img 
            src={article.image} 
            alt={article.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Sidebar Left */}
        <aside className="hidden lg:block lg:col-span-2">
          <div className="sticky top-32 space-y-8">
            <div className="text-[10px] uppercase tracking-widest font-bold text-ink/30 mb-4">Lectura</div>
            <div className="text-sm font-serif italic text-ink/60">8 min de lectura</div>
            <div className="flex flex-col space-y-4">
               <button className="w-10 h-10 rounded-full border border-ink/10 flex items-center justify-center hover:bg-ink hover:text-paper transition-all">
                 <MessageSquare size={16} />
               </button>
            </div>
          </div>
        </aside>

        {/* Main Body */}
        <div className="lg:col-span-7 lg:col-start-3">
          <div 
            className="markdown-body font-serif text-xl leading-relaxed text-ink/80"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />
          
          <div className="mt-20 pt-12 border-t border-ink/10">
            <div className="flex items-start space-x-6 bg-accent/5 p-8 rounded-2xl">
              <img src={author?.avatar} alt={author?.name} className="w-20 h-20 rounded-full grayscale" referrerPolicy="no-referrer" />
              <div>
                <h4 className="text-xs uppercase tracking-widest font-bold text-accent mb-2">Sobre el autor</h4>
                <Link to={`/autores/${author?.slug}`} className="text-2xl mb-2 block hover:underline">{author?.name}</Link>
                <p className="text-ink/60 font-serif italic">{author?.bio}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Right */}
        <aside className="lg:col-span-3 space-y-12">
          <div className="sticky top-32">
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-ink/40 border-b border-ink/5 pb-4">Artículos Relacionados</h4>
            <div className="space-y-8">
              {relatedArticles.map(rel => (
                <Link key={rel.id} to={`/articulos/${rel.slug}`} className="group block">
                  <div className="aspect-video rounded-lg overflow-hidden mb-3">
                    <img src={rel.image} alt={rel.title} className="w-full h-full object-cover transition-transform group-hover:scale-105" referrerPolicy="no-referrer" />
                  </div>
                  <h5 className="text-lg leading-tight group-hover:text-accent transition-colors">{rel.title}</h5>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </motion.article>
  );
};
