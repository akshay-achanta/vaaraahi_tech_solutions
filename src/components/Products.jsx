import React from 'react';

const Products = () => {
  return (
    <section id="products" className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 pointer-events-none">
        <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-accent/10 blur-[120px]"></div>
        <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-white/5 blur-[120px]"></div>
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Products</h2>
          <div className="w-20 h-1 bg-accent mx-auto"></div>
        </div>

        <div className="max-w-2xl mx-auto flex justify-center">
          {/* Glassmorphism Card */}
          <div className="relative group animate-[float_6s_ease-in-out_infinite]">
            <div className="absolute inset-0 bg-gradient-to-r from-accent/20 to-white/10 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-50"></div>
            <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 p-12 rounded-3xl shadow-2xl text-center">
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-2xl font-bold text-white mb-4 tracking-wide uppercase">Coming Soon</h3>
              <p className="text-white/80 text-lg leading-relaxed max-w-md mx-auto">
                We are building innovative products that will be launched soon. Stay tuned for updates that will transform your digital experience.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Products;
