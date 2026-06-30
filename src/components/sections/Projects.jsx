 import React, { useState, useRef } from 'react';
import { projects, categories } from '../../data/projects.js';
import {
  Briefcase,
  Sparkles,
  Target,
  Globe,
  Palette,
  Zap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import ProjectCard from '../ui/ProjectCard.jsx';
import FadeIn from '../animations/FadeIn.jsx';

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef(null);

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  // Reset carousel when category changes
  const handleCategoryChange = (category) => {
    setActiveCategory(category);
    setCurrentIndex(0);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({
        left: 0,
        behavior: 'smooth',
      });
    }
  };

  const scrollToIndex = (index) => {
    setCurrentIndex(index);
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const cardWidth = container.offsetWidth / 3;
      container.scrollTo({
        left: cardWidth * index,
        behavior: 'smooth',
      });
    }
  };

  const nextSlide = () => {
    const maxIndex = Math.max(0, filteredProjects.length - 3);
    const newIndex = Math.min(currentIndex + 1, maxIndex);
    scrollToIndex(newIndex);
  };

  const prevSlide = () => {
    const newIndex = Math.max(currentIndex - 1, 0);
    scrollToIndex(newIndex);
  };

  // Category icons mapping
  const categoryIcons = {
    All: Target,
    'Web Apps': Globe,
    'UI Components': Palette,
    'Full Stack': Zap,
  };

  return (
    <section
      id="projects"
      className="relative overflow-hidden bg-black py-2"
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 right-0 h-96 w-96 rounded-full bg-primary/20 opacity-20 blur-3xl" />
        <div className="absolute bottom-1/3 left-0 h-96 w-96 rounded-full bg-primary/20 opacity-20 blur-3xl" />
        <div className="absolute top-1/2 right-1/3 h-96 w-96 rounded-full bg-primary/10 opacity-20 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn delay={0}>
          <div className="mb-12 text-center">
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-2">
              <Briefcase className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                My Work
              </span>
            </div>

            <h2 className="mb-4 text-4xl font-normal text-white lg:text-5xl">
              Featured Projects
            </h2>

            <p className="mx-auto max-w-2xl text-lg text-white/60">
              Showcasing my best work and achievements
            </p>
          </div>
        </FadeIn>

        {/* Category Filter*/}
        <FadeIn delay={100}>
          <div className="mb-16 flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`group relative rounded-full px-6 py-3 font-medium transition-all duration-300 ${
                  activeCategory === category
                    ? 'text-white'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                <div
                  className={`absolute inset-0 rounded-full transition-all duration-300 ${
                    activeCategory === category
                      ? 'bg-primary/10 opacity-100'
                      : 'border border-white/10 bg-white/5 group-hover:bg-white/10'
                  }`}
                />

                <div className="relative flex items-center gap-2">
                  {React.createElement(categoryIcons[category], {
                    className: 'h-4 w-4',
                  })}
                  <span className="text-sm">{category}</span>
                </div>

                {activeCategory === category && (
                  <div className="absolute inset-0 -z-10 rounded-full bg-primary opacity-50 blur-xl" />
                )}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Projects Carousel */}
        <FadeIn delay={200}>
          <div className="relative">
            <div
              ref={scrollContainerRef}
              className="hide-scroll snap-x snap-mandatory overflow-x-auto scroll-smooth"
            >
              <div className="flex gap-6 pb-4">
                {filteredProjects.map((project, index) => (
                  <div
                    key={project.id}
                    className="w-full shrink-0 snap-start md:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
                  >
                    <ProjectCard project={project} />
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Arrows */}
            {filteredProjects.length > 3 && (
              <>
                <button
                  onClick={prevSlide}
                  disabled={currentIndex === 0}
                  className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50 lg:-translate-x-4 lg:h-12 lg:w-12"
                  aria-label="Previous projects"
                >
                  <ChevronLeft className="h-6 w-6 text-white" />
                </button>

                <button
                  onClick={nextSlide}
                  disabled={currentIndex >= filteredProjects.length - 1}
                  className="absolute right-0 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm transition-all duration-300 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-50 lg:h-12 lg:w-12 lg:translate-x-4"
                  aria-label="Next Project"
                >
                  <ChevronRight className="h-6 w-6 text-white" />
                </button>
              </>
            )}

            {/* Navigation Dots */}
            {filteredProjects.length > 3 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                {Array.from({
                  length: Math.max(0, filteredProjects.length - 2),
                }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => scrollToIndex(index)}
                    className={`rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'h-2 w-6 bg-primary'
                        : 'h-2 w-2 bg-white/30 hover:bg-white/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

export default Projects;