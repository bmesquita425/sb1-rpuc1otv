import { Gift, Instagram, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-b from-green-950 to-green-950/95 border-t border-yellow-900/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Gift className="w-8 h-8 text-yellow-400" />
              <span className="text-2xl font-bold text-yellow-400 tracking-tight">
                Panetone<span className="text-red-400">Lucrativo</span>
              </span>
            </div>
            <p className="text-yellow-50/70 leading-relaxed mb-4">
              Aprenda a fazer panetones recheados irresistíveis e transforme sua cozinha em um negócio lucrativo neste Natal.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-yellow-500/20 hover:bg-yellow-500/30 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5 text-yellow-400" />
              </a>
              <a href="#" className="w-10 h-10 bg-yellow-500/20 hover:bg-yellow-500/30 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5 text-yellow-400" />
              </a>
              <a href="#" className="w-10 h-10 bg-yellow-500/20 hover:bg-yellow-500/30 rounded-full flex items-center justify-center transition-colors">
                <Mail className="w-5 h-5 text-yellow-400" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-yellow-400 font-bold text-lg mb-4">Menu</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('hero')} className="text-yellow-50/70 hover:text-yellow-400 transition-colors">
                  Início
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('como-funciona')} className="text-yellow-50/70 hover:text-yellow-400 transition-colors">
                  Como Funciona
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('beneficios')} className="text-yellow-50/70 hover:text-yellow-400 transition-colors">
                  Benefícios
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('depoimentos')} className="text-yellow-50/70 hover:text-yellow-400 transition-colors">
                  Depoimentos
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-yellow-400 font-bold text-lg mb-4">Suporte</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => scrollToSection('faq')} className="text-yellow-50/70 hover:text-yellow-400 transition-colors">
                  FAQ
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('garantia')} className="text-yellow-50/70 hover:text-yellow-400 transition-colors">
                  Garantia
                </button>
              </li>
              <li>
                <a href="#" className="text-yellow-50/70 hover:text-yellow-400 transition-colors">
                  Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#" className="text-yellow-50/70 hover:text-yellow-400 transition-colors">
                  Termos de Uso
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-yellow-900/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-yellow-50/60 text-sm text-center md:text-left">
              © 2024 PanetoneLucrativo. Todos os direitos reservados.
            </p>
            <p className="text-yellow-50/60 text-sm text-center md:text-right">
              CNPJ: 00.000.000/0001-00
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
