import React from "react";

const testimonials = [
  {
    name: "Awa Ndiaye",
    role: "Étudiante",
    text: "Cette plateforme est incroyable ! Elle m’a permis de mieux organiser mon temps et de trouver rapidement les infos dont j’avais besoin.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    name: "Cheikh Ba",
    role: "Développeur",
    text: "L’interface est très fluide et facile à utiliser. Je recommande fortement cette application à tous mes collègues.",
    image: "https://randomuser.me/api/portraits/men/46.jpg",
  },
  {
    name: "Fatou Diop",
    role: "Entrepreneure",
    text: "Un vrai gain de temps dans mon quotidien. J’ai trouvé exactement ce que je cherchais sans difficulté.",
    image: "https://randomuser.me/api/portraits/women/68.jpg",
  },
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">
  Témoignages
</h2>
<p className="text-xl text-center text-gray-900 mb-12">
  Découvrez comment notre plateforme <br /> a transformé leur quotidien
</p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              tabIndex={0} // permet le focus clavier
              className="cursor-pointer bg-white rounded-2xl p-6 flex flex-col items-center text-center
                         transition-transform duration-400 ease-in-out hover:scale-105 shadow-md
                         hover:shadow-blue-700/30 hover:ring-2 hover:ring-blue-700/40
                         focus:outline-none focus:ring-2 focus:ring-blue-400 focus:shadow-xl"
            >
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="w-20 h-20 rounded-full object-cover border-4 border-blue-400 mb-4"
              />
              <p className="text-gray-600 italic mb-4">"{testimonial.text}"</p>
              <h3 className="text-lg font-semibold text-gray-900">{testimonial.name}</h3>
              <span className="text-sm text-gray-500">{testimonial.role}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
