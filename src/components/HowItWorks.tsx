import { Play, ChefHat, TrendingUp } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      icon: Play,
      title: 'Assista ao Método',
      description: 'Tudo explicado de forma simples e detalhada, perfeito para iniciantes. Acesse de qualquer lugar, quantas vezes quiser.',
      color: 'from-yellow-500 to-yellow-600',
    },
    {
      number: '02',
      icon: ChefHat,
      title: 'Faça os Panetones Recheados',
      description: 'Siga as receitas testadas de massa, recheios incríveis e aprenda técnicas profissionais de embalagem.',
      color: 'from-red-500 to-red-600',
    },
    {
      number: '03',
      icon: TrendingUp,
      title: 'Venda e Lucre',
      description: 'Use nosso guia completo de precificação, divulgação e entrega. Aprenda gatilhos que fazem seus panetones venderem sozinhos.',
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <section id="como-funciona" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-green-950/20 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-4xl sm:text-5xl font-bold text-yellow-50 mb-4">
            Como <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">Funciona</span>
          </h2>
          <p className="text-xl text-yellow-50/80 max-w-2xl mx-auto">
            3 passos simples para transformar sua cozinha em um negócio lucrativo
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className="fade-in-section relative"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <div className="group relative bg-gradient-to-br from-green-900/60 to-green-950/60 backdrop-blur-sm border border-yellow-500/30 rounded-3xl p-8 hover:border-yellow-500/60 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20">
                <div className={`relative w-20 h-20 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <step.icon className="w-10 h-10 text-white" />
                </div>

                <h3 className="text-2xl font-bold text-yellow-50 mb-4 group-hover:text-yellow-400 transition-colors">
                  {step.title}
                </h3>

                <p className="text-yellow-50/80 leading-relaxed">
                  {step.description}
                </p>

                <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-yellow-400 to-red-400 rounded-full transition-all duration-500"></div>
              </div>

              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 transform translate-x-full -translate-y-1/2 z-10">
                  <div className="w-8 h-0.5 bg-gradient-to-r from-yellow-400 to-transparent"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
