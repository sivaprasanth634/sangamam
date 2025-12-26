import { useLanguage } from '@/contexts/LanguageContext';
import { Leaf, Factory, Users, Shield } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const WhySangamam = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const reasons = [
    {
      icon: Leaf,
      titleKey: 'why.natural',
      descKey: 'why.naturalDesc',
      color: 'bg-primary',
    },
    {
      icon: Factory,
      titleKey: 'why.traditional',
      descKey: 'why.traditionalDesc',
      color: 'bg-secondary',
    },
    {
      icon: Users,
      titleKey: 'why.farmer',
      descKey: 'why.farmerDesc',
      color: 'bg-accent',
    },
    {
      icon: Shield,
      titleKey: 'why.quality',
      descKey: 'why.qualityDesc',
      color: 'bg-primary',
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
    <section id="about" ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {t('why.title')}
          </h2>
          <p className={`text-muted-foreground text-lg transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {t('why.subtitle')}
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;
            return (
              <div
                key={reason.titleKey}
                className={`group relative flex gap-6 p-8 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-1 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Icon */}
                <div className={`flex-shrink-0 w-16 h-16 rounded-2xl ${reason.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-8 h-8 text-primary-foreground" />
                </div>

                {/* Content */}
                <div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                    {t(reason.titleKey)}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t(reason.descKey)}
                  </p>
                </div>

                {/* Hover Gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhySangamam;
