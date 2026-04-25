import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { Features } from './components/Features';
import { HowItWorks } from './components/HowItWorks';
import { Applications } from './components/Applications';
import { AboutUs } from './components/AboutUs';
import { Specs } from './components/Specs';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
         <Hero />
         <Products />
         <Features />
         <HowItWorks />
         <Applications />
         <AboutUs />
         <Specs />
         <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
