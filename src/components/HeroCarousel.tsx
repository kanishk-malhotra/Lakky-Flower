import { useState } from 'react';
import { Carousel, Button, Modal } from 'react-bootstrap';
import styles from './DarkVariantExample.module.css';

export default function HeroCarousel() {
  const [showContact, setShowContact] = useState(false);

  return (
    <>
      {/* ===== Carousel ===== */}
      <Carousel
        className={styles.carousel}
        data-bs-theme="dark"
        interval={3000}
        ride="carousel"
        pause={false}
        controls
        indicators
        fade
      >
        <Carousel.Item className={styles.carouselItem}>
          <img
            className={`d-block w-100 ${styles.image}`}
            src="https://images.pexels.com/photos/14745477/pexels-photo-14745477.jpeg"
            alt="Car Decoration"
          />
          <Carousel.Caption>
            <h5 style={{ color: '#e11d48' }}>Car Decoration</h5>
            <Button
              variant="danger"
              onClick={() => setShowContact(true)}
            >
              Contact Us
            </Button>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item className={styles.carouselItem}>
          <img
            className={`d-block w-100 ${styles.image}`}
            src="https://images.pexels.com/photos/1616113/pexels-photo-1616113.jpeg"
            alt="Wedding Decoration"
          />
          <Carousel.Caption>
            <h5 style={{ color: '#e11d48' }}>Wedding Decoration</h5>
            <Button
              variant="danger"
              onClick={() => setShowContact(true)}
            >
              Contact Us
            </Button>
          </Carousel.Caption>
        </Carousel.Item>

        <Carousel.Item className={styles.carouselItem}>
          <img
            className={`d-block w-100 ${styles.image}`}
            src="https://images.pexels.com/photos/14457430/pexels-photo-14457430.jpeg"
            alt="Birthday Decoration"
          />
          <Carousel.Caption>
            <h5 style={{ color: '#e11d48' }}>Birthday Decoration</h5>
            <Button
              variant="danger"
              onClick={() => setShowContact(true)}
            >
              Contact Us
            </Button>
          </Carousel.Caption>
        </Carousel.Item>
      </Carousel>

      {/* ===== Contact Popup ===== */}
      <Modal
        show={showContact}
        onHide={() => setShowContact(false)}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>Contact Us</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <form>
            <div className="mb-3">
              <label className="form-label">Name</label>
              <input type="text" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Phone</label>
              <input type="tel" className="form-control" />
            </div>

            <div className="mb-3">
              <label className="form-label">Message</label>
              <textarea className="form-control" rows={3}></textarea>
            </div>
          </form>
        </Modal.Body>

        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowContact(false)}>
            Close
          </Button>
          <Button variant="danger">
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  );
}
