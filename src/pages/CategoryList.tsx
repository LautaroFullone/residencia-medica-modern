import { categories, articles } from '../data/mock';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export const CategoryList = () => {
  return (
    <div className="max-w-7xl mx-auto px-6 py-20">
      <div className="mb-20 text-center">
        <h1 className="text-7xl mb-6 tracking-tighter">Categorías</h1>
        <p className="text-xl text-ink/60 font-serif italic max-w-xl mx-auto">
          Navega por nuestros temas principales y descubre perspectivas únicas en cada disciplina.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((category, index) => {
          const count = articles.filter(a => a.categoryId === category.id).length;
          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-ink/5 p-12 rounded-3xl overflow-hidden hover:bg-accent hover:text-paper transition-all duration-500"
            >
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <span className="text-xs uppercase tracking-widest font-bold opacity-40 mb-4 block">
                    {count} {count === 1 ? 'Artículo' : 'Artículos'}
                  </span>
                  <h2 className="text-5xl mb-4 tracking-tight">{category.name}</h2>
                  <p className="text-lg font-serif italic opacity-70 max-w-sm">
                    {category.description}
                  </p>
                </div>
                <Link 
                  to={`/categorias/${category.slug}`}
                  className="mt-12 inline-flex items-center space-x-2 text-xs uppercase tracking-widest font-bold border-b border-current pb-1 w-fit"
                >
                  Explorar categoría
                </Link>
              </div>
              
              {/* Decorative Number */}
              <span className="absolute -bottom-10 -right-10 text-[15rem] font-serif font-bold opacity-[0.03] group-hover:opacity-[0.05] transition-opacity">
                0{index + 1}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
