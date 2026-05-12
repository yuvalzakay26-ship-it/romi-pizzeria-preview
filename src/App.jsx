import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Why from './components/Why';
import Menu from './components/Menu';
import DeliveryZones from './components/DeliveryZones';
import Hours from './components/Hours';
import Contact from './components/Contact';
import Footer from './components/Footer';
import { useReveal } from './lib/useReveal';

export default function App() {
  useReveal();
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Why />
        <Menu />
        <DeliveryZones />
        <Hours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
