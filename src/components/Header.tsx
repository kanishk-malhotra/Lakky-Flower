import { useState, useEffect } from 'react';
import { Flower2, Menu, X } from 'lucide-react';

type HeaderProps = {
  onContactClick: () => void;
};

export function Header({ onContactClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    $('a[href^="#"]').on('click', function (e) {
      e.preventDefault();
      const target = $(this).attr('href');
      if (target) {
        $('html, body').animate(
          {
            scrollTop: $(target).offset()?.top! - 80
          },
          800
        );
        setIsMobileMenuOpen(false);
      }
    });
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <Flower2 className="text-rose-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Lakky Flower Works</h1>
              <p className="text-xs text-gray-600">Making Moments Memorable</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a
              href="#home"
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              Home
            </a>
            <a
              href="#about"
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              About
            </a>
            <a
              href="#services"
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              Services
            </a>
            <a
              href="#gallery"
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              Gallery
            </a>
            <a
              href="#testimonials"
              className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
            >
              Testimonials
            </a>
            {/* 🔹 CONTACT BUTTON */}
            <button
              onClick={onContactClick}
              className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition-colors font-medium"
            >
              Book Now
            </button>
          </nav>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <nav className="md:hidden pb-4 slide-up">
            <div className="flex flex-col space-y-4">
              <a
                href="#home"
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
              >
                Home
              </a>
              <a
                href="#about"
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
              >
                About
              </a>
              <a
                href="#services"
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
              >
                Services
              </a>
              <a
                href="#gallery"
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
              >
                Gallery
              </a>
              <a
                href="#testimonials"
                className="text-gray-700 hover:text-rose-600 transition-colors font-medium"
              >
                Testimonials
              </a>
              {/* 🔹 MOBILE CONTACT BUTTON */}
              <button
                onClick={() => {
                  onContactClick();
                  setIsMobileMenuOpen(false);
                }}
                className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition-colors font-medium text-center"
              >
                Book Now
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
