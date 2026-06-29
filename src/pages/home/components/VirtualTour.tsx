import { useEffect, useRef, useState } from 'react';

export default function VirtualTour() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="virtual-tour"
      className="py-20 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.4),transparent)]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Title */}
        <div
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >

         <h2 className="inline-block bg-[#5B21B6] text-white text-4xl md:text-5xl font-bold mt-3 px-10 py-3 rounded-2xl">
  Virtual Tour
</h2>

          <p className="text-slate-600 text-base mt-4 max-w-2xl mx-auto">
            Experience DMI Engineering College from anywhere in the world with our immersive virtual campus tour
          </p>

          <div className="w-24 h-1 bg-navy-600 mx-auto mt-6"></div>
        </div>

        {/* 360 View */}
        <div
          className={`mb-12 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          }`}
        >
          <div className="bg-slate-100 rounded-2xl overflow-hidden shadow-2xl">

            {/* iframe container — full width and tall height for better immersion */}
            <div className="w-full h-[60vh] md:h-[80vh] relative overflow-hidden">
             <iframe
  scrolling="no"
  title="Virtual Tour"
  className="border-0"
  style={{
    position: 'absolute',
    top: '-185px',
    left: 0,
    width: '100%',
    height: 'calc(100% + 245px)',
  }}
  src="https://renderstuff.com/tools/360-panorama-web-viewer-sharing/?image=https://res.cloudinary.com/drg3vddov/image/upload/v1773822909/create_a_360_202603181159_uswije.jpg"
/>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}