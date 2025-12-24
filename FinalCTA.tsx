import { ArrowRight, Mail, Phone } from 'lucide-react';

export default function FinalCTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary via-primary to-[#0f3a5f] text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 35px, white 35px, white 36px),
                           repeating-linear-gradient(90deg, transparent, transparent 35px, white 35px, white 36px)`
        }}></div>
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Transformez vos défis en succès
          </h2>
          <p className="text-xl text-slate-200 max-w-2xl mx-auto mb-10">
            Nos experts vous accompagnent dès aujourd'hui pour sécuriser vos projets critiques
          </p>
          
          <button className="bg-accent hover:bg-accent/90 text-white px-10 py-4 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 inline-flex items-center gap-3 mb-8">
            Contactez nos experts
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8 border-t border-white/20">
          <a 
            href="mailto:contact@mesli-consulting.fr" 
            className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <Mail className="w-5 h-5" />
            </div>
            <span>contact@mesli-consulting.fr</span>
          </a>
          <a 
            href="tel:+33123456789" 
            className="flex items-center gap-3 text-slate-200 hover:text-white transition-colors group"
          >
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
              <Phone className="w-5 h-5" />
            </div>
            <span>+33 1 23 45 67 89</span>
          </a>
        </div>
      </div>
    </section>
  );
}
