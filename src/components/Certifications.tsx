import { useLanguage } from '@/contexts/LanguageContext';
import { Award, FileCheck, BadgeCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const Certifications = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const certifications = [
    {
      icon: FileCheck,
      titleKey: 'cert.fssai',
      value: '12424003000087',
      color: 'from-primary to-primary/80',
    },
    {
      icon: BadgeCheck,
      titleKey: 'cert.gst',
      value: '33ABBCS1609Q1Z6',
      color: 'from-secondary to-secondary/80',
    },
    {
      icon: Award,
      titleKey: 'cert.quality',
      value: '✓',
      color: 'from-accent to-accent/80',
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
    <section ref={sectionRef} className="section-padding bg-muted/30">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {t('cert.title')}
          </h2>
          <p className={`text-muted-foreground text-lg transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {t('cert.subtitle')}
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div
                key={cert.titleKey}
                className={`group relative text-center p-8 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-2 overflow-hidden ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {/* Icon */}
                <div className={`inline-flex w-20 h-20 rounded-2xl bg-gradient-to-br ${cert.color} items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="w-10 h-10 text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                  {t(cert.titleKey)}
                </h3>
                <p className="text-primary font-mono text-lg font-medium">
                  {cert.value}
                </p>

                {/* Decorative Ring */}
                <div className="absolute -inset-px rounded-2xl border-2 border-transparent group-hover:border-primary/20 transition-colors duration-500" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
