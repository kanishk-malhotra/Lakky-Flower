import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const galleryImages = [
  { url: 'https://images.pexels.com/photos/14745477/pexels-photo-14745477.jpeg', title: 'Car Decoration' },
  { url: 'https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg', title: 'Wedding Decoration' },
  { url: 'https://images.pexels.com/photos/19481253/pexels-photo-19481253.jpeg', title: 'Birthday Party' },
  { url: 'https://images.pexels.com/photos/13725452/pexels-photo-13725452.jpeg', title: 'Religious Event' },
  { url: 'https://images.pexels.com/photos/2306277/pexels-photo-2306277.jpeg', title: 'Wedding Decoration' },
  { url: 'https://images.pexels.com/photos/23953042/pexels-photo-23953042.jpeg', title: 'Religious Event' },
  { url: 'https://images.pexels.com/photos/15954483/pexels-photo-15954483.jpeg', title: 'Home Decoration' },
  { url: 'https://images.pexels.com/photos/20379973/pexels-photo-20379973.jpeg', title: 'Religious Event' },
];

export function Gallery() {
  const itemsRef = useRef<HTMLDivElement[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  /* Intersection animation */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('slide-up');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    itemsRef.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  /* Keyboard controls */
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === 'Escape') setIsOpen(false);
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen]);

  /* AUTO SLIDE */
  useEffect(() => {
    if (!isOpen) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % galleryImages.length);
    }, 3000); // change speed here

    return () => clearInterval(interval);
  }, [isOpen]);

  const openModal = (index: number) => {
    setCurrentIndex(index);
    setIsOpen(true);
  };

  const nextImage = () =>
    setCurrentIndex((prev) => (prev + 1) % galleryImages.length);

  const prevImage = () =>
    setCurrentIndex((prev) =>
      prev === 0 ? galleryImages.length - 1 : prev - 1
    );

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="container mx-auto px-4">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Our Work Gallery
          </h2>
          <div className="w-24 h-1 bg-rose-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Take a look at our recent decoration projects.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              ref={(el) => (itemsRef.current[index] = el!)}
              onClick={() => openModal(index)}
              className="relative h-[250px] overflow-hidden rounded-lg shadow-lg cursor-pointer group"
            >
              <img
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 flex items-center justify-center transition">
                <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100">
                  {image.title}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* POPUP / CAROUSEL */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center">

          {/* Close */}
          <button
            onClick={() => setIsOpen(false)}
            className="absolute top-6 right-6 text-white hover:text-rose-500"
          >
            <X size={32} />
          </button>

          {/* Prev */}
          <button
            onClick={prevImage}
            className="absolute left-6 text-white hover:text-rose-500"
          >
            <ChevronLeft size={40} />
          </button>

          {/* Image */}
          <div className="max-w-4xl w-full px-4 text-center">
            <img
              src={galleryImages[currentIndex].url}
              alt={galleryImages[currentIndex].title}
              className="max-h-[80vh] mx-auto rounded-lg shadow-xl"
            />
            <p className="text-white mt-4 text-lg">
              {galleryImages[currentIndex].title}
            </p>
          </div>

          {/* Next */}
          <button
            onClick={nextImage}
            className="absolute right-6 text-white hover:text-rose-500"
          >
            <ChevronRight size={40} />
          </button>
        </div>
      )}
    </section>
  );
}
