import { useEffect, useRef } from 'react';
import { Star } from 'lucide-react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

import totalLogo from 'figma:asset/9e26bb6ccc0f2115b4ad9092f1276efcc9a19d36.png';
import edfLogo from 'figma:asset/794ba3ff063c22349183a18caa28da4cd4a90edf.png';
import arevaLogo from 'figma:asset/1cd6f2590f964930d6a42e5e9cc08e7847a76c9e.png';

export default function TrustBanner() {
  const partners = [
    { name: 'Total', logo: totalLogo },
    { name: 'EDF', logo: edfLogo },
    { name: 'Areva', logo: arevaLogo },
    { name: 'Total', logo: totalLogo },
    { name: 'EDF', logo: edfLogo },
    { name: 'Areva', logo: arevaLogo },
  ];

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
        }
      }
    ]
  };

  return (
    <section className="bg-white border-y border-gray-200 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-primary text-center mb-8">
          Ils nous font confiance
        </h2>
        
        <div className="mb-8">
          <Slider {...sliderSettings}>
            {partners.map((partner, index) => (
              <div key={index} className="px-4">
                <div className="flex items-center justify-center h-24 bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                  <img 
                    src={partner.logo} 
                    alt={partner.name} 
                    className="max-h-16 max-w-[80%] object-contain"
                  />
                </div>
              </div>
            ))}
          </Slider>
        </div>

        {/* Rating */}
        <div className="flex justify-center">
          <div className="flex items-center gap-4 bg-muted px-6 py-3 rounded-lg">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-accent text-accent"
                />
              ))}
            </div>
            <div className="border-l border-gray-300 pl-4">
              <div className="font-semibold text-lg">4.9/5</div>
              <div className="text-xs text-muted-foreground whitespace-nowrap">
                Par des experts vérifiés
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}