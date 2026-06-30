 import React from 'react';
import { ExternalLink, TrendingUp } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

function ProjectCard({ project }) {
  const {
    title,
    description,
    image,
    technologies,
    metrics,
    demoUrl,
    githubUrl,
  } = project;

  return (
    <>
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 hover:border-primary/30">
        <div className="relative h-64 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />

          <div className="absolute bottom-4 right-4 flex items-center gap-3">
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/20 bg-white/10 p-2.5 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:bg-primary/30"
                title="View Demo"
              >
                <ExternalLink className="h-4 w-4 text-white" />
              </a>
            )}

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-white/20 bg-white/10 p-2.5 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:border-primary/50 hover:bg-primary/30"
                title="View Code"
              >
                <FaGithub className="h-4 w-4 text-white" />
              </a>
            )}
          </div>

          <div className="absolute left-4 top-4">
            <span className="rounded-full border border-white/20 bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {project.category}
            </span>
          </div>
        </div>

        <div className="space-y-4 p-6">
          <div>
            <h3 className="mb-2 text-xl font-semibold text-white transition-colors duration-300 group-hover:text-[#A8FF8D]">
              {title}
            </h3>

            <p className="line-clamp text-sm leading-relaxed text-white/60">
              {description}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {technologies.map((tech, index) => (
              <span
                key={index}
                className="rounded-lg border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors duration-200 hover:bg-primary/20"
              >
                {tech}
              </span>
            ))}
          </div>

          {metrics && (
            <div className="flex items-center gap-2 border-t border-white/10 pt-3">
              <TrendingUp className="h-4 w-4 text-green-400" />
              <p className="text-sm font-medium text-green-400">{metrics}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default ProjectCard;