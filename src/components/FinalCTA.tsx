import { Sparkles, Gift } from 'lucide-react';

export default function FinalCTA() {
  const scrollToCheckout = () => {
    window.open('https://pay.kiwify.com.br/your-checkout-link', '_blank');
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/30 via-transparent to-red-900/30 pointer-events-none"></div>

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="fade-in-section text-center space-y-8">
          <div className="inline-flex items-center space-x-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-full px-6 py-3">
            <Gift className="w-5 h-5 text-yellow-400" />
            <span className="text-yellow-50 font-semibold">Última Chance - Oferta Especial</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
            <span className="text-yellow-50">🎄 Este Natal pode ser o</span>
            <br />
            <span className="bg-gradient-to-r from-yellow-400 via-red-400 to-yellow-400 bg-clip-text text-transparent">
              Mais Lucrativo da Sua Vida
            </span>
          </h2>

          <p className="text-2xl text-yellow-50/90 max-w-3xl mx-auto leading-relaxed">
            Não perca a chance de transformar sua cozinha em um negócio lucrativo.
            <span className="block mt-2 text-yellow-400 font-bold">
              Comece agora e veja os resultados ainda esta semana!
            </span>
          </p>

          <div className="flex flex-col items-center space-y-6 pt-8">
            <div className="text-center">
              <p className="text-yellow-50/60 text-lg line-through mb-2">De R$ 97,00</p>
              <p className="text-6xl font-bold bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent mb-2">
                R$ 27,90
              </p>
              <p className="text-yellow-50/80 text-lg">Pagamento único • Acesso vitalício</p>
            </div>

            <button
              onClick={scrollToCheckout}
              className="group relative bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-yellow-50 px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50 animate-pulse-subtle"
            >
              <span className="relative z-10 flex items-center space-x-2">
                <Sparkles className="w-5 h-5" />
                <span>QUERO COMEÇAR AGORA</span>
                <Sparkles className="w-5 h-5" />
              </span>
              <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
            </button>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-yellow-50/70 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-400 rounded-full flex items-center justify-center">
                  <span className="text-xs">✓</span>
                </div>
                <span>Acesso imediato</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-400 rounded-full flex items-center justify-center">
                  <span className="text-xs">✓</span>
                </div>
                <span>Garantia de 7 dias</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-5 h-5 bg-green-400 rounded-full flex items-center justify-center">
                  <span className="text-xs">✓</span>
                </div>
                <span>Pagamento seguro</span>
              </div>
            </div>
          </div>

          <div className="pt-12 border-t border-yellow-500/20 max-w-2xl mx-auto">
            <p className="text-yellow-50/60 text-lg italic">
              Mais de 12.000 pessoas já começaram a lucrar com panetones recheados.
              <span className="block mt-2 text-yellow-400 font-semibold not-italic">
                Não fique de fora desta oportunidade!
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
