import React from 'react';

const Contact = () => {
  return (
    <section id="contact" className="py-28 bg-secondary relative overflow-hidden">
      {/* Subtle background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="container mx-auto px-6 lg:px-16 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-accent font-semibold text-sm uppercase tracking-widest mb-3">Get In Touch</span>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Contact Us</h2>
          <p className="text-gray-500 text-lg">Let's discuss your next project.</p>
          <div className="w-16 h-1 bg-accent mx-auto mt-5 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 max-w-6xl mx-auto items-start">

          {/* Left: Contact Info */}
          <div className="lg:col-span-2 bg-primary rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-2">Let's Talk</h3>
            <p className="text-gray-400 text-sm mb-8">Fill out the form or reach out directly.</p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-white/10 text-white rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Email</p>
                  <p className="text-white font-medium text-sm">vaaraahitechsolutions.team@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-white/10 text-white rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Phone</p>
                  <p className="text-white font-medium text-sm">+91 XXXXX XXXXX</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 bg-white/10 text-white rounded-xl flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-gray-400 text-xs uppercase tracking-wide mb-0.5">Location</p>
                  <p className="text-white font-medium text-sm">India</p>
                </div>
              </div>
            </div>

            {/* Accent bar */}
            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-accent text-sm font-semibold">Response time: Within 24 hours</p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl shadow-xl border border-gray-100 p-8 md:p-10">
            <h3 className="text-xl font-bold text-primary mb-6">Send us a Message</h3>
            <form className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none text-sm bg-gray-50 focus:bg-white"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none text-sm bg-gray-50 focus:bg-white"
                    placeholder="your@email.com"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-semibold text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none text-sm bg-gray-50 focus:bg-white"
                  placeholder="What is this regarding?"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  rows="5"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary/40 focus:border-primary transition-all outline-none resize-none text-sm bg-gray-50 focus:bg-white"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>
              <button
                type="button"
                className="w-full bg-primary text-white py-4 rounded-xl font-bold text-base hover:opacity-90 transition-all shadow-lg hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0"
              >
                Send Message →
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
