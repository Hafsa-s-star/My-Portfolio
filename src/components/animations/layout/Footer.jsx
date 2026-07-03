import React from 'react'
import {Mail, MapPin, Heart} from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import {PERSONAL_INFO, SOCIAL_LINKS, NAV_LINKS} from '../../../utils/constants.js';
import {scrollToSection} from '../../../hooks/useScrollSpy.js'
import FadeIn from '../../animations/FadeIn.jsx'

function Footer() {

    const socialIcons = {
        github: FaGithub,
        linkedin: FaLinkedin
    }
    return(
    <footer className="relative overflow-hidden border-t border-white/10 bg-black">
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-primary/10 opacity-30 blur-3xl" />
    <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-primary/10 opacity-30 blur-3xl" />
  </div>

  <div className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <div className="mb-12 grid grid-cols-1 gap-12 md:grid-cols-3">
      <FadeIn delay={0}>
        <div>
          <h3 className="mb-4 bg-linear-to-r from-primary/80 via-primary to-primary/80 bg-clip-text text-3xl font-bold text-transparent">
            {PERSONAL_INFO.name.split(" ")[0]}
          </h3>

          <p className="mb-6 text-sm leading-relaxed text-white/60">
            {PERSONAL_INFO.tagline}
          </p>

          <div className="space-y-3">
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="group flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-3 transition-all duration-300 hover:border-primary/30 hover:bg-white/10"
            >
              <div className="rounded-lg bg-primary/10 p-2">
                <Mail className="h-4 w-4 text-primary" />
              </div>

              <span className="text-sm text-white/70 transition-colors group-hover:text-white">
                {PERSONAL_INFO.email}
              </span>
            </a>

            <div className="flex items-center gap-3 rounded-xl border border-white/20 bg-white/5 p-3">
              <div className="rounded-lg bg-primary/10 p-2">
                <MapPin className="h-4 w-4 text-primary" />
              </div>

              <span className="text-sm text-white/70">
                {PERSONAL_INFO.location}
              </span>
            </div>
          </div>
        </div>
      </FadeIn>

      <FadeIn delay={100}>
        <div>
          <h4 className="mb-6 text-lg font-semibold text-white">
            Quick Links
          </h4>

          <ul className="space-y-3">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => scrollToSection(link.id)}
                  className="group flex items-center gap-2 text-white/60 transition-all duration-300 hover:text-primary"
                >
                  <div className="h-1.5 w-1.5 rounded-full bg-white/30 transition-all duration-300 group-hover:w-2 group-hover:bg-primary" />

                  <span className="text-sm">{link.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </FadeIn>

      <FadeIn delay={200}>
        <div>
          <h4 className="mb-6 text-lg font-semibold text-white">
            Connect With Me
          </h4>

          <p className="mb-6 text-sm leading-relaxed text-white/60">
            Let's connect and create something amazing together.
          </p>

          <div className="flex flex-wrap gap-3">
            {Object.entries(SOCIAL_LINKS).map(([platform, url]) => {
              const Icon = socialIcons[platform];

              return Icon ? (
                <a
                  key={platform}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative rounded-xl border border-white/10 bg-white/5 p-4 transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:bg-white/10"
                  aria-label={`Connect on ${platform}`}
                >
                  <Icon className="h-5 w-5 text-white/60 transition-colors duration-300 group-hover:text-primary" />

                  <div className="pointer-events-none absolute inset-0 rounded-xl bg-linear-to-br from-primary/0 to-primary/0 transition-all duration-300 group-hover:from-primary/10 group-hover:to-primary/5" />
                </a>
              ) : null;
            })}
          </div>
        </div>
      </FadeIn>
    </div>

    <FadeIn delay={300}>
      <div className="border-t border-white/10 pt-8">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-sm text-white/50">
            &copy; {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights
            reserved.
          </p>

          <p className="flex items-center gap-2 text-sm text-white/50">
            Built with{" "}
            <Heart className="h-4 w-4 animate-pulse fill-primary text-primary" />{" "}
            using React & Tailwind CSS.
          </p>
        </div>
      </div>
    </FadeIn>
  </div>
</footer>
    )
}

export default Footer;