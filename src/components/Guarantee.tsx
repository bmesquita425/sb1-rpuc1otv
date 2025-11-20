import { Shield, CheckCircle } from 'lucide-react';

export default function Guarantee() {
  return (
    <section id="garantia" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-green-900/20 via-green-950/30 to-green-900/20">
      <div className="max-w-5xl mx-auto">
        <div className="fade-in-section relative">
          <div className="absolute inset-0 bg-gradient-to-r from-green-500/20 via-yellow-500/20 to-green-500/20 rounded-3xl blur-xl animate-pulse-slow"></div>

          <div className="relative bg-gradient-to-br from-green-900/80 to-green-950/80 backdrop-blur-sm border-2 border-yellow-500/50 rounded-3xl p-8 sm:p-12 shadow-2xl">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full flex items-center justify-center shadow-2xl shadow-yellow-500/50 animate-pulse-subtle">
                  <Shield className="w-16 h-16 text-red-950" />
                </div>
              </div>

              <div className="flex-1 text-center lg:text-left">
                <h2 className="text-3xl sm:text-4xl font-bold text-yellow-50 mb-4">
                  Garantia Incondicional de{' '}
                  <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">
                    7 Dias
                  </span>
                </h2>

                <p className="text-xl text-yellow-50/90 leading-relaxed mb-6">
                  Experimente o método completo por 7 dias. Se você não amar o conteúdo,
                  não conseguir fazer os panetones ou simplesmente mudar de ideia,
                  devolvemos <span className="text-yellow-400 font-bold">100% do seu dinheiro</span>.
                </p>

                <div className="space-y-3">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <p className="text-yellow-50/80 text-lg">Sem perguntas, sem burocracia</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <p className="text-yellow-50/80 text-lg">Devolução rápida e garantida</p>
                  </div>
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <p className="text-yellow-50/80 text-lg">Você não tem nada a perder</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-yellow-500/20 text-center">
              <p className="text-yellow-50/60 italic">
                Confiamos tanto no nosso método que assumimos todo o risco para você.
                Se não funcionar, você não paga nada.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
