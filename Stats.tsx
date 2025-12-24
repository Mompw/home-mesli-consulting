import statsImage from 'figma:asset/f8930f16dfd8a9c5daf33db84b517f057a86c3b7.png';

export default function Stats() {
  return (
    <section className="py-20 bg-muted">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Notre performance en chiffres
          </h2>
          <p className="text-xl text-muted-foreground">
            En contrôle de projet et gestion des contrats
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <img 
            src={statsImage} 
            alt="Nos statistiques : 152+ projets, 425+ clients, 33+ pays où nous intervenons" 
            className="w-full h-auto"
          />
        </div>
      </div>
    </section>
  );
}