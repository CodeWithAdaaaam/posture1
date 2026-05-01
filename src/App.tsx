import { useCustomCursor } from './hooks/useCustomCursor';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Services } from './sections/Services';
import { Founders } from './sections/Founders';
import { Coaches } from './sections/Coaches';
import { Workshops } from './sections/Workshops';
import { Journal } from './sections/Journal';
import { Booking } from './sections/Booking';
import { Footer } from './sections/Footer';

function App() {
  useCustomCursor();
  useSmoothScroll();

  return (
    <div className="relative bg-wine min-h-[100dvh] overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Founders />
        <Coaches />
        <Workshops />
        <Journal />
        <Booking />
      </main>
      <Footer />
    </div>
  );
}

export default App;