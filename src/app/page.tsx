import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Services } from '@/components/Services';
import { Collections } from '@/components/Collections';
import { Pricing } from '@/components/Pricing';
import { Testimonials } from '@/components/Testimonials';
import { Partners } from '@/components/Partners';
import { Events } from '@/components/Events';
import { FAQ } from '@/components/FAQ';
import { Careers } from '@/components/Careers';
import { Contact } from '@/components/Contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Collections />
        <Pricing />
        <Testimonials />
        <Partners />
        <Events />
        <FAQ />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
