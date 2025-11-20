import { ChevronDown, Star } from 'lucide-react';

export default function HeroSection() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCheckout = () => {
    window.open('https://pay.kiwify.com.br/ITTj37E', '_blank');
  };

  return (
    <section id="hero" className="relative pt-32 pb-8 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 to-transparent pointer-events-none"></div>

      <div className="max-w-7xl mx-auto">

        <div className="text-center space-y-8 fade-in-section max-w-3xl mx-auto">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="text-yellow-400">Aprenda a Fazer</span>
            <br />
            <span className="text-yellow-50">Panetones Recheados</span>
            <br />
            <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">
              e Lucre Muito Neste Natal
            </span>
          </h1>

          <p className="text-xl text-yellow-50/90 leading-relaxed">
            Método rápido, simples e 100% caseiro para produzir panetones irresistíveis que vendem sozinhos.
            <span className="block mt-2 text-yellow-400 font-semibold">
              Mesmo começando do zero.
            </span>
          </p>
        </div>

        <div className="mt-12 space-y-8 fade-in-section">
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-yellow-500/20 border-4 border-yellow-500/30">
            <img
              src="https://i.ibb.co/Swzj6P2L/Imagem-18-11-2025-a-s-17-50.jpg"
              alt="Panetones deliciosos e lucrativos"
              className="w-full h-auto object-cover"
            />
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
            <button
              onClick={handleCheckout}
              className="group relative bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-yellow-50 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50 animate-pulse-subtle"
            >
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <span>COMEÇAR AGORA (R$ 27,90)</span>
              </span>
              <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>
            <button
              onClick={() => scrollToSection('como-funciona')}
              className="bg-transparent border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-red-950 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105"
            >
              Como Funciona
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
