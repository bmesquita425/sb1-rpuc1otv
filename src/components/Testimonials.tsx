import { Star } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: 'Maria Silva',
      location: 'São Paulo, SP',
      text: 'Comecei com 10 panetones e vendi todos em 2 dias! Não acreditei no resultado. Já fiz mais 30 e todos estão encomendados. Método incrível!',
      rating: 5,
      image: 'https://i.ibb.co/zH00rbpG/IMG-3852.jpg',
    },
    {
      name: 'Ana Paula Santos',
      location: 'Rio de Janeiro, RJ',
      text: 'Nunca tinha feito panetone na vida! Segui o passo a passo e ficou perfeito. Minhas amigas já encomendaram 15 unidades. Melhor investimento que já fiz!',
      rating: 5,
      image: 'https://i.ibb.co/rRPsjbFp/pexels-antonius-ferret-6223005.jpg',
    },
    {
      name: 'Juliana Oliveira',
      location: 'Belo Horizonte, MG',
      text: 'Em uma semana já recuperei o investimento e lucrei R$ 800! Os recheios são sensacionais, todo mundo pede mais. Recomendo demais!',
      rating: 5,
      image: 'https://i.ibb.co/QFnFNgsM/pexels-daka-29066467.jpg',
    },
    {
      name: 'Carla Mendes',
      location: 'Curitiba, PR',
      text: 'Estava com medo de não dar certo, mas o método é tão simples que até meu marido conseguiu fazer! Vendemos 25 panetones no primeiro final de semana.',
      rating: 5,
      image: 'https://i.ibb.co/9mcvqD0Z/pexels-aksioart-34751758.jpg',
    },
    {
      name: 'Fernanda Costa',
      location: 'Porto Alegre, RS',
      text: 'O curso superou minhas expectativas! As dicas de vendas foram fundamentais. Já tenho encomendas até depois do Natal. Vale cada centavo!',
      rating: 5,
      image: 'https://i.ibb.co/DF0PSDn/pexels-divinetechygirl-1181686.jpg',
    },
    {
      name: 'Patrícia Lima',
      location: 'Salvador, BA',
      text: 'Sempre quis ter meu próprio negócio. Com os panetones recheados consegui começar do zero e já estou faturando. Método perfeito para iniciantes!',
      rating: 5,
      image: 'https://i.ibb.co/0pmyM38N/pexels-elif-s-986907269-34806644.jpg',
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section id="depoimentos" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent via-red-950/20 to-transparent">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-4xl sm:text-5xl font-bold text-yellow-50 mb-4">
            Histórias de <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">Sucesso</span>
          </h2>
          <p className="text-xl text-yellow-50/80 max-w-2xl mx-auto">
            Veja o que nossas alunas estão dizendo
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="w-full flex-shrink-0 px-4"
                >
                  <div className="bg-gradient-to-br from-green-900/60 to-green-950/60 backdrop-blur-sm border border-yellow-500/30 rounded-3xl p-8 sm:p-12 hover:border-yellow-500/60 transition-all duration-300 hover:scale-105">
                    <div className="flex items-center justify-center mb-6">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                      ))}
                    </div>

                    <p className="text-yellow-50 text-xl leading-relaxed mb-8 text-center italic">
                      "{testimonial.text}"
                    </p>

                    <div className="flex items-center justify-center space-x-4">
                      <img
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-16 h-16 rounded-full object-cover border-2 border-yellow-400"
                      />
                      <div>
                        <p className="text-yellow-50 font-bold text-lg">{testimonial.name}</p>
                        <p className="text-yellow-50/60">{testimonial.location}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-yellow-400 w-8'
                    : 'bg-yellow-400/30 hover:bg-yellow-400/60'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
