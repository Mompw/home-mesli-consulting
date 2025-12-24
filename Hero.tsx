export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1722079358008-2c72a8973998?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmR1c3RyaWFsJTIwY29uc3RydWN0aW9uJTIwc2l0ZXxlbnwxfHx8fDE3NjYxMTg5MDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Site industriel" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a2540]/95 via-[#0a2540]/90 to-[#0a2540]/75"></div>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 py-32 text-center">
        {/* Main Title */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Sécurisez vos Trajectoires :<br />
          L'Excellence en Project Control
        </h1>

        {/* Unique Selling Proposition */}
        <p className="text-2xl md:text-3xl text-white/90 mb-12 max-w-3xl mx-auto">
          Maîtrisez vos risques et sécurisez vos marges
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <button className="bg-accent hover:bg-accent/90 text-white px-10 py-5 rounded-lg transition-all text-xl font-semibold shadow-2xl hover:shadow-accent/50 hover:scale-105 transform duration-300">
            Évaluer la performance de mon projet
          </button>
          <button className="bg-white text-primary hover:bg-gray-100 px-10 py-5 rounded-lg transition-all text-xl font-semibold border-2 border-white">
            Cas d'usage
          </button>
        </div>

        {/* Trust Indicator */}
        <div className="flex items-center justify-center gap-8 text-white/70 text-sm">
          <div className="flex items-center gap-2">
            <span className="text-2xl">✓</span>
            <span>Experts certifiés PMI & IPMA</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">✓</span>
            <span>+20 ans d'expérience terrain</span>
          </div>
        </div>
      </div>
    </section>
  );
}