import { TrendingUp, Lightbulb, DollarSign, Award, Heart, Rocket } from 'lucide-react';

export default function Benefits() {
  const benefits = [
    {
      icon: Award,
      title: 'Receitas Que Realmente Vendem',
      description: 'Aprenda receitas de panetones caseiros testadas e aprovadas por milhares de confeiteiras',
      gradient: 'from-yellow-500 to-yellow-600',
    },
    {
      icon: Lightbulb,
      title: 'Recheios Explosivos',
      description: 'Descubra combinações de recheios que explodem em pedidos e fazem seus clientes voltarem',
      gradient: 'from-red-500 to-red-600',
    },
    {
      icon: DollarSign,
      title: 'Aumente Seu Lucro',
      description: 'Reduza custos e maximize seus ganhos com técnicas profissionais de precificação',
      gradient: 'from-green-500 to-green-600',
    },
    {
      icon: Heart,
      title: 'Massa Fofa Garantida',
      description: 'Receitas testadas que garantem massa fofa, macia e com aquele sabor irresistível',
      gradient: 'from-pink-500 to-pink-600',
    },
    {
      icon: Rocket,
      title: 'Perfeito Para Iniciantes',
      description: 'Método perfeito para quem nunca cozinhou. Tudo explicado do zero, passo a passo',
      gradient: 'from-purple-500 to-purple-600',
    },
    {
      icon: TrendingUp,
      title: 'Comece Esta Semana',
      description: 'Passo a passo completo para começar a vender ainda esta semana e lucrar',
      gradient: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section id="beneficios" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-4xl sm:text-5xl font-bold text-yellow-50 mb-4">
            O Que Você Vai <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">Receber</span>
          </h2>
          <p className="text-xl text-yellow-50/80 max-w-2xl mx-auto">
            Com este método completo e prático
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="group fade-in-section bg-gradient-to-br from-green-900/40 to-green-950/40 backdrop-blur-sm border border-yellow-500/20 rounded-2xl p-8 hover:border-yellow-500/50 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-yellow-500/20 cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${benefit.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 group-hover:rotate-6`}>
                <benefit.icon className="w-8 h-8 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-yellow-50 mb-4 group-hover:text-yellow-400 transition-colors">
                {benefit.title}
              </h3>

              <p className="text-yellow-50/80 leading-relaxed">
                {benefit.description}
              </p>

              <div className="mt-6 h-1 w-0 group-hover:w-full bg-gradient-to-r from-yellow-400 to-red-400 rounded-full transition-all duration-500"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
