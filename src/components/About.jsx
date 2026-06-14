import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-secondary overflow-hidden">
      <div className="container mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          {/* Text Content */}
          <div className="order-2 md:order-1">
            <span className="inline-block text-accent font-semibold text-sm uppercase tracking-widest mb-4">Who We Are</span>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-5 leading-tight">
              Building Digital Solutions <br className="hidden md:block" /> That Drive Growth
            </h2>
            <div className="w-16 h-1 bg-accent mb-8 rounded-full"></div>
            <p className="text-lg text-gray-600 leading-relaxed mb-5">
              Vaaraahi Tech Solutions delivers innovative software solutions that help businesses grow digitally. We specialize in web applications, AI-powered systems, cloud infrastructure, and software consulting.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed mb-8">
              Combining traditional values of trust, protection, and wisdom with modern technology, we are committed to building reliable, scalable, and cutting-edge digital products for our clients.
            </p>
            <div className="flex gap-10">
              <div>
                <div className="text-3xl font-bold text-primary">50+</div>
                <div className="text-gray-500 text-sm mt-1">Projects Delivered</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">30+</div>
                <div className="text-gray-500 text-sm mt-1">Happy Clients</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary">5+</div>
                <div className="text-gray-500 text-sm mt-1">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="order-1 md:order-2 relative flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Decorative accent ring */}
              <div className="absolute -inset-4 bg-gradient-to-br from-primary/10 to-accent/20 rounded-3xl blur-xl"></div>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="/about_us.png"
                  alt="About Vaaraahi Tech Solutions"
                  className="w-full h-[420px] object-cover hover:scale-105 transition-transform duration-700"
                />
                {/* Overlay gradient badge */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-6">
                  <p className="text-white font-semibold text-lg">Vaaraahi Tech Solutions</p>
                  <p className="text-accent text-sm font-medium">Innovation · Trust · Excellence</p>
                </div>
              </div>
              {/* Corner accent dot */}
              <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-accent rounded-full opacity-40 blur-lg"></div>
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary rounded-full opacity-20 blur-lg"></div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
