import domainsImage from 'figma:asset/ab78eb7de26ccd018dd5efcb61e49210ffaa7338.png';

export default function Domains() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Une expertise multisectorielle en environnement critique
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Reconnaissance immédiate de votre secteur d'activité
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <img 
            src={domainsImage} 
            alt="Nos domaines d'expertise : Aéroportuaire, Infrastructures, Dragage, Transports, Nucléaire, BTP, Fondations profondes, Pétrochimie" 
            className="w-full h-auto rounded-lg shadow-lg"
          />
        </div>
      </div>
    </section>
  );
}