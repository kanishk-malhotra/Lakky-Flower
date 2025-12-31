import { Flower2, Phone, Mail, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <Flower2 className="text-rose-500" size={32} />
              <div>
                <h3 className="text-xl font-bold text-white">Lakky Flower Works</h3>
                <p className="text-xs text-gray-400">Making Moments Memorable</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              Professional flower and event decoration services for all occasions. Creating beautiful memories since 10+ years.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-rose-500 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-rose-500 transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-rose-500 transition-colors">Services</a></li>
              <li><a href="#gallery" className="hover:text-rose-500 transition-colors">Gallery</a></li>
              <li><a href="#contact" className="hover:text-rose-500 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Our Services</h4>
            <ul className="space-y-2 text-sm">
              <li>Wedding Decoration</li>
              <li>Car Decoration</li>
              <li>Birthday Party</li>
              <li>Home & Office</li>
              <li>Religious Events</li>
              <li>Festival Decoration</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <MapPin className="text-rose-500 mr-2 flex-shrink-0" size={18} />
                <span>Your City Name</span>
              </li>
              <li className="flex items-start">
                <Phone className="text-rose-500 mr-2 flex-shrink-0" size={18} />
                <a href="tel:+919999999999" className="hover:text-rose-500 transition-colors">
                  +91 XXXXXXXXXX
                </a>
              </li>
              <li className="flex items-start">
                <Mail className="text-rose-500 mr-2 flex-shrink-0" size={18} />
                <a href="mailto:info@lakkyflowerworks.com" className="hover:text-rose-500 transition-colors">
                  info@lakkyflowerworks.com
                </a>
              </li>
            </ul>

            <div className="flex space-x-4 mt-6">
              <a href="#" className="hover:text-rose-500 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-rose-500 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-rose-500 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="text-center text-sm">
            <p className="mb-2">
              Lakky Flower Works - Best Flower Decorator Near You | Wedding Decoration | Car Decoration | Event Decoration
            </p>
            <p className="text-gray-500">
              &copy; {currentYear} Lakky Flower Works. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
