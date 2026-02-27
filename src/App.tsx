/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { Search, Menu, Play } from 'lucide-react';
import { gsap } from 'gsap';

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const shoeRef = useRef<HTMLImageElement>(null);
  const wadeRef = useRef<HTMLHeadingElement>(null);
  const contentLeftRef = useRef<HTMLDivElement>(null);
  const contentRightRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Initial Load Animations
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from(containerRef.current, {
        scale: 0.95,
        opacity: 0,
        duration: 1.2,
      })
      .from(navRef.current, {
        y: -50,
        opacity: 0,
        duration: 0.8,
      }, '-=0.8')
      .from(wadeRef.current, {
        scale: 1.2,
        opacity: 0,
        duration: 1.5,
      }, '-=1')
      .from(shoeRef.current, {
        x: 100,
        y: 50,
        opacity: 0,
        scale: 0.8,
        duration: 1.5,
      }, '-=1.2')
      .from([contentLeftRef.current, contentRightRef.current], {
        y: 30,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
      }, '-=1')
      .from(carouselRef.current, {
        y: 50,
        opacity: 0,
        duration: 1,
      }, '-=0.8');

      // Floating Animation for Shoe
      gsap.to(shoeRef.current, {
        y: '+=20',
        rotation: '+=2',
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Parallax Effect
      const handleMouseMove = (e: MouseEvent) => {
        const { clientX, clientY } = e;
        const xPos = (clientX / window.innerWidth - 0.5) * 40;
        const yPos = (clientY / window.innerHeight - 0.5) * 40;

        gsap.to(shoeRef.current, {
          x: xPos,
          y: yPos,
          duration: 1,
          ease: 'power2.out',
        });

        gsap.to(wadeRef.current, {
          x: xPos * 0.5,
          y: yPos * 0.5,
          duration: 1,
          ease: 'power2.out',
        });
      };

      window.addEventListener('mousemove', handleMouseMove);
      return () => window.removeEventListener('mousemove', handleMouseMove);
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-neutral-950 p-4 md:p-8">
      {/* Main Container */}
      <div 
        ref={containerRef}
        className="relative w-full max-w-[1400px] h-[90vh] md:h-[85vh] bg-gradient-to-br from-[#E04646] via-[#D93B4F] to-[#C92D4A] rounded-[40px] border border-white/20 overflow-hidden shadow-2xl animate-gradient"
      >
        {/* Navbar */}
        <nav ref={navRef} className="absolute top-0 left-0 w-full flex items-center justify-between px-8 md:px-20 py-8 z-50">
          <div className="flex items-center">
            <div className="w-10 h-10 rounded-full border-2 border-white flex items-center justify-center">
              <div className="w-6 h-6 rounded-full border border-white flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-12">
            {['Men', 'Women', 'Kids'].map((item) => (
              <a 
                key={item} 
                href="#" 
                className="text-white text-sm font-medium tracking-widest uppercase hover:opacity-70 transition-opacity relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <div className="flex items-center space-x-6">
            <button className="text-white hover:scale-110 transition-transform">
              <Menu size={24} strokeWidth={1.5} />
            </button>
            <button className="text-white hover:scale-110 transition-transform">
              <Search size={24} strokeWidth={1.5} />
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <main className="relative h-full flex items-center px-8 md:px-20">
          {/* Background Text */}
          <h1 
            ref={wadeRef}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[25vw] font-black text-white opacity-[0.08] pointer-events-none select-none tracking-tighter italic"
            style={{ fontFamily: 'Montserrat, sans-serif' }}
          >
            WADE
          </h1>

          {/* Left Content */}
          <div ref={contentLeftRef} className="relative z-20 w-full md:w-1/3 flex flex-col justify-end h-full pb-20">
            <div className="mb-12">
              <h2 className="text-white text-2xl md:text-3xl font-semibold mb-2">Wade All City 11 "Sunrise"</h2>
              <p className="text-white/80 text-xl font-medium">$120.00</p>
              <div className="w-24 h-[1px] bg-white/40 mt-4"></div>
            </div>

            {/* Video Preview */}
            <div className="flex items-center space-x-4 group cursor-pointer">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border border-white/30">
                <img 
                  src="https://picsum.photos/seed/athlete/200/200" 
                  alt="Athlete" 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-transform">
                    <Play size={12} fill="black" className="ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-white text-xs font-medium uppercase tracking-wider">Watch promo video</span>
                <span className="text-white/60 text-[10px]">3:20</span>
              </div>
            </div>
          </div>

          {/* Center Shoe */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] z-10 pointer-events-none">
            <img 
              ref={shoeRef}
              src="https://images.clothes.com/products/Li-Ning-Wade-All-City-11-Sunrise-ABAT005-1-1.png" 
              alt="Wade All City 11 Sunrise"
              className="w-full h-auto drop-shadow-[0_35px_35px_rgba(0,0,0,0.4)] glow-sole"
              onError={(e) => {
                // Fallback to a high-quality sneaker image if the specific one fails
                e.currentTarget.src = "https://images.clothes.com/products/Li-Ning-Wade-All-City-11-Sunrise-ABAT005-1-1.png";
                // If that also fails, use a generic high-quality sneaker
                if (!e.currentTarget.complete) {
                   e.currentTarget.src = "https://www.wayofwade.com/cdn/shop/files/1_1_800x.png?v=1686294441";
                }
              }}
            />
          </div>

          {/* Right Content */}
          <div ref={contentRightRef} className="relative z-20 w-full md:w-1/3 ml-auto flex flex-col items-end justify-center h-full text-right">
            <div className="max-w-[280px]">
              <h3 className="text-white text-4xl font-bold mb-4">Sunrise</h3>
              <p className="text-white/70 text-sm leading-relaxed font-light">
                As the best all-around performance of Wade All City series on the court, 
                Wade All City 11 features full-length BOOM cushioning, TPU support and 
                PROBAR LOC stabilizer to make it light in weight and easy to start.
              </p>
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col space-y-4 z-50">
            {[1, 2, 3, 4].map((dot) => (
              <div 
                key={dot} 
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 cursor-pointer ${dot === 1 ? 'bg-white scale-150' : 'bg-white/30 hover:bg-white/60'}`}
              ></div>
            ))}
          </div>
        </main>

        {/* Bottom Carousel */}
        <div ref={carouselRef} className="absolute bottom-12 left-0 w-full px-8 md:px-20 flex items-end justify-between z-30">
          <div className="flex items-center space-x-6">
            {[1, 2, 3].map((item) => (
              <div 
                key={item} 
                className={`relative group cursor-pointer transition-all duration-500 ${item === 2 ? 'scale-110' : 'opacity-60 hover:opacity-100'}`}
              >
                <div className="w-24 h-16 glass rounded-2xl flex items-center justify-center p-2 overflow-hidden">
                  <img 
                    src="https://www.wayofwade.com/cdn/shop/files/1_1_800x.png?v=1686294441" 
                    alt="Shoe Thumbnail" 
                    className="w-full h-auto transform group-hover:rotate-12 transition-transform duration-500"
                  />
                </div>
                {item === 2 && (
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-white"></div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-col items-end">
            <div className="flex space-x-4 mb-2">
              <span className="text-white text-[10px] font-bold">01</span>
              <span className="text-white/30 text-[10px]">02</span>
              <span className="text-white/30 text-[10px]">03</span>
            </div>
            <div className="w-48 h-[1px] bg-white/20 relative">
              <div className="absolute top-0 left-0 w-1/3 h-full bg-white"></div>
            </div>
          </div>
        </div>

        {/* Subtle Vignette */}
        <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_150px_rgba(0,0,0,0.3)]"></div>
      </div>
    </div>
  );
}
