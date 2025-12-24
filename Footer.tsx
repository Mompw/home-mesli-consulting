import mesliLogoLight from "figma:asset/f13d7266c8267becd1fe626fb97f43fa4b0a1ead.png";

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="col-span-2">
            <div className="mb-4">
              <img 
                src={mesliLogoLight} 
                alt="MESLI Consulting" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-slate-300 text-sm leading-relaxed max-w-md">
              Cabinet de conseil spécialisé en gestion de projets industriels critiques en France ou à l'international. Expertise PMO, planification et formation sur Primavera P6 et MS Project.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-accent transition-colors">Direction de projet</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">PMO & Gouvernance</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Planification</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Formations</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Informations</h4>
            <ul className="space-y-2 text-sm text-slate-300">
              <li><a href="#" className="hover:text-accent transition-colors">Mentions légales</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Confidentialité</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">CGV</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-white/10 pt-8 text-center text-sm text-slate-400">
          <p>&copy; {new Date().getFullYear()} MESLI Consulting. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}