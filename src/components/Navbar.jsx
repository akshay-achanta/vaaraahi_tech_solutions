import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 60);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Services', href: '#services' },
    { label: 'Products', href: '#products' },
  ];

  return (
    <nav
      className="fixed w-full z-50 top-0 left-0 transition-all duration-500"
      style={{
        background: isScrolled
          ? 'rgba(255,255,255,0.97)'
          : 'transparent',
        backdropFilter: isScrolled ? 'blur(16px)' : 'none',
        boxShadow: isScrolled ? '0 2px 30px rgba(10,37,64,0.10)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(10,37,64,0.07)' : '1px solid transparent',
      }}
    >
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <a href="#home" className="flex items-center shrink-0">
            <img
              src="/logo.jpeg"
              alt="Vaaraahi Tech Solutions"
              className="h-14 w-auto object-contain transition-all duration-300"
              style={{ filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.15))' }}
            />
          </a>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="relative px-5 py-2 text-sm font-semibold rounded-lg transition-all duration-200 group"
                style={{
                  color: isScrolled ? '#0A2540' : '#e2e8f0',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = '#F4B942';
                  e.currentTarget.style.background = isScrolled ? 'rgba(10,37,64,0.05)' : 'rgba(255,255,255,0.08)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = isScrolled ? '#0A2540' : '#e2e8f0';
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                {link.label}
                {/* Hover underline accent */}
                <span
                  className="absolute bottom-1 left-5 right-5 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"
                  style={{ background: '#F4B942' }}
                ></span>
              </a>
            ))}

            {/* Contact Button */}
            <a
              href="#contact"
              className="ml-4 px-6 py-2.5 rounded-xl font-bold text-sm text-primary transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              style={{
                background: 'linear-gradient(135deg, #F4B942, #ffd06b)',
                color: '#0A2540',
                boxShadow: '0 4px 15px rgba(244,185,66,0.35)',
              }}
              onMouseEnter={e => e.currentTarget.style.boxShadow = '0 6px 20px rgba(244,185,66,0.55)'}
              onMouseLeave={e => e.currentTarget.style.boxShadow = '0 4px 15px rgba(244,185,66,0.35)'}
            >
              Contact Us
            </a>
          </div>

          {/* Mobile hamburger placeholder */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Menu"
          >
            <span className="w-6 h-0.5 rounded-full transition-all" style={{ background: isScrolled ? '#0A2540' : '#fff' }}></span>
            <span className="w-6 h-0.5 rounded-full transition-all" style={{ background: isScrolled ? '#0A2540' : '#fff' }}></span>
            <span className="w-4 h-0.5 rounded-full transition-all" style={{ background: isScrolled ? '#0A2540' : '#fff' }}></span>
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
