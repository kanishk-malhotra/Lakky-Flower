import { Carousel } from 'react-bootstrap';
import styles from './DarkVariantExample.module.css';

function DarkVariantExample() {
  return (
    <Carousel
      className={styles.carousel}
      data-bs-theme="dark"
      interval={3000}     // 👈 slides every 3 seconds
      ride="carousel"    // 👈 auto start
      pause={false}      // 👈 keep sliding on hover
      controls
      indicators
      fade               // 👈 smooth transition (optional)
    >
      <Carousel.Item className={styles.carouselItem}>
        <img
          className={`d-block w-100 ${styles.image}`}
          src="https://images.pexels.com/photos/14745477/pexels-photo-14745477.jpeg"
          alt="Car Decoration"
        />
        <Carousel.Caption>
          <button
                onClick={() => {
                  onContactClick();
                  setIsMobileMenuOpen(false);
                }}
                className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition-colors font-medium text-center"
              >
                Car Decoration
              </button>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item className={styles.carouselItem}>
        <img
          className={`d-block w-100 ${styles.image}`}
          src="https://images.pexels.com/photos/169198/pexels-photo-169198.jpeg"
          alt="Wedding Decoration"
        />
        <Carousel.Caption>
          <button
                onClick={() => {
                  onContactClick();
                  setIsMobileMenuOpen(false);
                }}
                className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition-colors font-medium text-center"
              >
                Wedding Decoration
              </button>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item className={styles.carouselItem}>
        <img
          className={`d-block w-100 ${styles.image}`}
          src="https://images.pexels.com/photos/14457430/pexels-photo-14457430.jpeg"
          alt="Birthday Decoration"
        />
        <Carousel.Caption>
          <button
                onClick={() => {
                  onContactClick();
                  setIsMobileMenuOpen(false);
                }}
                className="bg-rose-600 text-white px-6 py-2 rounded-lg hover:bg-rose-700 transition-colors font-medium text-center"
              >
                Birthday Decoration
              </button>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default DarkVariantExample;
