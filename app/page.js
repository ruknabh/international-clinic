import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import Services from '@/components/services';
import Dentists from '@/components/dentists';
import BeforeAfter from '@/components/before-after';
import Gallery from '@/components/gallery';
import Testimonials from '@/components/testimonials';
import AppointmentCTA from '@/components/appointment-cta';
import Footer from '@/components/footer';
import Contact from '@/components/contact';

function App() {
  return (
    <main className="min-h-screen bg-[#F8FBFF] overflow-x-hidden">
      <Navbar />
      <Hero />
      <Services />
      <Dentists />
      <BeforeAfter />
      <Gallery />
      <Testimonials />
      <AppointmentCTA />
      <Contact />
      <Footer />
    </main>
  );
}

export default App;
