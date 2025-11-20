import { useState, useEffect } from 'react';
import { Menu, X, Gift } from 'lucide-react';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-green-950/95 backdrop-blur-md shadow-lg shadow-red-900/20'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center space-x-2 cursor-pointer" onClick={() => scrollToSection('hero')}>
            <Gift className="w-8 h-8 text-yellow-400" />
            <span className="text-2xl font-bold text-yellow-400 tracking-tight">
              Panetone<span className="text-red-400">Lucrativo</span>
            </span>
          </div>

          <div className="hidden lg:flex items-center space-x-8">
            <button onClick={() => scrollToSection('hero')} className="text-yellow-50 hover:text-yellow-400 transition-colors font-medium">
              Início
            </button>
            <button onClick={() => scrollToSection('como-funciona')} className="text-yellow-50 hover:text-yellow-400 transition-colors font-medium">
              Como Funciona
            </button>
            <button onClick={() => scrollToSection('beneficios')} className="text-yellow-50 hover:text-yellow-400 transition-colors font-medium">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="text-yellow-50 hover:text-yellow-400 transition-colors font-medium">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('garantia')} className="text-yellow-50 hover:text-yellow-400 transition-colors font-medium">
              Garantia
            </button>
            <button
              onClick={() => scrollToSection('preco')}
              className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-red-950 px-6 py-3 rounded-full font-bold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-yellow-500/50"
            >
              COMPRAR POR R$ 27,90
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden text-yellow-400 p-2"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-green-950/98 backdrop-blur-md border-t border-yellow-900/20">
          <div className="px-4 py-6 space-y-4">
            <button onClick={() => scrollToSection('hero')} className="block w-full text-left text-yellow-50 hover:text-yellow-400 transition-colors font-medium py-2">
              Início
            </button>
            <button onClick={() => scrollToSection('como-funciona')} className="block w-full text-left text-yellow-50 hover:text-yellow-400 transition-colors font-medium py-2">
              Como Funciona
            </button>
            <button onClick={() => scrollToSection('beneficios')} className="block w-full text-left text-yellow-50 hover:text-yellow-400 transition-colors font-medium py-2">
              Benefícios
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="block w-full text-left text-yellow-50 hover:text-yellow-400 transition-colors font-medium py-2">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('garantia')} className="block w-full text-left text-yellow-50 hover:text-yellow-400 transition-colors font-medium py-2">
              Garantia
            </button>
            <button
              onClick={() => scrollToSection('preco')}
              className="w-full bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-red-950 px-6 py-3 rounded-full font-bold transition-all duration-300"
            >
              COMPRAR POR R$ 27,90
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
