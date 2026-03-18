import { authors, articles } from '../data/mock';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export const AuthorList = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-20">
        <h1 className="text-7xl mb-6 tracking-tighter">Nuestras Voces</h1>
        <p className="text-xl text-ink/60 font-serif italic max-w-2xl">
          Conoce a los expertos, investigadores y pensadores que dan vida a Lumina con sus análisis y descubrimientos.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {authors.map((author, index) => {
          const authorArticles = articles.filter(a => a.authorId === author.id);
          return (
            <motion.div
              key={author.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="group text-center"
            >
              <Link to={`/autores/${author.slug}`} className="block mb-6 relative">
                <div className="aspect-square rounded-full overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 max-w-[240px] mx-auto">
                  <img src={author.avatar} alt={author.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" referrerPolicy="no-referrer" />
                </div>
              </Link>
              <h2 className="text-3xl mb-1">{author.name}</h2>
              <p className="text-xs uppercase tracking-widest font-bold text-accent mb-4">{author.role}</p>
              <p className="text-ink/60 font-serif italic mb-6 line-clamp-2 px-4">{author.bio}</p>
              <Link 
                to={`/autores/${author.slug}`}
                className="text-[10px] uppercase tracking-widest font-bold border border-ink/10 px-6 py-2 rounded-full hover:bg-ink hover:text-paper transition-colors"
              >
                Ver perfil ({authorArticles.length})
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
