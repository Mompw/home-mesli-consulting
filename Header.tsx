import { Languages } from 'lucide-react';
import mesliLogoDark from "figma:asset/26683fe5bc1848b19a50bbb0443c61a8ddd15f71.png";

export default function Header() {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <img 
              src={mesliLogoDark} 
              alt="MESLI Consulting" 
              className="h-12 w-auto"
            />
          </div>

          {/* Navigation */}
          <nav className="hidden lg:flex items-center gap-6">
            <a href="#activites" className="text-white hover:text-accent transition-colors text-sm">Nos activités</a>
            <a href="#formations" className="text-white hover:text-accent transition-colors text-sm">Nos formations</a>
            <a href="#cas-usage" className="text-white hover:text-accent transition-colors text-sm">Nos Cas d'usage</a>
            <a href="#faq" className="text-white hover:text-accent transition-colors text-sm">FAQ</a>
            <a href="#blog" className="text-white hover:text-accent transition-colors text-sm">Blog</a>
            <a href="#societe" className="text-white hover:text-accent transition-colors text-sm">La société</a>
            <a href="#carriere" className="text-white hover:text-accent transition-colors text-sm">Carrière</a>
            
            {/* Language Switcher */}
            <button className="flex items-center gap-2 text-white hover:text-accent transition-colors text-sm">
              <Languages className="w-5 h-5" />
              <span className="text-2xl leading-none">🇬🇧</span>
            </button>
            
            <button className="px-6 py-2 rounded-lg transition-all font-semibold shadow-lg text-white hover:opacity-90" style={{ backgroundColor: '#f97316' }}>
              Contact
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}