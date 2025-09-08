import React from 'react';

const PartnersSection = () => {
  const partners = [
    { name: 'MTN', color: '#ffcb05' },
    { name: 'Orange', color: '#ff6600' },
    { name: 'CAMTEL', color: '#0066cc' }
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold text-[#003366] mb-4">
            Nos Partenaires de Confiance
          </h2>
          <p className="text-gray-600">
            Nous travaillons avec les leaders du secteur pour vous offrir le meilleur service
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-2xl mx-auto">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center justify-center p-4 rounded-lg hover:shadow-lg transition-shadow duration-200 group"
            >
              <div 
                className="w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-lg group-hover:scale-110 transition-transform duration-200"
                style={{ backgroundColor: partner.color }}
              >
                {partner.name === 'MTN' && 'MTN'}
                {partner.name === 'Orange' && 'ORA'}
                {partner.name === 'CAMTEL' && 'CAM'}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center space-x-2 text-sm text-gray-500">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Partenariats officiels et sécurisés</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;