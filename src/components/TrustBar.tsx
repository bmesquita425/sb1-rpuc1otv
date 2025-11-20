import { Shield, Clock, Users } from 'lucide-react';

export default function TrustBar() {
  const features = [
    { icon: Users, text: 'Iniciante Aprovado' },
    { icon: Clock, text: 'Acesso Vitalício' },
    { icon: Shield, text: 'Vendido por Confeiteiras Reais' },
    { icon: Users, text: 'Iniciante Aprovado' },
  ];

  return (
    <section id="confianca" className="py-12 px-4 bg-green-950/30 backdrop-blur-sm border-y border-yellow-900/20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center space-x-3"
            >
              <feature.icon className="w-6 h-6 text-yellow-400 flex-shrink-0" />
              <span className="text-yellow-50 font-semibold text-lg">{feature.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
