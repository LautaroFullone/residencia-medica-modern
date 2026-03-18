import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Article, Author, Category } from '../data/types';
import { authors, categories } from '../data/mock';

interface ArticleCardProps {
  article: Article;
  variant?: 'default' | 'large' | 'minimal';
}

export const ArticleCard = ({ article, variant = 'default' }: ArticleCardProps) => {
  const author = authors.find(a => a.id === article.authorId);
  const category = categories.find(c => c.id === article.categoryId);

  if (variant === 'large') {
    return (
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="group grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
      >
        <Link to={`/articulos/${article.slug}`} className="overflow-hidden rounded-2xl aspect-[16/9]">
          <img 
            src={article.image} 
            alt={article.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </Link>
        <div className="flex flex-col space-y-4">
          <Link to={`/categorias/${category?.slug}`} className="text-xs uppercase tracking-widest font-bold text-accent">
            {category?.name}
          </Link>
          <Link to={`/articulos/${article.slug}`}>
            <h2 className="text-4xl md:text-5xl group-hover:text-accent transition-colors leading-tight">
              {article.title}
            </h2>
          </Link>
          <p className="text-ink/60 text-lg line-clamp-3 font-serif">
            {article.summary}
          </p>
          <div className="flex items-center space-x-3 pt-4">
            <img src={author?.avatar} alt={author?.name} className="w-10 h-10 rounded-full grayscale" referrerPolicy="no-referrer" />
            <div className="text-sm">
              <Link to={`/autores/${author?.slug}`} className="font-bold block hover:underline">{author?.name}</Link>
              <span className="text-ink/40 uppercase tracking-tighter text-xs">{article.date}</span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === 'minimal') {
    return (
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="group border-b border-ink/5 pb-6"
      >
        <Link to={`/categorias/${category?.slug}`} className="text-[10px] uppercase tracking-widest font-bold text-accent mb-2 block">
          {category?.name}
        </Link>
        <Link to={`/articulos/${article.slug}`}>
          <h3 className="text-xl group-hover:text-accent transition-colors leading-snug">
            {article.title}
          </h3>
        </Link>
        <div className="mt-2 text-[10px] uppercase tracking-widest text-ink/40">
          Por <Link to={`/autores/${author?.slug}`} className="font-bold hover:text-ink">{author?.name}</Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group flex flex-col space-y-4"
    >
      <Link to={`/articulos/${article.slug}`} className="overflow-hidden rounded-xl aspect-[4/3]">
        <img 
          src={article.image} 
          alt={article.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
      </Link>
      <div className="flex flex-col space-y-2">
        <Link to={`/categorias/${category?.slug}`} className="text-[10px] uppercase tracking-widest font-bold text-accent">
          {category?.name}
        </Link>
        <Link to={`/articulos/${article.slug}`}>
          <h3 className="text-2xl group-hover:text-accent transition-colors leading-tight">
            {article.title}
          </h3>
        </Link>
        <p className="text-ink/60 text-sm line-clamp-2 font-serif italic">
          {article.summary}
        </p>
        <div className="flex items-center space-x-2 pt-2 text-[10px] uppercase tracking-widest text-ink/40">
          <span>{author?.name}</span>
          <span>•</span>
          <span>{article.date}</span>
        </div>
      </div>
    </motion.div>
  );
};
