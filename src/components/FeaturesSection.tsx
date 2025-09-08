import React from 'react';
import { CreditCard, RefreshCw, Shield } from 'lucide-react';

const FeaturesSection = () => {
  const features = [
    {
      icon: <CreditCard className="w-12 h-12" />,
      title: "Achat de crédit sans frais",
      description: "Rechargez votre crédit téléphonique instantanément sans aucun frais supplémentaire. Simple, rapide et économique."
    },
    {
      icon: <RefreshCw className="w-12 h-12" />,
      title: "Conversion OM ↔ MOMO en temps réel",
      description: "Convertissez entre Orange Money et MTN Money instantanément avec les meilleurs taux du marché."
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: "Paiements sécurisés et instantanés",
      description: "Toutes vos transactions sont protégées par un cryptage de niveau bancaire pour votre sécurité."
    }
  ];

  return (
    <section id="fonctionnalites" className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#003366] mb-4">
            Fonctionnalités Clés
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Découvrez comment Merecharge révolutionne vos transactions mobiles 
            avec des fonctionnalités innovantes et sécurisées
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
            >
              <div className="text-[#4da6ff] mb-6 group-hover:scale-110 transition-transform duration-200">
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-bold text-[#003366] mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              <div className="mt-6 flex items-center text-[#4da6ff] group-hover:translate-x-2 transition-transform duration-200">
                <span className="text-sm font-medium">En savoir plus</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center space-x-4 bg-white rounded-lg px-6 py-3 shadow-md">
            <div className="text-2xl font-bold text-[#4da6ff]">99.9%</div>
            <div className="text-sm text-gray-600">Taux de réussite</div>
            <div className="w-1 h-8 bg-gray-200"></div>
            <div className="text-2xl font-bold text-[#4da6ff]">&lt;2s</div>
            <div className="text-sm text-gray-600">Temps de traitement</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;