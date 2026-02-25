import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import ProductsSection from '../components/ProductsSection';
import ServicesSection from '../components/ServicesSection';

export default function Home() {
  return (
    <div>
      <Hero />
      <AboutSection />
      <ProductsSection />
      <ServicesSection />
    </div>
  );
}
