import Header from './components/Header';
import Hero from './components/Hero';
import TrustBanner from './components/TrustBanner';
import Domains from './components/Domains';
import Stats from './components/Stats';
import Services from './components/Services';
import OperationalExpertise from './components/OperationalExpertise';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: 'Inter, system-ui, sans-serif' }}>
      <Header />
      <Hero />
      <TrustBanner />
      <Domains />
      <Stats />
      <Services />
      <OperationalExpertise />
      <Testimonials />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}