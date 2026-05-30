import './index.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DualPromise from './components/DualPromise';
import ServicesOverview from './components/ServicesOverview';
import HowWeWork from './components/HowWeWork';
import WhyCodeRepo from './components/WhyCodeRepo';
import GlobalPresence from './components/GlobalPresence';
import ClientLogos from './components/ClientLogos';
import Testimonials from './components/Testimonials';
import BlogPreview from './components/BlogPreview';
import CTABanner from './components/CTABanner';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <DualPromise />
        <ServicesOverview />
        <HowWeWork />
        <WhyCodeRepo />
        <GlobalPresence />
        <ClientLogos />
        <Testimonials />
        <BlogPreview />
        <CTABanner />
      </main>
      <Footer />
    </div>
  );
}
