import { Quote, Star } from 'lucide-react';
import { Carousel } from 'react-bootstrap';

const testimonials = [
  {
    name: 'Priya & Rahul',
    event: 'Wedding Decoration',
    text: 'Lakky Flower Works made our wedding absolutely beautiful. The decoration was classy and elegant. Every detail was perfect, and our guests were amazed by the stunning floral arrangements.',
    rating: 5,
    image: 'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg'
  },
  {
    name: 'Amit Sharma',
    event: 'Car Decoration',
    text: 'Best car decoration service. Very professional and affordable. They decorated my car for my wedding day, and it looked absolutely stunning. Highly recommend their services!',
    rating: 5,
    image: 'https://images.pexels.com/photos/14303555/pexels-photo-14303555.jpeg'
  },
  {
    name: 'Meera Patel',
    event: 'Birthday Party',
    text: 'They transformed my daughter’s birthday party into a magical wonderland. The theme-based decoration was beyond our expectations. Thank you for making her day so special!',
    rating: 5,
    image: 'https://images.pexels.com/photos/1729808/pexels-photo-1729808.jpeg'
  }
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            What Our Clients Say
          </h2>
          <div className="w-24 h-1 bg-rose-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our satisfied customers have to say.
          </p>
        </div>

        <Carousel
          indicators={true}
          controls={true}
          interval={4000}
          pause="hover"
          className="max-w-5xl mx-auto"
        >
          {testimonials.map((testimonial, index) => (
            <Carousel.Item key={index}>
              <div className="flex justify-center px-4">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden max-w-xl w-full">
                  
                  {/* Image */}
                  <div className="relative h-56">
                    <img
                      src={testimonial.image}
                      alt={testimonial.event}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <Quote className="absolute top-4 right-4 text-white opacity-60" size={48} />
                  </div>

                  {/* Content */}
                  <div className="p-6 text-center">
                    <div className="flex justify-center mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} size={20} className="text-yellow-400 fill-current" />
                      ))}
                    </div>

                    <p className="text-gray-700 mb-4 italic">
                      “{testimonial.text}”
                    </p>

                    <div className="border-t pt-4">
                      <p className="font-bold text-gray-800">{testimonial.name}</p>
                      <p className="text-sm text-gray-600">{testimonial.event}</p>
                    </div>
                  </div>
                </div>
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
