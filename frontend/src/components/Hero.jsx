import React from 'react';
import { Palette, Sun } from 'lucide-react';

const Hero = () => {
  const scrollToPortfolio = () => {
    const element = document.getElementById('portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="accueil" className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-rose-50 flex items-center">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="flex justify-center items-center mb-6">
            <div className="flex items-center space-x-3 text-amber-600">
              <Sun size={40} className="animate-pulse" />
              <Palette size={36} />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            <span className="bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              FlashIA
            </span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl text-gray-700 mb-8 font-light">
            Dessinateur professionnel de couchers de soleil
          </h2>
          
          <p className="text-lg text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Passionné depuis 10 ans par l'art du dessin à la main, je crée des œuvres uniques 
            qui capturent la beauté des couchers de soleil et la magie des paysages naturels. 
            Chaque création est réalisée avec amour et retouchée numériquement pour un rendu exceptionnel.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={scrollToPortfolio}
              className="bg-gradient-to-r from-amber-500 to-orange-500 text-white px-8 py-4 rounded-full font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Découvrir mes œuvres
            </button>
            <button 
              onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
              className="bg-white text-amber-600 px-8 py-4 rounded-full font-semibold border-2 border-amber-500 hover:bg-amber-50 transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              Me contacter
            </button>
          </div>
          
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-600">10</div>
              <div className="text-sm text-gray-600">Ans d'expérience</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-600">100+</div>
              <div className="text-sm text-gray-600">Œuvres créées</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-600">50+</div>
              <div className="text-sm text-gray-600">Clients satisfaits</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-amber-600">60€</div>
              <div className="text-sm text-gray-600">Par création</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;