// src/components/ContactSection.tsx
import React, { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";

import contactBg from "../../assets/Conctact.png";
const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    nom: "",
    email: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    console.log("Données du formulaire:", formData);
    alert("Demande envoyée avec succès!");
    setFormData({ nom: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 pb-36">
      <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
        Contact
      </h2>
      <p className="text-xl text-center text-gray-900 mb-12">
        Remplissez le formulaire ou contactez
        <br /> nous directement pour en savoir plus
      </p>

      <div className="max-w-5xl mx-auto">
        {" "}

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {" "}
      
            <div className="p-8 lg:p-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Envoyer une demande
              </h2>

              <div className="space-y-6">
                <div>
                  <label
                    htmlFor="nom"
                    className="block text-sm font-medium text-gray-700 mb-2 text-left"
                  >
                    Nom complet
                  </label>
                  <input
                    type="text"
                    id="nom"
                    name="nom"
                    value={formData.nom}
                    onChange={handleChange}
                    placeholder="Entrez votre nom complet"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#389EBF] focus:border-[#389EBF] outline-none transition-colors"
                    required
                  />
                </div>

                <div>
                  <div className="w-full">
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2 text-left"
                    >
                      Adresse - email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Entrez votre adresse email"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#389EBF] focus:border-[#389EBF] outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-medium text-gray-700 mb-2 text-left"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Écrire votre message"
                    rows={6}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#389EBF] focus:border-[#389EBF] outline-none transition-colors resize-none"
                    required
                  ></textarea>
                </div>

                <button
                  type="button"
                  onClick={handleSubmit}
                  className="w-full bg-[#389EBF] hover:bg-[#389EBF] text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200 transform hover:scale-105"
                >
                  Envoyer ma demande
                </button>
              </div>
            </div>
            {/* Section Informations de contact */}
            <div
              className="p-8 lg:p-12 text-white relative overflow-hidden rounded-r-lg bg-cover bg-center"
              style={{ backgroundImage: `url(${contactBg})` }}
            >
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-gray-700/20 rounded-full transform translate-x-20 translate-y-20"></div>
              <div className="absolute top-20 right-20 w-32 h-32 bg-gray-700/10 rounded-full"></div>

              <div className="relative z-10">
                <h3 className="text-2xl font-bold mb-8">Nos Informations</h3>
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="bg-white/10 p-3 rounded-full">
                      <Mail className="w-5 h-5" />
                    </div>
                    <span className="text-lg">papsmarket@gmail.com</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-white/10 p-3 rounded-full">
                      <Phone className="w-5 h-5" />
                    </div>
                    <span className="text-lg">+221 77 123 45 67</span>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="bg-white/10 p-3 rounded-full">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <span className="text-lg">Sénégal, Dakar, Point E</span>
                  </div>
                </div>

                <div className="mt-12">
                  <h4 className="text-lg font-semibold mb-4">Suivez-nous</h4>
                  <div className="flex space-x-4">
                    <button className="bg-gray-800/50 hover:bg-gray-700/60 p-3 rounded-full transition-colors duration-200 transform hover:scale-110">
                      <Facebook className="w-5 h-5" />
                    </button>
                    <button className="bg-gray-800/50 hover:bg-gray-700/60 p-3 rounded-full transition-colors duration-200 transform hover:scale-110">
                      <Twitter className="w-5 h-5" />
                    </button>
                    <button className="bg-gray-800/50 hover:bg-gray-700/60 p-3 rounded-full transition-colors duration-200 transform hover:scale-110">
                      <Instagram className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSection;
