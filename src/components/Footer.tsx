import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-ink text-paper py-20 mt-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <Link to="/" className="text-3xl font-serif font-bold tracking-tighter mb-6 block">
            LUMINA<span className="text-accent">.</span>
          </Link>
          <p className="text-paper/60 max-w-md text-lg font-serif italic">
            "Una publicación dedicada a la exploración profunda de las ideas que dan forma a nuestro presente y definen nuestro futuro."
          </p>
        </div>
        
        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-paper/40">Explorar</h4>
          <ul className="space-y-4">
            <li><Link to="/articulos" className="hover:text-accent transition-colors">Artículos</Link></li>
            <li><Link to="/categorias" className="hover:text-accent transition-colors">Categorías</Link></li>
            <li><Link to="/autores" className="hover:text-accent transition-colors">Autores</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-paper/40">Institucional</h4>
          <ul className="space-y-4">
            <li><Link to="/sobre" className="hover:text-accent transition-colors">Sobre nosotros</Link></li>
            <li><Link to="/contacto" className="hover:text-accent transition-colors">Contacto</Link></li>
            <li><Link to="/privacidad" className="hover:text-accent transition-colors">Privacidad</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-paper/10 flex flex-col md:flex-row justify-between items-center text-xs uppercase tracking-widest text-paper/40">
        <p>© 2024 Lumina Editorial. Todos los derechos reservados.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-paper transition-colors">Twitter</a>
          <a href="#" className="hover:text-paper transition-colors">Instagram</a>
          <a href="#" className="hover:text-paper transition-colors">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
};
