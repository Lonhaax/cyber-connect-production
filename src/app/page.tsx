import Navbar   from '@/components/Navbar';
import Hero      from '@/components/Hero';
import Ticker    from '@/components/Ticker';
import About     from '@/components/About';
import Services  from '@/components/Services';
import NetworkMap from '@/components/NetworkMap';
import Shop      from '@/components/Shop';
import Contact   from '@/components/Contact';
import Footer    from '@/components/Footer';
import MatrixRain from '@/components/MatrixRain';

export default function HomePage() {
  return (
    <>
      <MatrixRain />
      <Navbar />
      <main>
        <Hero />
        <Ticker />
        <About />
        <Services />
        <NetworkMap />
        <Shop />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
