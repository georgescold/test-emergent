import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-amber-900">FlashIA</h1>
            <p className="text-xs text-amber-700">Dessinateur Professionnel</p>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <button onClick={() => scrollToSection('accueil')} className="text-gray-700 hover:text-amber-600 transition-colors">
              Accueil
            </button>
            <button onClick={() => scrollToSection('portfolio')} className="text-gray-700 hover:text-amber-600 transition-colors">
              Portfolio
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-amber-600 transition-colors">
              À propos
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-amber-600 transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('tarifs')} className="text-gray-700 hover:text-amber-600 transition-colors">
              Tarifs
            </button>
            <button onClick={() => scrollToSection('temoignages')} className="text-gray-700 hover:text-amber-600 transition-colors">
              Témoignages
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-amber-600 transition-colors">
              Contact
            </button>
          </nav>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-amber-600"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <div className="py-2 space-y-1">
              <button onClick={() => scrollToSection('accueil')} className="block px-3 py-2 text-gray-700 hover:text-amber-600 w-full text-left">
                Accueil
              </button>
              <button onClick={() => scrollToSection('portfolio')} className="block px-3 py-2 text-gray-700 hover:text-amber-600 w-full text-left">
                Portfolio
              </button>
              <button onClick={() => scrollToSection('about')} className="block px-3 py-2 text-gray-700 hover:text-amber-600 w-full text-left">
                À propos
              </button>
              <button onClick={() => scrollToSection('services')} className="block px-3 py-2 text-gray-700 hover:text-amber-600 w-full text-left">
                Services
              </button>
              <button onClick={() => scrollToSection('tarifs')} className="block px-3 py-2 text-gray-700 hover:text-amber-600 w-full text-left">
                Tarifs
              </button>
              <button onClick={() => scrollToSection('temoignages')} className="block px-3 py-2 text-gray-700 hover:text-amber-600 w-full text-left">
                Témoignages
              </button>
              <button onClick={() => scrollToSection('contact')} className="block px-3 py-2 text-gray-700 hover:text-amber-600 w-full text-left">
                Contact
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;