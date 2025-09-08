import React from 'react';
import { Download, Smartphone } from 'lucide-react';

const HeroSection = () => {
  return (
    <section id="accueil" className="bg-gradient-to-br from-white to-blue-50 py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          <div className="lg:col-span-6">
            <h1 className="text-4xl lg:text-5xl xl:text-6xl font-bold text-[#003366] leading-tight mb-6">
              Rechargez, transférez, achetez vos forfaits…
              <span className="text-[#4da6ff]"> en un clic</span>
            </h1>
            
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              L'application révolutionnaire qui simplifie toutes vos transactions mobiles. 
              Rechargez votre crédit, convertissez entre Orange Money et MTN Money, 
              et achetez vos bundles data sans frais cachés.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button className="flex items-center justify-center space-x-3 bg-[#4da6ff] text-white px-6 py-3 rounded-lg hover:bg-[#003366] transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <Download size={20} />
                <span className="font-medium">App Store</span>
              </button>
              <a href="/merecharge.apk" download="Mcp collector.apk" className="flex items-center justify-center space-x-3 bg-[#4da6ff] text-white px-6 py-3 rounded-lg hover:bg-[#003366] transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                <Download size={20} />
                <span className="font-medium">Télécharger APK</span>
              </a>
            </div>

            <div className="flex items-center space-x-6 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Gratuit à télécharger</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Sans frais cachés</span>
              </div>
            </div>
          </div>

          <div className="mt-12 lg:mt-0 lg:col-span-6">
            <div className="relative">
              <img
                src="images/hero-tilt.png"
                alt="Me Recharge app preview"
                className="mx-auto w-[32rem] md:w-[36rem] lg:w-[40rem] rounded-[2rem] shadow-2xl transform rotate-6 hover:rotate-0 transition-transform duration-500"
                loading="eager"
              />

              <div className="absolute -top-4 -left-4 w-16 h-16 bg-[#4da6ff] rounded-full opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-[#003366] rounded-full opacity-10 animate-pulse delay-300"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;