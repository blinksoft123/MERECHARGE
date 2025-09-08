import React from 'react';
import { Star, Users, Zap, TrendingUp } from 'lucide-react';

const StatsSection = () => {
  const stats = [
    {
      icon: <Star className="w-8 h-8" />,
      number: "4.9",
      label: "Note moyenne",
      color: "text-yellow-500"
    },
    {
      icon: <Users className="w-8 h-8" />,
      number: "50K+",
      label: "Utilisateurs actifs",
      color: "text-[#4da6ff]"
    },
    {
      icon: <Zap className="w-8 h-8" />,
      number: "1M+",
      label: "Transactions",
      color: "text-green-500"
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      number: "99.9%",
      label: "Taux de réussite",
      color: "text-purple-500"
    }
  ];

  return (
    <section className="bg-gradient-to-br from-[#003366] to-[#4da6ff] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ils nous font confiance
          </h2>
          <div className="flex justify-center items-center space-x-1 mb-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <p className="text-blue-100">
            Basé sur plus de 10,000 avis vérifiés sur les stores
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className={`${stat.color} mb-4 flex justify-center group-hover:scale-110 transition-transform duration-200`}>
                {stat.icon}
              </div>
              <div className="text-3xl lg:text-4xl font-bold text-white mb-2">
                {stat.number}
              </div>
              <div className="text-blue-100 text-sm lg:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center bg-white bg-opacity-10 rounded-lg px-6 py-3 backdrop-blur-sm">
            <div className="text-white text-sm">
              <span className="font-medium">Nouveau !</span> Support 24/7 en français disponible
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;