import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Products from '@/components/Products';
import WhySangamam from '@/components/WhySangamam';
import Certifications from '@/components/Certifications';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Sangamam - Pure Natural Products from Farmers | Cold Pressed Oils</title>
        <meta 
          name="description" 
          content="Sangamam Ulavar Urpatthiyalargal Company Limited - 100% natural cold pressed oils, brown sugar, and organic products directly from farmers. FSSAI certified." 
        />
        <meta name="keywords" content="cold pressed oil, coconut oil, groundnut oil, sesame oil, organic products, natural products, farmer products, Tamil Nadu" />
        <link rel="canonical" href="https://sangamam.com" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Sangamam - Pure Natural Products from Farmers" />
        <meta property="og:description" content="100% natural cold pressed oils and organic products directly from farmers." />
        <meta property="og:type" content="website" />
        
        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Sangamam Ulavar Urpatthiyalargal Company Limited",
            "description": "Farmer-owned company producing 100% natural cold pressed oils and organic products",
            "url": "https://sangamam.com",
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        <main>
          <Hero />
          <Products />
          <WhySangamam />
          <Certifications />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
