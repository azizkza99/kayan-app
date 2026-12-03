import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import Security from '@/components/Security';
import DemoForm from '@/components/DemoForm';
import Footer from '@/components/Footer';
import LanguageProvider from '@/LanguageProvider';

export default function App() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-paper text-ink antialiased">
        <Navbar />
        <main>
          <Hero />
          <Features />
          <HowItWorks />
          <Security />
          <DemoForm />
        </main>
        <Footer />
      </div>
    </LanguageProvider>
  );
}
