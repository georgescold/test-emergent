import React from 'react';
import { Heart, Mail, Palette } from 'lucide-react';
import { contactInfo } from '../data/mock';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <Palette className="text-amber-400 mr-3" size={32} />
              <div>
                <h3 className="text-2xl font-bold text-white">FlashIA</h3>
                <p className="text-amber-400 text-sm">Dessinateur Professionnel</p>
              </div>
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed max-w-md">
              Artiste passionné spécialisé dans les couchers de soleil et portraits, 
              je crée des œuvres uniques alliant technique traditionnelle et retouches numériques.
            </p>
            <div className="flex items-center text-amber-400">
              <Heart size={20} className="mr-2" />
              <span className="text-sm">Créé avec passion depuis 10 ans</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Navigation</h4>
            <ul className="space-y-2">
              <li>
                <button 
                  onClick={() => scrollToSection('accueil')}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-left"
                >
                  Accueil
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('portfolio')}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-left"
                >
                  Portfolio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-left"
                >
                  À propos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('services')}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-left"
                >
                  Services
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('tarifs')}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-left"
                >
                  Tarifs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="text-gray-300 hover:text-amber-400 transition-colors text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact</h4>
            <div className="space-y-3">
              <div className="flex items-center text-gray-300">
                <Mail size={16} className="mr-3 text-amber-400" />
                <span className="text-sm">{contactInfo.email}</span>
              </div>
              <div className="text-gray-300 text-sm">
                <p>Réponse sous 48h garantie</p>
                <p className="mt-2 text-amber-400 font-medium">Tarif unique : 60€ par création</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="text-gray-400 text-sm mb-4 md:mb-0">
              © {currentYear} FlashIA - Tous droits réservés. Créations artisanales et passionnées.
            </div>
            
            <div className="flex items-center space-x-6">
              <span className="text-gray-400 text-sm">Techniques utilisées:</span>
              <div className="flex items-center space-x-3 text-xs">
                <span className="bg-amber-600 text-white px-2 py-1 rounded">Dessin à la main</span>
                <span className="bg-gray-600 text-white px-2 py-1 rounded">Nano Banana</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll to top button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-amber-500 to-orange-500 text-white p-3 rounded-full shadow-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-110 z-40"
      >
        ↑
      </button>
    </footer>
  );
};

export default Footer;