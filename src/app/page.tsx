import HeroSection from "@/components/HeroSection";
import Navbar from "@/components/Navbar";
import AboutMe from "@/components/AboutMe";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import StickyIcons from "@/components/StickyIcons";
import AccessibilityWidget from "@/components/AccessibilityWidget";
import { EMAIL, INSTAGRAM_URL } from "@/lib/site";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: "ספיר ג׳רבי",
      jobTitle: "מדריכת התפתחות תינוקות ויועצת שינה הוליסטית",
      email: EMAIL,
      url: "https://www.sapirgerbi.com",
      sameAs: [INSTAGRAM_URL],
    },
    {
      "@type": "LocalBusiness",
      name: "ספירלה",
      description:
        "ליווי מקצועי ורגיש לאימהות ותינוקות בגילאי 0-2 - סדנאות התפתחות, פגישות פרטניות וייעוץ שינה בגישה הוליסטית.",
      email: EMAIL,
      url: "https://www.sapirgerbi.com",
      areaServed: "השרון",
      founder: { "@type": "Person", name: "ספיר ג׳רבי" },
      sameAs: [INSTAGRAM_URL],
    },
  ],
};

export default function Home() {
  return (
    <div id="top">
      <a className="skip-link" href="#main-content">
        דילוג לתוכן העיקרי
      </a>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <AboutMe />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <StickyIcons />
      <AccessibilityWidget />
    </div>
  );
}
