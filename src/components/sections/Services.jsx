 import React from 'react';
import { services } from '../../data/services.js';
import { Wrench } from 'lucide-react';
import FadeIn from '../animations/FadeIn.jsx';

function Services() {
  return (
    <section id="services" className="relative overflow-hidden bg-black py-20">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 h-96 w-96 rounded-full bg-primary/20 opacity-20 blur-3xl" />
        <div className="absolute right-1/4 bottom-1/4 h-96 w-96 rounded-full bg-primary/20 opacity-20 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 opacity-20 blur-3xl" />
      </div>

      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `
            linear-gradient(to right, white 1px, transparent 1px),
            linear-gradient(to bottom, white 1px, transparent 1px)
          `,
          backgroundSize: '30px 30px',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="mb-16 text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <Wrench className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium uppercase tracking-wider text-primary">
                What I Offer
              </span>
            </div>

            <h2 className="mx-auto mb-4 max-w-2xl text-4xl font-normal text-white lg:text-5xl">
              Built for innovation. Designed for results.
            </h2>

            <p className="mx-auto max-w-xl text-lg text-white/60">
              Comprehensive solutions to transform your ideas into exceptional
              digital experience.
            </p>
          </div>
        </FadeIn>

        <div className="mb-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {services.slice(0, 2).map((service, index) => {
            const IconComponent = service.icon;

            return (
              <FadeIn key={service.id} delay={100 + index * 100}>
                <div className="group relative flex h-full min-h-[280px] flex-col rounded-3xl border border-white/10 bg-white/5 p-8 transition-all duration-300 hover:border-primary/30">
                  <div className="mb-6">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-primary/30 bg-primary/20 transition-transform duration-300 group-hover:scale-110">
                      <IconComponent className="h-8 w-8 text-primary" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="mb-3 text-2xl font-semibold text-white transition-colors duration-300 group-hover:text-primary">
                      {service.title}
                    </h3>

                    <p className="leading-relaxed text-white/60">
                      {service.description}
                    </p>''
                  </div>

                  <div className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-primary/0 to-primary/0 transition-all duration-300 group-hover:from-primary/5 group-hover:to-primary/5" />
                </div>
              </FadeIn>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.slice(2).map((service, index) => {
            const IconComponent = service.icon;

            return (
              <FadeIn key={service.id} delay={300 + index * 100}>
                <div className="group relative h-full rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-primary/30">
                  <div className="mb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-primary/30 bg-primary/20 transition-transform duration-300 group-hover:scale-110">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                  </div>

                  <div>
                    <h3 className="mb-2 text-lg font-semibold text-white transition-colors duration-300 group-hover:text-[#A8FF80]">
                      {service.title}
                    </h3>

                    <p className="line-clamp-3 text-sm leading-relaxed text-white/60">
                      {service.description}
                    </p>
                  </div>

                  <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 to-primary/0 transition-all duration-300 group-hover:from-primary/5 group-hover:to-primary/5" />
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;