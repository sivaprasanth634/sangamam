import { useLanguage } from '@/contexts/LanguageContext';
import { MapPin, Phone, MessageCircle, Mail } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

const Contact = () => {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const contactInfo = [
    {
      icon: MapPin,
      titleKey: 'contact.address',
      value: '2/188 Shop No 1 & 2, Kasi Thottam, Vellamadai, Coimbatore - 641110',
      action: null,
    },
    {
      icon: Phone,
      titleKey: 'contact.phone',
      value: '+91 9385722788',
      action: 'tel:+919385722788',
    },
    {
      icon: MessageCircle,
      titleKey: 'contact.whatsapp',
      value: '+91 9385722788',
      action: 'https://wa.me/919385722788',
      isWhatsapp: true,
    },
    {
      icon: Mail,
      titleKey: 'contact.email',
      value: 'info@sangamam.com',
      action: 'mailto:info@sangamam.com',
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
    <section id="contact" ref={sectionRef} className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />
      
      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className={`font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {t('contact.title')}
          </h2>
          <p className={`text-muted-foreground text-lg transition-all duration-700 delay-100 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            {t('contact.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Cards */}
          <div className="space-y-4">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              const Wrapper = info.action ? 'a' : 'div';
              const wrapperProps = info.action
                ? {
                    href: info.action,
                    target: info.action.startsWith('http') ? '_blank' : undefined,
                    rel: info.action.startsWith('http') ? 'noopener noreferrer' : undefined,
                  }
                : {};

              return (
                <Wrapper
                  key={info.titleKey}
                  {...wrapperProps}
                  className={`group flex items-start gap-4 p-6 rounded-xl bg-card border border-border/50 shadow-soft hover:shadow-elevated transition-all duration-500 hover:-translate-y-1 ${
                    info.action ? 'cursor-pointer' : ''
                  } ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'}`}
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl ${info.isWhatsapp ? 'bg-[#25D366]' : 'bg-primary'} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground mb-1">
                      {t(info.titleKey)}
                    </h3>
                    <p className="text-muted-foreground">
                      {info.value}
                    </p>
                  </div>
                </Wrapper>
              );
            })}
          </div>

          {/* Google Maps Embed */}
          <div
            className={`relative rounded-2xl overflow-hidden bg-card border border-border/50 shadow-soft min-h-[300px] lg:min-h-full transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'}`}
            style={{ transitionDelay: '400ms' }}
          >
            <iframe
              src="https://www.google.com/maps?q=7J3R5X9V%2B3R&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '300px' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[300px] lg:min-h-[500px]"
              title="Sangamam Collective Farming Location"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
