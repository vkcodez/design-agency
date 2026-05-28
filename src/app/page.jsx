import { DarkModeProvider } from '../DarkModeContext';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Portfolio from '../components/Portfolio';
import Contact from '../components/Contact';
import Footer from '../components/Footer';

/**
 * Home Page — Design Agency Homepage
 * All section components are Client Components ("use client") because they
 * use React hooks and Framer Motion animations.
 */
export default function Home() {
  return (
    <DarkModeProvider>
      <div className="min-h-screen bg-white text-black dark:bg-black dark:text-white transition-colors duration-300">
        <Navbar />
        <main>
          <Hero />
          <Services />
          <Portfolio />
          <Contact />
        </main>
        <Footer />
      </div>
    </DarkModeProvider>
  );
}
