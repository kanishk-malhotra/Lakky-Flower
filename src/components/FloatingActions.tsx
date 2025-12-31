import { Phone, MessageCircle } from 'lucide-react';

const FloatingActions = () => {
  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-4">
      
      {/* Call Button */}
      <a
        href="tel:+919999999999"
        className="flex items-center gap-3 bg-rose-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-rose-700 transition-all duration-300"
      >
        <Phone size={20} /> 
      </a>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-3 bg-green-600 text-white px-4 py-3 rounded-full shadow-lg hover:bg-green-700 transition-all duration-300"
      >
        <MessageCircle size={20} />
      </a>

    </div>
  );
};

export default FloatingActions;
