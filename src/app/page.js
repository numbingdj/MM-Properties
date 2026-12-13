import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProofStrip from './components/SocialProofStrip';
import TrustedBy from './components/TrustedBy';
import HowItWorks from './components/HowItWorks';
import InlineCTA from './components/InlineCTA';
import Services from './components/Services';
import MumbaiLocations from './components/MumbaiLocations';
import FeaturedFlats from './components/FeaturedFlats';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import ResourcesPreview from './components/ResourcesPreview';
import Footer from './components/Footer';
import MobileStickyBar from './components/MobileStickyBar';
import WhatsAppFloat from './components/WhatsAppFloat';
import JsonLd from './components/JsonLd';
import { HOME_FAQS } from '@/data/areas';
import { buildFaqJsonLd } from '@/lib/seo/schema';

export const dynamic = 'force-dynamic';

export default function Home() {
  return (
    <>
      <JsonLd data={buildFaqJsonLd(HOME_FAQS)} />
      <Navbar />
      <main id="main-content">
        <Hero />
        <SocialProofStrip />
        <TrustedBy />
        <HowItWorks />
        <InlineCTA headline="Not sure where to begin? Start with a free property consultation" />
        <Services />
        <MumbaiLocations />
        <FeaturedFlats />
        <WhyChooseUs />
        <InlineCTA headline="Ready to make a considered property decision?" variant="dark" />
        <Testimonials />
        <ResourcesPreview />
        <FAQ />
      </main>
      <Footer />
      <MobileStickyBar />
      <WhatsAppFloat />
    </>
  );
}
