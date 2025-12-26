import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'en' | 'ta';

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.products': 'Products',
    'nav.about': 'About Us',
    'nav.contact': 'Contact',
    
    // Hero
    'hero.tagline': 'Pure. Natural. Directly from Farmers.',
    'hero.subtitle': 'Experience the authentic taste of tradition with our cold-pressed oils and natural products, crafted with love by local farmers.',
    'hero.viewProducts': 'View Products',
    'hero.contactUs': 'Contact Us',
    
    // Products
    'products.title': 'Our Natural Products',
    'products.subtitle': 'Handcrafted with traditional methods, delivered fresh from farms',
    'products.badge': '100% Natural & Chemical Free',
    'products.coconutOil': 'Coconut Oil (Cold Pressed)',
    'products.coconutOilDesc': 'Pure coconut oil extracted using traditional wooden press method. Rich in nutrients and aroma.',
    'products.groundnutOil': 'Groundnut Oil (Cold Pressed)',
    'products.groundnutOilDesc': 'Premium quality groundnut oil, perfect for cooking. Retains natural flavor and nutrients.',
    'products.sesameOil': 'Sesame Oil (Cold Pressed)',
    'products.sesameOilDesc': 'Traditional gingelly oil pressed fresh. Ideal for South Indian cooking.',
    'products.brownSugar': 'Brown Sugar / Country Sugar',
    'products.brownSugarDesc': 'Natural unrefined country sugar with minerals intact. Healthier alternative.',
    'products.fodder': 'Fodder',
    'products.fodderDesc': 'High-quality nutritious fodder for cattle. Promotes healthy livestock.',
    'products.fertilizers': 'Natural Fertilizers',
    'products.fertilizersDesc': 'Organic fertilizers for sustainable farming. Chemical-free soil enrichment.',
    'products.pesticides': 'Herbal Pesticides',
    'products.pesticidesDesc': 'Natural pest control solutions. Safe for crops and environment.',
    
    // Why Sangamam
    'why.title': 'Why Choose Sangamam?',
    'why.subtitle': 'Committed to purity, tradition, and farmer welfare',
    'why.natural': '100% Natural Products',
    'why.naturalDesc': 'No chemicals, no preservatives, no adulteration. Pure as nature intended.',
    'why.traditional': 'Cold Pressed Methods',
    'why.traditionalDesc': 'Traditional wooden press (Marachekku) preserves nutrients and authentic taste.',
    'why.farmer': 'Farmer Owned Company',
    'why.farmerDesc': 'Directly supporting local farmers and their families with fair prices.',
    'why.quality': 'Quality Assured',
    'why.qualityDesc': 'FSSAI certified with strict quality control at every step.',
    
    // Certifications
    'cert.title': 'Certifications & Trust',
    'cert.subtitle': 'Licensed, certified, and trusted by thousands',
    'cert.fssai': 'FSSAI License',
    'cert.gst': 'GST Registered',
    'cert.quality': 'Quality Certified',
    
    // Contact
    'contact.title': 'Get in Touch',
    'contact.subtitle': 'We would love to hear from you',
    'contact.address': 'Address',
    'contact.phone': 'Phone Number',
    'contact.whatsapp': 'WhatsApp Us',
    'contact.email': 'Email',
    
    // Footer
    'footer.tagline': 'Pure. Natural. Farmer Owned.',
    'footer.rights': 'All Rights Reserved.',
    'footer.quickLinks': 'Quick Links',
    'footer.followUs': 'Follow Us',
  },
  ta: {
    // Navigation
    'nav.home': 'முகப்பு',
    'nav.products': 'தயாரிப்புகள்',
    'nav.about': 'எங்களைப் பற்றி',
    'nav.contact': 'தொடர்பு',
    
    // Hero
    'hero.tagline': 'விவசாயிகளிடமிருந்து நேரடியாக – 100% இயற்கை',
    'hero.subtitle': 'மரச்செக்கு எண்ணெய்கள் மற்றும் இயற்கை தயாரிப்புகளின் உண்மையான சுவையை அனுபவியுங்கள், உள்ளூர் விவசாயிகளால் அன்புடன் உருவாக்கப்பட்டது.',
    'hero.viewProducts': 'தயாரிப்புகளை காண',
    'hero.contactUs': 'தொடர்பு கொள்க',
    
    // Products
    'products.title': 'எங்கள் இயற்கை தயாரிப்புகள்',
    'products.subtitle': 'பாரம்பரிய முறைகளில் கைவினையாக, பண்ணைகளிலிருந்து புதியதாக',
    'products.badge': '100% இயற்கை & ரசாயனமற்றது',
    'products.coconutOil': 'தேங்காய் எண்ணெய் (மரச்செக்கு)',
    'products.coconutOilDesc': 'பாரம்பரிய மரச்செக்கு முறையில் பிரித்தெடுக்கப்பட்ட தூய தேங்காய் எண்ணெய்.',
    'products.groundnutOil': 'நிலக்கடலை எண்ணெய் (மரச்செக்கு)',
    'products.groundnutOilDesc': 'சமையலுக்கு ஏற்ற உயர்தர நிலக்கடலை எண்ணெய். இயற்கையான சுவை.',
    'products.sesameOil': 'நல்லெண்ணெய் (மரச்செக்கு)',
    'products.sesameOilDesc': 'புதிதாக பிரித்தெடுக்கப்பட்ட பாரம்பரிய நல்லெண்ணெய். தென்னிந்திய சமையலுக்கு ஏற்றது.',
    'products.brownSugar': 'நாட்டு சர்க்கரை',
    'products.brownSugarDesc': 'தாதுக்கள் அப்படியே உள்ள இயற்கையான சுத்திகரிக்கப்படாத சர்க்கரை.',
    'products.fodder': 'மாட்டு தீவனம்',
    'products.fodderDesc': 'கால்நடைகளுக்கான உயர்தர ஊட்டச்சத்து மிக்க தீவனம்.',
    'products.fertilizers': 'இயற்கை உரங்கள்',
    'products.fertilizersDesc': 'நிலையான விவசாயத்திற்கான கரிம உரங்கள்.',
    'products.pesticides': 'இயற்கை பூச்சிக்கொல்லிகள்',
    'products.pesticidesDesc': 'இயற்கையான பூச்சிக்கொல்லி தீர்வுகள். பயிர்களுக்கும் சுற்றுச்சூழலுக்கும் பாதுகாப்பானது.',
    
    // Why Sangamam
    'why.title': 'ஏன் சங்கமம்?',
    'why.subtitle': 'தூய்மை, பாரம்பரியம் மற்றும் விவசாயி நலனுக்கு அர்ப்பணிப்பு',
    'why.natural': '100% இயற்கை தயாரிப்புகள்',
    'why.naturalDesc': 'ரசாயனங்கள் இல்லை, பதப்படுத்திகள் இல்லை, கலப்படம் இல்லை.',
    'why.traditional': 'மரச்செக்கு முறை',
    'why.traditionalDesc': 'பாரம்பரிய மரச்செக்கு ஊட்டச்சத்துக்களை பாதுகாக்கிறது.',
    'why.farmer': 'விவசாயிகள் நிறுவனம்',
    'why.farmerDesc': 'நியாயமான விலையில் உள்ளூர் விவசாயிகளை நேரடியாக ஆதரிக்கிறது.',
    'why.quality': 'தரம் உத்தரவாதம்',
    'why.qualityDesc': 'FSSAI சான்றிதழ் பெற்ற கடுமையான தர கட்டுப்பாடு.',
    
    // Certifications
    'cert.title': 'சான்றிதழ்கள் & நம்பகத்தன்மை',
    'cert.subtitle': 'உரிமம் பெற்ற, சான்றளிக்கப்பட்ட, ஆயிரக்கணக்கானோரால் நம்பப்படும்',
    'cert.fssai': 'FSSAI உரிமம்',
    'cert.gst': 'GST பதிவு',
    'cert.quality': 'தர சான்றிதழ்',
    
    // Contact
    'contact.title': 'தொடர்பு கொள்ளுங்கள்',
    'contact.subtitle': 'உங்களிடமிருந்து கேட்க விரும்புகிறோம்',
    'contact.address': 'முகவரி',
    'contact.phone': 'தொலைபேசி எண்',
    'contact.whatsapp': 'வாட்ஸ்அப் தொடர்பு',
    'contact.email': 'மின்னஞ்சல்',
    
    // Footer
    'footer.tagline': 'தூய்மை. இயற்கை. விவசாயிகள் சொந்தம்.',
    'footer.rights': 'அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
    'footer.quickLinks': 'விரைவு இணைப்புகள்',
    'footer.followUs': 'எங்களை பின்தொடரவும்',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('en');

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ta' : 'en');
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
