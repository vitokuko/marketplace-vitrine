const InfoSection: React.FC = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 max-w-3xl mx-auto my-10 shadow-lg border border-gray-200">
      <div className="flex items-start">
        <div className="flex-shrink-0 mr-4">
          <div className="bg-[#389EBF] rounded-full p-2">
            <svg 
              className="w-6 h-6 text-white" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" 
              />
            </svg>
          </div>
        </div>
        <div className="flex-grow">
          <h2 className="text-xl font-bold text-gray-800 mb-3">
            Pourquoi ces informations ?
          </h2>
          <div className="space-y-6 text-gray-700">
            <p className="text-base leading-relaxed text-left">
              Ces données nous permettent de mieux comprendre votre activité et de vous proposer des solutions adaptées à votre secteur et à vos cas.
              Restant confidentielles, elles ne seront utilisées que pour améliorer nos services.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfoSection;