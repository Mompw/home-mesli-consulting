import { Quote } from 'lucide-react';

export default function Testimonials() {
  const testimonials = [
    {
      name: 'Christophe LEGROS',
      company: 'COFELY ENDEL',
      text: 'Nous avons fait appel à MESLI CONSULTING afin de prendre en charge le planning complet du lot tuyauterie de l\'EPR de Flamanville sur Primavera P6 à la fois sur la partie planification stratégique comme planification opérationnelle. La complexité du projet, le nombre d\'intervenants et la charge de travail ont nécessité une très forte implication des équipes MESLI CONSULTING qui ont toujours su répondre présent de même que la direction qui a toujours été présente à nos cotés, sur site et auprès du client dans les moments les plus critiques et sait rester à l\'écoute du client et être force de proposition.',
    },
    {
      name: 'Claude CRESPEAU',
      company: 'NP Areva',
      text: 'À travers une prestation complète en planification, MESLI Consulting est animée par la volonté de satisfaire ses clients en leur apportant des solutions optimisées. Sa très bonne maîtrise du logiciel Primavera a notamment permis de contribuer avec succès à une solution de planification du projet DUKOVANY. Cela reste un exemple dans la rénovation du contrôle-commande de centrales nucléaires de par sa complexité et sa durée. Son expérience et ses compétences techniques associées à son sens du relationnel en font un partenaire de qualité.',
    },
    {
      name: 'Olivier COL',
      company: 'Chef de projets - Pipelines et installations',
      text: 'Après avoir suivi trois formations complémentaires réparties sur six jours, j\'ai véritablement compris la différence entre réaliser un projet et construire un projet de manière professionnelle. Les méthodes et outils enseignés sont applicables à tous types de projets, quels qu\'en soient la taille ou le secteur. La formation met l\'accent sur la rigueur organisationnelle, la structuration des équipes et la discipline de management nécessaires pour atteindre un résultat optimal. Une telle formation, conçue sur mesure (ad hoc), offre la flexibilité d\'une mise en œuvre du change management adaptée à chaque organisation. En résumé, une formation incontournable pour quiconque évolue dans le domaine des grands projets d\'infrastructure.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Témoignages Clients
          </h3>
          <p className="text-xl text-muted-foreground">
            Ce que nos clients disent de notre expertise
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-muted rounded-xl p-8 shadow-md hover:shadow-xl transition-all duration-300 relative"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-accent/20" />
              <div className="relative z-10">
                <p className="text-muted-foreground mb-6 leading-relaxed text-sm italic">
                  "{testimonial.text}"
                </p>
                <div className="border-t border-gray-200 pt-4">
                  <p className="font-semibold text-primary">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}