import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      name: "Marie Nguema",
      role: "Étudiante",
      location: "Yaoundé",
      rating: 5,
      text: "Merecharge a révolutionné ma façon de gérer mes transactions mobiles. Plus besoin de faire la queue, tout se fait en quelques clics !",
      avatar: "MN"
    },
    {
      name: "Paul Mbida",
      role: "Entrepreneur",
      location: "Douala", 
      rating: 5,
      text: "En tant qu'entrepreneur, j'apprécie la rapidité des conversions OM/MOMO. Mes clients sont toujours satisfaits du service.",
      avatar: "PM"
    },
    {
      name: "Fatima Aboubakar",
      role: "Fonctionnaire",
      location: "Garoua",
      rating: 5,
      text: "L'interface est très intuitive et le support client répond rapidement. Je recommande Merecharge à tous mes collègues.",
      avatar: "FA"
    },
    {
      name: "Jean-Claude Moukoko",
      role: "Commerçant",
      location: "Bafoussam",
      rating: 5,
      text: "Depuis que j'utilise Merecharge, je n'ai plus de problème de change. Les taux sont excellents et les transactions instantanées.",
      avatar: "JM"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="témoignages" className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-[#003366] mb-4">
            Ce que disent nos utilisateurs
          </h2>
          <div className="flex justify-center items-center space-x-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            ))}
            <span className="text-lg font-medium text-[#003366] ml-2">4.9/5</span>
          </div>
          <p className="text-gray-600">
            Plus de 10,000 avis positifs de nos utilisateurs satisfaits
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-8 lg:p-12">
            <div className="text-center">
              <div className="flex justify-center items-center space-x-1 mb-6">
                {[...Array(testimonials[currentSlide].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <blockquote className="text-lg lg:text-xl text-[#003366] mb-8 leading-relaxed italic">
                "{testimonials[currentSlide].text}"
              </blockquote>

              <div className="flex items-center justify-center space-x-4">
                <div className="w-12 h-12 bg-[#4da6ff] rounded-full flex items-center justify-center text-white font-bold">
                  {testimonials[currentSlide].avatar}
                </div>
                <div>
                  <div className="font-bold text-[#003366]">
                    {testimonials[currentSlide].name}
                  </div>
                  <div className="text-gray-600">
                    {testimonials[currentSlide].role} • {testimonials[currentSlide].location}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#4da6ff] hover:bg-[#4da6ff] hover:text-white transition-colors duration-200"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center text-[#4da6ff] hover:bg-[#4da6ff] hover:text-white transition-colors duration-200"
          >
            <ChevronRight size={24} />
          </button>

          {/* Slide indicators */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                  index === currentSlide ? 'bg-[#4da6ff]' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;