import { useEffect } from 'react';
import { X } from 'lucide-react';
import { Service } from '../data/services';

interface ServiceModalProps {
  service: Service | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ServiceModal({ service, isOpen, onClose }: ServiceModalProps) {
  useEffect(() => {
    if (isOpen) {
      const $modal = $('.modal-overlay');
      $modal.fadeIn(300);
      $('.modal-content').addClass('slide-up');
      $('body').css('overflow', 'hidden');
    } else {
      $('body').css('overflow', 'auto');
    }
  }, [isOpen]);

  if (!service || !isOpen) return null;

  const handleClose = () => {
    const $modal = $('.modal-overlay');
    $modal.fadeOut(300, () => {
      onClose();
    });
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  return (
    <div
      className="modal-overlay fixed inset-0 bg-black bg-opacity-75 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      style={{ display: 'none' }}
    >
      <div className="modal-content bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex justify-between items-center z-10">
          <h2 className="text-3xl font-bold text-gray-800">{service.title}</h2>
          <button
            onClick={handleClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        <div className="p-6">
          <p className="text-lg text-gray-600 mb-6">{service.description}</p>

          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Our Services Include:</h3>
            <ul className="grid md:grid-cols-2 gap-3">
              {service.items.map((item, index) => (
                <li key={index} className="flex items-center text-gray-700">
                  <span className="w-2 h-2 bg-rose-500 rounded-full mr-3"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {service.images.map((image, index) => (
                <div
                  key={index}
                  className="gallery-item aspect-square overflow-hidden rounded-lg shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <img
                    src={image}
                    alt={`${service.title} ${index + 1}`}
                    className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            
          </div>
        </div>
      </div>
    </div>
  );
}
