export const About = () => {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <h1 className="text-7xl mb-12 tracking-tighter text-center">Sobre Lumina</h1>
      
      <div className="aspect-video rounded-3xl overflow-hidden mb-16 grayscale">
        <img src="https://picsum.photos/seed/editorial/1200/800" alt="Lumina Office" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      </div>

      <div className="space-y-12 font-serif text-xl leading-relaxed text-ink/80">
        <p className="text-3xl text-ink leading-tight italic">
          "Lumina nació de la necesidad de un espacio digital donde la profundidad del pensamiento no se vea sacrificada por la velocidad del algoritmo."
        </p>
        
        <p>
          Fundada en 2024, nuestra misión es proporcionar una plataforma para el periodismo de largo aliento, el análisis académico riguroso y la crítica cultural reflexiva. Creemos que en un mundo saturado de información fragmentada, la coherencia y el contexto son más valiosos que nunca.
        </p>

        <h2 className="text-4xl font-serif text-ink pt-8">Nuestra Misión</h2>
        <p>
          Buscamos iluminar los rincones complejos de la ciencia, la tecnología y la cultura, ofreciendo a nuestros lectores no solo datos, sino entendimiento. Cada artículo en Lumina pasa por un proceso de curaduría cuidadosa para asegurar que aporte valor real al discurso público.
        </p>

        <h2 className="text-4xl font-serif text-ink pt-8">El Equipo</h2>
        <p>
          Somos un colectivo diverso de escritores, diseñadores y tecnólogos unidos por la pasión por la comunicación clara y el diseño elegante. Operamos de manera independiente, priorizando la integridad editorial por encima de todo.
        </p>
      </div>
    </div>
  );
};
