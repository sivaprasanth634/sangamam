import { useLanguage } from '@/contexts/LanguageContext';
import { Leaf } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import coconutOilImg from '@/assets/coconut-oil.jpg';
import groundnutOilImg from '@/assets/groundnut-oil.jpg';
import sesameOilImg from '@/assets/sesame-oil.jpg';
import brownSugarImg from '@/assets/brown-sugar.jpg';
import fodderImg from '@/assets/fodder.jpg';
import fertilizersImg from '@/assets/fertilizers.jpg';
import pesticidesImg from '@/assets/pesticides.jpg';

const Products = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const products = [
    {
      image: coconutOilImg,
      nameKey: 'products.coconutOil',
      descKey: 'products.coconutOilDesc',
    },
    {
      image: groundnutOilImg,
      nameKey: 'products.groundnutOil',
      descKey: 'products.groundnutOilDesc',
    },
    {
      image: sesameOilImg,
      nameKey: 'products.sesameOil',
      descKey: 'products.sesameOilDesc',
    },
    {
      image: brownSugarImg,
      nameKey: 'products.brownSugar',
      descKey: 'products.brownSugarDesc',
    },
    {
      image: fodderImg,
      nameKey: 'products.fodder',
      descKey: 'products.fodderDesc',
    },
    {
      image: fertilizersImg,
      nameKey: 'products.fertilizers',
      descKey: 'products.fertilizersDesc',
    },
    {
      image: pesticidesImg,
      nameKey: 'products.pesticides',
      descKey: 'products.pesticidesDesc',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="products" ref={sectionRef} className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="badge-natural mb-4 inline-flex">
            <Leaf className="w-4 h-4" />
            {t('products.badge')}
          </span>
          <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {t('products.title')}
          </h2>
          <p className={`text-muted-foreground text-lg transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {t('products.subtitle')}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {products.map((product, index) => (
            <div
              key={product.nameKey}
              className={`group relative bg-card rounded-2xl overflow-hidden border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {/* Product Image */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={t(product.nameKey)}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {t(product.nameKey)}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {t(product.descKey)}
                </p>
              </div>

              {/* Natural Badge */}
              <div className="absolute top-4 right-4 bg-primary/90 text-primary-foreground text-xs font-medium px-3 py-1 rounded-full">
                100% Natural
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
