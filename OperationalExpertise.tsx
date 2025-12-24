export default function OperationalExpertise() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-8 text-center">
            Une expertise opérationnelle pour garantir vos jalons critiques
          </h2>

          <div className="text-lg text-muted-foreground leading-relaxed space-y-6 mb-12">
            <p>
              Experts en Contrôle de Projet et en Contract Management, nous ne nous contentons pas de suivre vos chantiers : <strong className="text-primary">nous les sécurisons</strong>. MESLI Consulting déploie des consultants seniors capables d'anticiper les dérives dès la phase d'appel d'offres.
            </p>
            <p className="text-xl font-semibold" style={{ color: '#f97316' }}>
              Oubliez les plannings statiques. Nous nous concentrons sur la maîtrise du chemin critique.
            </p>
          </div>

          {/* Key Points */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-muted rounded-xl p-8 border-l-4 border-accent">
              <h3 className="text-2xl font-bold text-primary mb-4">
                Protégez vos marges par un Contract Management préventif
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                De la signature à la réception finale, nous structurons chaque étape pour éviter le "naufrage" financier.
              </p>
            </div>

            <div className="rounded-xl p-8 border-l-4 border-accent" style={{ backgroundColor: '#0a2540' }}>
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#f97316' }}>
                Solutions de pilotage : Transformez vos données en décisions
              </h3>
              <p className="text-gray-200 leading-relaxed">
                Partenaire Deltek et Oracle : Primavera P6, Risk Analysis, Deltek Acumen et Aconex.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}