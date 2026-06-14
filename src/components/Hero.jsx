import React from 'react';

const Hero = () => {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A2540 0%, #0d3060 40%, #0A2540 100%)' }}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 z-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(244,185,66,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(244,185,66,0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      ></div>

      {/* Large radial glow: gold centre */}
      <div
        className="absolute z-0 rounded-full"
        style={{
          width: '700px', height: '700px',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(244,185,66,0.12) 0%, transparent 70%)',
        }}
      ></div>

      {/* Top-left blue orb */}
      <div
        className="absolute top-[-80px] left-[-80px] rounded-full"
        style={{ width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(13,48,96,0.9) 0%, transparent 70%)' }}
      ></div>

      {/* Bottom-right gold orb */}
      <div
        className="absolute bottom-[-60px] right-[-60px] rounded-full"
        style={{ width: '350px', height: '350px', background: 'radial-gradient(circle, rgba(244,185,66,0.15) 0%, transparent 70%)' }}
      ></div>

      {/* Floating animated dots */}
      {[
        { size: 6, top: '15%', left: '10%', delay: '0s', dur: '4s' },
        { size: 4, top: '70%', left: '8%', delay: '1s', dur: '5s' },
        { size: 8, top: '25%', right: '12%', delay: '0.5s', dur: '6s' },
        { size: 5, top: '75%', right: '10%', delay: '2s', dur: '4.5s' },
        { size: 3, top: '45%', left: '5%', delay: '1.5s', dur: '3.5s' },
        { size: 4, top: '55%', right: '5%', delay: '0.8s', dur: '5.5s' },
      ].map((dot, i) => (
        <div
          key={i}
          className="absolute rounded-full animate-pulse"
          style={{
            width: dot.size, height: dot.size,
            top: dot.top, left: dot.left, right: dot.right,
            background: '#F4B942',
            opacity: 0.5,
            animationDelay: dot.delay,
            animationDuration: dot.dur,
          }}
        ></div>
      ))}

      {/* Floating ring 1 */}
      <div
        className="absolute rounded-full border"
        style={{
          width: '300px', height: '300px',
          top: '10%', right: '5%',
          borderColor: 'rgba(244,185,66,0.15)',
          animation: 'float 8s ease-in-out infinite',
        }}
      ></div>
      {/* Floating ring 2 */}
      <div
        className="absolute rounded-full border"
        style={{
          width: '180px', height: '180px',
          bottom: '12%', left: '6%',
          borderColor: 'rgba(244,185,66,0.12)',
          animation: 'float 6s ease-in-out infinite reverse',
        }}
      ></div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 lg:px-12 max-w-5xl mx-auto pt-24 pb-16">



        {/* Headline */}
        <h1
          className="font-bold leading-[1.1] mb-6 opacity-0 animate-fade-in-up"
          style={{
            fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            animationDelay: '0.2s',
            animationFillMode: 'forwards',
          }}
        >
          <span className="text-white">VAARAAHI </span>
          <span
            style={{
              background: 'linear-gradient(90deg, #F4B942 0%, #ffdb80 50%, #F4B942 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            TECH SOLUTIONS
          </span>
        </h1>

        {/* Subheadline */}
        <h2
          className="text-xl md:text-2xl font-medium text-gray-300 mb-6 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}
        >
          Building Smart Software Solutions for Modern Businesses.
        </h2>

        {/* Divider line */}
        <div
          className="mx-auto mb-6 rounded-full opacity-0 animate-fade-in-up"
          style={{
            width: '60px', height: '3px',
            background: 'linear-gradient(90deg, transparent, #F4B942, transparent)',
            animationDelay: '0.5s', animationFillMode: 'forwards',
          }}
        ></div>

        {/* Description */}
        <p
          className="text-lg text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.6s', animationFillMode: 'forwards' }}
        >
          We help startups and businesses build scalable software, AI-powered systems, and digital products that make an impact.
        </p>

        {/* CTAs */}
        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
        >
          <a
            href="#contact"
            className="w-full sm:w-auto px-9 py-4 rounded-xl font-bold text-base text-primary transition-all hover:-translate-y-1 hover:shadow-2xl"
            style={{
              background: 'linear-gradient(135deg, #F4B942, #ffd06b)',
              boxShadow: '0 8px 32px rgba(244,185,66,0.35)',
            }}
            onMouseEnter={e => e.currentTarget.style.boxShadow = '0 12px 40px rgba(244,185,66,0.55)'}
            onMouseLeave={e => e.currentTarget.style.boxShadow = '0 8px 32px rgba(244,185,66,0.35)'}
          >
            Contact Us →
          </a>
          <a
            href="#services"
            className="w-full sm:w-auto px-9 py-4 rounded-xl font-bold text-base text-white transition-all hover:-translate-y-1"
            style={{
              background: 'rgba(255,255,255,0.07)',
              border: '1.5px solid rgba(255,255,255,0.2)',
              backdropFilter: 'blur(8px)',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.12)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.07)'}
          >
            Our Services
          </a>
        </div>



      </div>
    </section>
  );
};

export default Hero;
