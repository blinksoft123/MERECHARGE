import React from 'react';
import { Download, ArrowRight } from 'lucide-react';

const CtaSection = () => {
  return (
    <section className="bg-gradient-to-br from-[#4da6ff] to-[#003366] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Téléchargez Merecharge et commencez maintenant
          </h2>
          
          <p className="text-lg text-blue-100 mb-8 leading-relaxed">
            Rejoignez plus de 50,000 utilisateurs qui font confiance à Merecharge 
            pour leurs transactions mobiles quotidiennes. Simple, rapide et sécurisé.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <button className="flex items-center justify-center space-x-3 bg-white text-[#4da6ff] px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-medium">
              <Download size={24} />
              <span>Télécharger sur App Store</span>
            </button>
            <a href="/merecharge.apk" download="Mcp collector.apk" className="flex items-center justify-center space-x-3 bg-white text-[#4da6ff] px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1 font-medium">
              <Download size={24} />
              <span>Télécharger APK Android</span>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-white mb-1">0 FCFA</div>
              <div className="text-blue-100 text-sm">Frais de téléchargement</div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-white mb-1">&lt; 30s</div>
              <div className="text-blue-100 text-sm">Installation rapide</div>
            </div>
            <div className="bg-white bg-opacity-10 rounded-lg p-4 backdrop-blur-sm">
              <div className="text-2xl font-bold text-white mb-1">24/7</div>
              <div className="text-blue-100 text-sm">Support disponible</div>
            </div>
          </div>

          <div className="mt-8">
            <button className="inline-flex items-center space-x-2 text-white hover:text-blue-200 transition-colors duration-200">
              <span>Voir une démonstration</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CtaSection;