import React from 'react';
import { Send } from 'lucide-react';

export const Contact = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-20">
      <div>
        <h1 className="text-7xl mb-8 tracking-tighter">Contacto</h1>
        <p className="text-2xl text-ink/60 font-serif italic mb-12 leading-relaxed">
          ¿Tienes una idea para un artículo, una pregunta sobre nuestra publicación o simplemente quieres saludar? Nos encantaría escucharte.
        </p>
        
        <div className="space-y-8">
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-accent mb-2">Email</h4>
            <p className="text-xl font-serif">hola@luminaeditorial.com</p>
          </div>
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold text-accent mb-2">Oficina</h4>
            <p className="text-xl font-serif">Calle de la Innovación 42, <br />Madrid, España</p>
          </div>
        </div>
      </div>

      <div className="bg-ink/5 p-12 rounded-3xl">
        {submitted ? (
          <div className="h-full flex flex-col items-center justify-center text-center space-y-6 py-12">
            <div className="w-20 h-20 bg-accent text-paper rounded-full flex items-center justify-center">
              <Send size={32} />
            </div>
            <h2 className="text-3xl">¡Mensaje Enviado!</h2>
            <p className="text-ink/60 font-serif italic">Gracias por contactarnos. Te responderemos lo antes posible.</p>
            <button 
              onClick={() => setSubmitted(false)}
              className="text-xs uppercase tracking-widest font-bold border-b border-ink pb-1"
            >
              Enviar otro mensaje
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-ink/40">Nombre Completo</label>
              <input 
                required
                type="text" 
                className="w-full bg-paper border border-ink/10 px-6 py-4 rounded-xl focus:outline-none focus:border-accent transition-colors"
                placeholder="Elena Valdés"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-ink/40">Email</label>
              <input 
                required
                type="email" 
                className="w-full bg-paper border border-ink/10 px-6 py-4 rounded-xl focus:outline-none focus:border-accent transition-colors"
                placeholder="elena@ejemplo.com"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest font-bold text-ink/40">Mensaje</label>
              <textarea 
                required
                rows={6}
                className="w-full bg-paper border border-ink/10 px-6 py-4 rounded-xl focus:outline-none focus:border-accent transition-colors resize-none"
                placeholder="Cuéntanos en qué podemos ayudarte..."
              ></textarea>
            </div>
            <button 
              type="submit"
              className="w-full bg-ink text-paper py-5 rounded-xl text-xs uppercase tracking-widest font-bold hover:bg-accent transition-all flex items-center justify-center space-x-2"
            >
              <span>Enviar Mensaje</span>
              <Send size={16} />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
