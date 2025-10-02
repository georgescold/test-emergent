import React from 'react';
import { services } from '../data/mock';
import { Check, Palette, User } from 'lucide-react';

const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Mes <span className="text-amber-600">Services</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Je dessine vos créations de façon artisanale, le tout à la main pour vos portraits et illustrations. 
            Chaque œuvre est unique et réalisée avec passion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {services.map((service) => (
            <div key={service.id} className="bg-gradient-to-br from-white to-amber-50 rounded-2xl p-8 border border-amber-100 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center mr-4">
                  {service.id === 1 ? <User className="text-amber-600" size={24} /> : <Palette className="text-amber-600" size={24} />}
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{service.title}</h3>
              </div>
              
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              
              <div className="mb-6">
                <div className="flex items-center mb-4">
                  <span className="text-3xl font-bold text-amber-600 mr-2">{service.price}</span>
                  <span className="text-gray-600">par création</span>
                </div>
              </div>
              
              <ul className="space-y-3">
                {service.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-gray-700">
                    <Check className="text-amber-500 mr-3 flex-shrink-0" size={20} />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <button className="w-full mt-6 bg-gradient-to-r from-amber-500 to-orange-500 text-white py-3 px-6 rounded-full font-semibold hover:from-amber-600 hover:to-orange-600 transition-all duration-300 transform hover:scale-105">
                Commander maintenant
              </button>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-amber-100 to-orange-100 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Processus de création</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">1</div>
              <h4 className="font-semibold text-gray-900 mb-2">Consultation</h4>
              <p className="text-sm text-gray-600">Discussion de vos besoins et vision créative</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">2</div>
              <h4 className="font-semibold text-gray-900 mb-2">Création</h4>
              <p className="text-sm text-gray-600">Dessin entièrement réalisé à la main</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">3</div>
              <h4 className="font-semibold text-gray-900 mb-2">Retouches</h4>
              <p className="text-sm text-gray-600">Finitions numériques avec Nano Banana</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold text-xl">4</div>
              <h4 className="font-semibold text-gray-900 mb-2">Livraison</h4>
              <p className="text-sm text-gray-600">Œuvre finale en haute qualité</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;