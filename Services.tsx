import { Clipboard, Target, GraduationCap, FileText } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Clipboard,
      title: 'Direction de projet & PMO',
      description: 'Assurez la gouvernance de vos chantiers majeurs avec nos experts dédiés',
      color: '#f97316',
      cta: 'Découvrir nos services PMO',
    },
    {
      icon: Target,
      title: 'Planification & Risques',
      description: 'Sécurisez vos jalons critiques par une anticipation rigoureuse des risques opérationnels',
      color: '#0a2540',
      cta: 'Optimiser votre planification',
    },
    {
      icon: GraduationCap,
      title: 'Formations Expert',
      description: 'Montez en compétence sur Primavera P6 et MS Project avec des cas pratiques métiers',
      color: '#64748b',
      cta: 'Consulter le catalogue',
    },
    {
      icon: FileText,
      title: 'Gestion des contrats',
      description: 'Optimisez votre contract management pour prévenir les litiges et garantir la rentabilité',
      color: '#059669',
      cta: 'Sécuriser vos contrats',
    },
  ];

  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Les 4 Piliers de Notre Expertise
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Des solutions concrètes et éprouvées pour vos projets industriels critiques
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-1 flex flex-col"
              >
                <div 
                  className="w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300"
                  style={{ backgroundColor: service.color + '15' }}
                >
                  <Icon 
                    className="w-8 h-8"
                    style={{ color: service.color }}
                  />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-primary">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-6 flex-grow">
                  {service.description}
                </p>
                <button 
                  className="text-sm font-semibold hover:underline transition-all inline-flex items-center gap-2 mt-auto"
                  style={{ color: service.color }}
                >
                  {service.cta}
                  <span>→</span>
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}