import React from 'react';
import { Check, Star } from 'lucide-react';

const Pricing = () => {
  return (
    <section id="tarifs" className="py-20 bg-gradient-to-br from-gray-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            <span className="text-amber-600">Tarifs</span> Transparents
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Un prix unique et équitable pour toutes mes créations artisanales. 
            Qualité professionnelle garantie.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-2xl border border-amber-100 overflow-hidden">
            <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-8 py-6">
              <div className="flex items-center justify-center">
                <Star className="text-white mr-2" size={24} />
                <h3 className="text-2xl font-bold text-white">Création Sur Mesure</h3>
                <Star className="text-white ml-2" size={24} />
              </div>
            </div>
            
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="text-6xl font-bold text-amber-600 mb-4">60€</div>
                <p className="text-gray-600 text-lg">Par dessin réalisé</p>
              </div>
              
              <div className="space-y-4 mb-8">
                <div className="flex items-center text-gray-700">
                  <Check className="text-amber-500 mr-3 flex-shrink-0" size={20} />
                  <span>Dessin entièrement réalisé à la main</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Check className="text-amber-500 mr-3 flex-shrink-0" size={20} />
                  <span>Retouches numériques avec Nano Banana</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Check className="text-amber-500 mr-3 flex-shrink-0" size={20} />
                  <span>Format haute résolution</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Check className="text-amber-500 mr-3 flex-shrink-0" size={20} />
                  <span>Livraison en 7-10 jours ouvrés</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Check className="text-amber-500 mr-3 flex-shrink-0" size={20} />
                  <span>1 révision incluse</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Check className="text-amber-500 mr-3 flex-shrink-0" size={20} />
                  <span>Fichiers sources fournis</span>
                </div>
                <div className="flex items-center text-gray-700">
                  <Check className="text-amber-500 mr-3 flex-shrink-0" size={20} />
                  <span>Satisfaction garantie</span>
                </div>
              </div>
              
              <button className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 px-6 rounded-full font-bold text-lg hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg">
                Commencer ma création
              </button>
            </div>
          </div>
        </div>
        
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div className="text-center p-6">
            <div className="text-4xl mb-4">💳</div>
            <h4 className="font-semibold text-gray-900 mb-2">Paiement sécurisé</h4>
            <p className="text-gray-600">50% à la commande, 50% à la livraison</p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🎯</div>
            <h4 className="font-semibold text-gray-900 mb-2">Satisfaction garantie</h4>
            <p className="text-gray-600">Révisions incluses jusqu'à satisfaction complète</p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">📞</div>
            <h4 className="font-semibold text-gray-900 mb-2">Support dédié</h4>
            <p className="text-gray-600">Suivi personnalisé tout au long du projet</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;