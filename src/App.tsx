import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Problem } from './components/Problem';
import { HowItWorks } from './components/HowItWorks';
import { Product } from './components/Product';
import { TrustNetwork } from './components/TrustNetwork';
import { LocalAI } from './components/LocalAI';
import { Roadmap } from './components/Roadmap';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Product />
        <TrustNetwork />
        <LocalAI />
        <Roadmap />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
