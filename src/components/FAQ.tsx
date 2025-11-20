import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'Serve para iniciantes?',
      answer: 'Sim! O método foi desenvolvido especialmente pensando em quem nunca fez panetone na vida. Tudo é explicado do zero, com vídeos passo a passo bem detalhados. Se você sabe seguir uma receita básica, você consegue fazer.',
    },
    {
      question: 'Preciso ter experiência na cozinha?',
      answer: 'Não precisa! Nosso método é perfeito para iniciantes. Você só precisa ter vontade de aprender e começar a lucrar. Explicamos tudo desde o básico até técnicas profissionais.',
    },
    {
      question: 'Consigo começar ainda hoje?',
      answer: 'Sim! Assim que o pagamento for confirmado, você recebe acesso imediato ao curso completo. Pode começar a assistir e já fazer suas primeiras receitas no mesmo dia.',
    },
    {
      question: 'Quanto vou gastar para começar?',
      answer: 'O investimento nos ingredientes para os primeiros 10 panetones fica em torno de R$ 80-100. E você consegue vender cada um por R$ 25-40, dependendo do recheio. O retorno é muito rápido!',
    },
    {
      question: 'Quanto tempo leva para fazer um panetone?',
      answer: 'Depois que você pegar prática, cada leva de panetones leva cerca de 2-3 horas (incluindo tempo de descanso da massa). Mas você pode fazer várias unidades ao mesmo tempo, otimizando seu tempo e lucro.',
    },
    {
      question: 'Tem garantia?',
      answer: 'Sim! Você tem 7 dias de garantia incondicional. Se por qualquer motivo você não gostar do conteúdo, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia.',
    },
    {
      question: 'Por quanto tempo tenho acesso?',
      answer: 'Seu acesso é vitalício! Você paga uma única vez e pode acessar o conteúdo para sempre, incluindo todas as atualizações futuras que fizermos no curso.',
    },
    {
      question: 'Vou aprender a vender também?',
      answer: 'Sim! Além das receitas, você recebe um guia completo de vendas: como precificar, divulgar nas redes sociais, embalar profissionalmente e usar gatilhos mentais que fazem seus panetones venderem sozinhos.',
    },
  ];

  return (
    <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 fade-in-section">
          <h2 className="text-4xl sm:text-5xl font-bold text-yellow-50 mb-4">
            Perguntas <span className="bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">Frequentes</span>
          </h2>
          <p className="text-xl text-yellow-50/80">
            Tudo que você precisa saber antes de começar
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="fade-in-section bg-gradient-to-br from-green-900/40 to-green-950/40 backdrop-blur-sm border border-yellow-500/20 rounded-2xl overflow-hidden hover:border-yellow-500/50 transition-all duration-300"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left"
              >
                <span className="text-xl font-bold text-yellow-50 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-yellow-400 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-6">
                  <p className="text-yellow-50/80 text-lg leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
