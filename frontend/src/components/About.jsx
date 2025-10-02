import React from 'react';
import { aboutData } from '../data/mock';
import { Brush, Heart, Award, Clock } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-amber-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              À propos de <span className="text-amber-600">moi</span>
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              {aboutData.passion}
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Award className="text-amber-600" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{aboutData.experience}</div>
                  <div className="text-sm text-gray-600">d'expérience</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <Heart className="text-amber-600" size={24} />
                </div>
                <div>
                  <div className="font-semibold text-gray-900">{aboutData.age} ans</div>
                  <div className="text-sm text-gray-600">de passion</div>
                </div>
              </div>
            </div>
            
            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">Mes spécialités</h3>
              <div className="flex flex-wrap gap-3">
                {aboutData.specialties.map((specialty, index) => (
                  <span 
                    key={index}
                    className="bg-white border-2 border-amber-200 text-amber-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-amber-50 transition-colors"
                  >
                    {specialty}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 text-amber-600">
                <Brush size={20} />
                <span className="font-medium">Technique artisanale</span>
              </div>
              <div className="flex items-center space-x-2 text-amber-600">
                <Clock size={20} />
                <span className="font-medium">Livraison 7-10 jours</span>
              </div>
            </div>
          </div>
          
          {/* Image/Visual Content */}
          <div className="relative">
            <div className="bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl p-8 text-white">
              <div className="text-center">
                <div className="w-32 h-32 bg-white/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                  <Brush size={48} className="text-white" />
                </div>
                
                <h3 className="text-2xl font-bold mb-4">Ma philosophie</h3>
                
                <p className="text-lg leading-relaxed">
                  "Chaque dessin est une fenêtre vers un monde de beauté et d'émotion. 
                  Je crois que l'art traditionnel à la main, enrichi par la technologie numérique, 
                  peut créer des œuvres d'une profondeur incomparable."
                </p>
                
                <div className="mt-6 text-center">
                  <div className="text-3xl font-bold">✨</div>
                  <div className="text-sm mt-2">Passion • Précision • Perfection</div>
                </div>
              </div>
            </div>
            
            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-16 h-16 bg-white rounded-full shadow-lg flex items-center justify-center">
              <span className="text-2xl">🎨</span>
            </div>
            
            <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-amber-200 rounded-full shadow-lg flex items-center justify-center">
              <span className="text-xl">🌅</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;