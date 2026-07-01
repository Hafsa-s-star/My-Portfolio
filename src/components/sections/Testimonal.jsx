 import React, { useState, useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { testimonals } from '../../data/testimonal.js';
import FadeIn from '../animations/FadeIn.jsx';

function Testimonal() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const scrollToIndex = (index) => {
    setCurrentIndex(index);

    if (scrollContainerRef.current) {
      const cardWidth = scrollContainerRef.current.offsetWidth;

      scrollContainerRef.current.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth',
      });
    }
  };

  const nextTestimonal = () => {
    const newIndex = (currentIndex + 1) % testimonals.length;
    scrollToIndex(newIndex);
  };

  const prevTestimonal = () => {
    const newIndex =
      (currentIndex - 1 + testimonals.length) % testimonals.length;
    scrollToIndex(newIndex);
  };

  const testimonialStats = [
    { value: '3x', label: 'Faster Delivery' },
    { value: '95%', label: 'Client Satisfaction' },
    { value: '100%', label: 'On-Time Delivery' },
    { value: '5★', label: 'Average Rating' },
  ];

  return (
    <section
      id="testimonals"
      className="relative overflow-hidden bg-black py-20"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 opacity-90 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="mb-16 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <Quote className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium uppercase tracking-wider text-primary">
                Testimonials
              </span>
            </div>

            <h2 className="mx-auto mb-4 max-w-xl text-4xl font-normal text-white lg:text-5xl">
              Trusted by forward-thinking teams.
            </h2>

            <p className="mx-auto max-w-xl text-lg text-white/60">
              Empowering clients with design-driven, high-quality solutions built
              for success.
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <div className="relative">
            <div
              ref={scrollContainerRef}
              className="overflow-x-hidden scroll-smooth"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              <div className="flex">
                {testimonals.map((testimonial, index) => (
                  <div
                    key={testimonial.id}
                    className="w-full shrink-0 px-4"
                    style={{ scrollSnapAlign: 'start' }}
                  >
                    <div className="mx-auto max-w-4xl">
                      <div className="flex flex-col items-stretch gap-6 md:flex-row">
                        {/* Image */}
                        <div className="relative w-full md:w-1/3">
                          <div className="relative h-72 overflow-hidden rounded-2xl">
                            <img
                              src={testimonial.image}
                              alt={testimonial.name}
                              className="h-full w-full object-cover grayscale transition-all duration-500 hover:grayscale-0"
                            />

                            <div className="absolute bottom-4 left-4 right-4">
                              <div className="rounded-xl bg-black/60 p-4 shadow-lg">
                                <div className="text-2xl font-semibold text-primary">
                                  {testimonialStats[index]?.value}
                                </div>

                                <div className="text-sm font-semibold text-gray-100">
                                  {testimonialStats[index]?.label}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex flex-1 flex-col justify-between py-4">
                          <div className="mb-6">
                            <Quote className="mb-4 h-7 w-7 text-primary opacity-50" />

                            <p className="text-lg leading-relaxed text-white md:text-xl">
                              "{testimonial.quote}"
                            </p>
                          </div>

                          <div className="flex items-center justify-between">
                            <div>
                              <div className="mb-1 font-medium text-white">
                                {testimonial.name}
                              </div>

                              <div className="text-sm text-white/60">
                                {testimonial.role}, {testimonial.company}
                              </div>
                            </div>

                            <div className="flex gap-1">
                              {[...Array(testimonial.rating)].map((_, i) => (
                                <Star
                                  key={i}
                                  className="h-4 w-4 fill-primary text-primary"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Indicators */}
            <div className="mt-10 flex items-center justify-center gap-2">
              {testimonals.map((_, index) => (
                <button
                  key={index}
                  onClick={() => scrollToIndex(index)}
                  className={`rounded-full transition-all duration-300 ${
                    index === currentIndex
                      ? 'h-2 w-6 bg-white'
                      : 'h-2 w-2 bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            {/* Previous */}
            <button
              onClick={prevTestimonal}
              className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-x-2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 lg:h-12 lg:w-12 lg:translate-x-4"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-6 w-6 text-white" />
            </button>

            {/* Next */}
            <button
              onClick={nextTestimonal}
              className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 translate-x-2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 lg:h-12 lg:w-12 lg:-translate-x-4"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-6 w-6 text-white" />
            </button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default Testimonal;