import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { About } from './components/About';
import FloatingActions from './components/FloatingActions';
import { Services } from './components/Services';
import { Gallery } from './components/Gallery';
import { Testimonials } from './components/Testimonials';
import { Footer } from './components/Footer';
import { ServiceModal } from './components/ServiceModal';
import ContactModal from './components/ContactModal';
import { Service } from './data/services';
import { ChevronUp } from 'lucide-react';
import DarkVariantExample from './components/DarkVariantExample';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [isServiceModalOpen, setIsServiceModalOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // 🔹 Contact Modal State
  const [showContactModal, setShowContactModal] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleServiceClick = (service: Service) => {
    setSelectedService(service);
    setIsServiceModalOpen(true);
  };

  const handleCloseServiceModal = () => {
    setIsServiceModalOpen(false);
    setTimeout(() => setSelectedService(null), 300);
  };

  const scrollToTop = () => {
    $('html, body').animate({ scrollTop: 0 }, 800);
  };

  return (
    <div className="min-h-screen">
      {/* 🔹 Header with Contact Popup Trigger */}
      <Header onContactClick={() => setShowContactModal(true)} />

      <FloatingActions />
      <DarkVariantExample />
      <Services onServiceClick={handleServiceClick} />
      <About />
      
      <Gallery />
      <Testimonials />

      {/* ❌ REMOVE normal Contact section */}
      {/* <Contact /> */}

      <Footer />

      {/* 🔹 Service Modal */}
      <ServiceModal
        service={selectedService}
        isOpen={isServiceModalOpen}
        onClose={handleCloseServiceModal}
      />

      {/* 🔹 Contact Popup Modal */}
      <ContactModal
        show={showContactModal}
        onClose={() => setShowContactModal(false)}
      />

      {/* 🔹 Scroll To Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 bg-rose-600 text-white p-4 rounded-full shadow-lg hover:bg-rose-700 transition-all duration-300 hover:scale-110 z-30"
          aria-label="Scroll to top"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
}

export default App;
