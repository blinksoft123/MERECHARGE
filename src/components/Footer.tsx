import React from 'react';
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: "Produit",
      links: [
        { label: "Fonctionnalités", href: "#fonctionnalites" },
        { label: "Tarifs", href: "#tarifs" },
        { label: "Sécurité", href: "#securite" },
        { label: "API", href: "#api" }
      ]
    },
    {
      title: "Support",
      links: [
        { label: "Centre d'aide", href: "#aide" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact", href: "#contact" },
        { label: "Statut du service", href: "#status" }
      ]
    },
    {
      title: "Entreprise",
      links: [
        { label: "À propos", href: "#apropos" },
        { label: "Carrières", href: "#carrieres" },
        { label: "Presse", href: "#presse" },
        { label: "Partenaires", href: "#partenaires" }
      ]
    },
    {
      title: "Légal",
      links: [
        { label: "Confidentialité", href: "#confidentialite" },
        { label: "Conditions", href: "#conditions" },
        { label: "Cookies", href: "#cookies" },
        { label: "Mentions légales", href: "#mentions" }
      ]
    }
  ];

  const socialLinks = [
    { icon: <Facebook size={20} />, href: "#", label: "Facebook" },
    { icon: <Twitter size={20} />, href: "#", label: "Twitter" },
    { icon: <Instagram size={20} />, href: "#", label: "Instagram" },
    { icon: <Linkedin size={20} />, href: "#", label: "LinkedIn" }
  ];

  return (
    <footer className="bg-[#003366] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {/* Main footer content */}
        <div className="grid grid-cols-1 lg:grid-cols-6 gap-8">
          
          {/* Company info */}
          <div className="lg:col-span-2">
            <div className="text-2xl font-bold mb-4">Merecharge</div>
            <p className="text-blue-200 mb-6 leading-relaxed">
              La solution complète pour toutes vos transactions mobiles au Cameroun. 
              Simple, rapide et sécurisé.
            </p>
            
            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-[#4da6ff]" />
                <a href="mailto:support@merecharge.cm" className="text-blue-200 hover:text-white transition-colors duration-200">
                  support@merecharge.cm
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-[#4da6ff]" />
                <span className="text-blue-200">+237 621 067 009</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin size={18} className="text-[#4da6ff]" />
                <span className="text-blue-200">Douala, Cameroun</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-[#4da6ff] rounded-lg flex items-center justify-center hover:bg-white hover:text-[#4da6ff] transition-colors duration-200"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Footer sections */}
          {footerSections.map((section) => (
            <div key={section.title}>
              <h3 className="font-bold mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-blue-200 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="border-t border-blue-800 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center space-y-4 lg:space-y-0">
            <div className="text-blue-200 text-sm">
              © 2025 Merecharge. Tous droits réservés.
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-blue-200">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span>Tous systèmes opérationnels</span>
              </div>
              <div className="text-xs">
                Dernière mise à jour: Mars 2025
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;