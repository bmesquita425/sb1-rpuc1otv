import { Check, Sparkles, Lock } from 'lucide-react';

export default function Pricing() {
  const basicFeatures = [
    'Método completo passo a passo em vídeo',
    'Receita base + 8 recheios campeões de venda',
    'Guia de vendas completo para iniciantes',
    'Planilha de lucro e precificação',
    'Acesso vitalício e atualizações gratuitas',
  ];

  const premiumFeatures = [
    'Método completo passo a passo em vídeo',
    'Receita base + 8 recheios campeões de venda',
    'Guia de vendas completo para iniciantes',
    'Planilha de lucro e precificação',
    'Ideias de marketing para vender rápido',
    'Acesso vitalício e atualizações gratuitas',
    'Suporte via comunidade exclusiva',
    'Bônus: Guia de embalagens profissionais',
  ];

  const scrollToCheckout = (price: string) => {
    const url = price === '17.90'
      ? 'https://pay.kiwify.com.br/pXfx4cb'
      : 'https://pay.kiwify.com.br/ITTj37E';
    window.open(url, '_blank');
  };

  return (
    <section id="preco" className="py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-red-900/20 via-transparent to-red-900/20 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-12 fade-in-section">
          <div className="inline-flex items-center space-x-2 bg-yellow-500/20 backdrop-blur-sm border border-yellow-500/30 rounded-full px-4 py-2 mb-2">
            <Sparkles className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-50 font-semibold text-xs">Oferta Especial de Natal</span>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-yellow-50 mb-4">
            Escolha Seu Plano
          </h2>
          <p className="text-yellow-50/80 text-sm">
            Investimento único. Sem mensalidades.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          <div className="fade-in-section relative">
            <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-red-500/10 rounded-2xl blur-xl"></div>

            <div className="relative bg-gradient-to-br from-green-900/60 to-green-950/60 backdrop-blur-sm border-2 border-yellow-500/30 rounded-2xl p-6 sm:p-8 shadow-xl h-full flex flex-col">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-yellow-50 mb-2">Plano Iniciante</h3>
                <div className="flex items-baseline space-x-2 mb-2">
                  <span className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">
                    R$ 17,90
                  </span>
                </div>
                <p className="text-yellow-50/70 text-sm">Perfeito para começar</p>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                {basicFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 group"
                  >
                    <div className="flex-shrink-0 w-4 h-4 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mt-0.5">
                      <Check className="w-2.5 h-2.5 text-red-950" />
                    </div>
                    <span className="text-yellow-50 text-sm leading-snug">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollToCheckout('17.90')}
                className="group relative w-full bg-gradient-to-r from-yellow-600 to-yellow-700 hover:from-yellow-500 hover:to-yellow-600 text-red-950 px-4 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/50"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <span>COMEÇAR AGORA (R$ 17,90)</span>
                </span>
              </button>

              <p className="text-center text-yellow-50/60 text-xs mt-3">
                🔒 Pagamento 100% seguro | Acesso imediato
              </p>
            </div>
          </div>

          <div className="fade-in-section relative">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-yellow-500/40 via-red-500/40 to-yellow-500/40 rounded-2xl blur-xl animate-pulse-slow"></div>

            <div className="relative bg-gradient-to-br from-green-900/80 to-green-950/80 backdrop-blur-sm border-2 border-yellow-500/50 rounded-2xl p-6 sm:p-8 shadow-2xl h-full flex flex-col">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <div className="inline-flex items-center space-x-1 bg-gradient-to-r from-yellow-400 to-red-400 px-4 py-1 rounded-full">
                  <Lock className="w-3 h-3 text-red-950" />
                  <span className="text-xs font-bold text-red-950">MAIS POPULAR</span>
                </div>
              </div>

              <div className="mb-6 pt-2">
                <h3 className="text-2xl font-bold text-yellow-50 mb-2">Plano Completo</h3>
                <div className="flex items-baseline space-x-2 mb-2">
                  <span className="text-lg text-yellow-50/60 line-through">R$ 97,00</span>
                  <span className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">
                    R$ 27,90
                  </span>
                </div>
                <p className="text-yellow-50/70 text-sm">Tudo para lucrar em grande</p>
              </div>

              <div className="space-y-3 mb-8 flex-grow">
                {premiumFeatures.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-start space-x-3 group hover:translate-x-1 transition-transform duration-300"
                  >
                    <div className="flex-shrink-0 w-5 h-5 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center mt-0.5 group-hover:scale-110 transition-transform">
                      <Check className="w-3 h-3 text-red-950" />
                    </div>
                    <span className="text-yellow-50 text-sm leading-snug">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                onClick={() => scrollToCheckout('27.90')}
                className="group relative w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-yellow-50 px-4 py-2.5 rounded-full font-bold text-sm transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-red-500/50 animate-pulse-subtle"
              >
                <span className="relative z-10 flex items-center justify-center space-x-2">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>QUERO TUDO! (R$ 27,90)</span>
                </span>
                <div className="absolute inset-0 rounded-full bg-yellow-400 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>

              <p className="text-center text-yellow-50/60 text-xs mt-3">
                🔒 Pagamento 100% seguro | Acesso imediato
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-8 fade-in-section">
          <div className="inline-flex items-center space-x-2 text-yellow-50/80 text-xs">
            <Check className="w-4 h-4 text-green-400" />
            <span>Satisfação garantida ou seu dinheiro de volta em 7 dias</span>
          </div>
        </div>
      </div>
    </section>
  );
}
