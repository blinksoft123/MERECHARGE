import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';

const DemoSection = () => {
  const steps = [
    {
      number: "01",
      title: "Choisissez votre service",
      description: "Sélectionnez recharge, conversion ou achat de bundle"
    },
    {
      number: "02", 
      title: "Entrez les informations",
      description: "Saisissez le numéro et le montant souhaité"
    },
    {
      number: "03",
      title: "Confirmez et payez",
      description: "Validez votre transaction en toute sécurité"
    },
    {
      number: "04",
      title: "Transaction réussie !",
      description: "Recevez la confirmation instantanément"
    }
  ];

  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          
          {/* Left side - Steps */}
          <div>
            <h2 className="text-3xl font-bold text-[#003366] mb-6">
              Comment ça marche ?
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Un processus simple et intuitif en quelques étapes seulement
            </p>

            <div className="space-y-6">
              {steps.map((step, index) => (
                <div key={index} className="flex items-start space-x-4 group">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-[#4da6ff] text-white rounded-full flex items-center justify-center font-bold group-hover:bg-[#003366] transition-colors duration-200">
                      {step.number}
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-[#003366] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-600">
                      {step.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="flex-shrink-0">
                      <ArrowRight className="w-5 h-5 text-[#4da6ff] mt-3" />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button className="flex items-center space-x-2 bg-[#4da6ff] text-white px-6 py-3 rounded-lg hover:bg-[#003366] transition-colors duration-200 shadow-lg hover:shadow-xl">
                <span>Essayer maintenant</span>
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Right side - App screenshots */}
          <div className="mt-12 lg:mt-0">
            <div className="grid grid-cols-2 gap-4">
              <img src="images/menu-drawer.png" alt="Menu Merecharge" className="rounded-xl shadow-lg" loading="lazy" />
              <img src="images/credit-form.png" alt="Formulaire de crédit" className="rounded-xl shadow-lg" loading="lazy" />
              <img src="images/dashboard-grid.png" alt="Tableau de bord Merecharge" className="rounded-xl shadow-lg col-span-2" loading="lazy" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;