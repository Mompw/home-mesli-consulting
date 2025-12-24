import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'Comment garantissez-vous le respect du chemin critique ?',
      answer: 'Par une maîtrise experte de Primavera P6 et une analyse rigoureuse des dépendances.',
      link: 'En savoir plus sur la planification technique →',
    },
    {
      question: 'Intervenez-vous sur des projets déjà en retard ?',
      answer: 'Oui, nous réalisons des audits flash et des plannings de rattrapage (Recovery).',
      link: 'Voir notre expertise en mission OPC →',
    },
    {
      question: 'Vos consultants ont-ils une expérience terrain ?',
      answer: 'Nos experts interviennent directement sur site (EPR, Centrales, Chantiers BTP) pour coller à la réalité opérationnelle.',
      link: 'Découvrir nos secteurs d\'activité →',
    },
    {
      question: 'La formation est-elle adaptée à nos propres projets ?',
      answer: 'Nous concevons des programmes sur-mesure basés sur vos données réelles pour une efficacité immédiate.',
      link: 'Consulter le catalogue formation →',
    },
    {
      question: 'Comment sécurisez-vous la gestion des contrats ?',
      answer: 'Grâce à un Contract Management préventif qui identifie les risques de litiges avant qu\'ils ne surviennent.',
      link: 'Comprendre nos méthodes Contractuelles →',
    },
  ];

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Questions Stratégiques
          </h2>
          <p className="text-xl text-muted-foreground">
            Les réponses concrètes aux enjeux de vos projets critiques
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-muted rounded-lg overflow-hidden border border-gray-200 hover:border-accent transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
              >
                <span className="font-semibold text-lg text-primary pr-8">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-accent flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 pt-2">
                  <p className="text-muted-foreground leading-relaxed mb-3">
                    {faq.answer}
                  </p>
                  <a
                    href="#"
                    className="text-accent hover:underline font-medium inline-flex items-center gap-1"
                  >
                    {faq.link}
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}