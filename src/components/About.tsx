import { useEffect } from 'react';
import { Award, Users, DollarSign, Clock, Star, Target } from 'lucide-react';

export function About() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $(entry.target).addClass('slide-up');
        }
      });
    }, { threshold: 0.1 });

    $('.about-card').each(function() {
      observer.observe(this);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">About Lakky Flower Works</h2>
          <div className="w-24 h-1 bg-rose-600 mx-auto mb-6"></div>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Lakky Flower Works is a trusted name in flower and event decoration services. We specialize
            in creating stunning decorations for weddings, parties, corporate events, and religious functions.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="about-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <Award className="text-rose-600 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-3">10+ Years of Experience</h3>
            <p className="text-gray-600 leading-relaxed">
              Over a decade of creating memorable moments with professional decoration services.
            </p>
          </div>

          <div className="about-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <Star className="text-rose-600 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Premium Quality</h3>
            <p className="text-gray-600 leading-relaxed">
              We use only fresh and premium quality flowers for all our decoration projects.
            </p>
          </div>

          <div className="about-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <Users className="text-rose-600 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Professional Team</h3>
            <p className="text-gray-600 leading-relaxed">
              Our skilled team ensures flawless execution of every decoration project.
            </p>
          </div>

          <div className="about-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <DollarSign className="text-rose-600 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Affordable Pricing</h3>
            <p className="text-gray-600 leading-relaxed">
              Budget-friendly decoration solutions without compromising on quality.
            </p>
          </div>

          <div className="about-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <Clock className="text-rose-600 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-3">On-Time Setup</h3>
            <p className="text-gray-600 leading-relaxed">
              Punctual service delivery ensuring your event starts right on schedule.
            </p>
          </div>

          <div className="about-card bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300">
            <Target className="text-rose-600 mb-4" size={48} />
            <h3 className="text-2xl font-bold text-gray-800 mb-3">Customized Themes</h3>
            <p className="text-gray-600 leading-relaxed">
              Tailored decoration designs that match your vision and preferences.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed mb-6">
                To provide high-quality decoration services that exceed customer expectations and create
                lasting memories for every special occasion.
              </p>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become the most reliable and creative decoration service provider in the region,
                known for excellence, innovation, and customer satisfaction.
              </p>
            </div>
            <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
              <img
                src="https://images.pexels.com/photos/15954483/pexels-photo-15954483.jpeg"
                alt="Flower decoration"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
