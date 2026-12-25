'use client';

import { getOrderedProjects, getSpotlightProjects } from '@/data/projects';
import { FeaturedProjectCard } from './FeaturedProjectCard';
import { ProjectGridCard } from './ProjectGridCard';
import { SpotlightCard } from './SpotlightCard';

export function ArchitectureSection() {
  const featured = getOrderedProjects('recruiter');
  const spotlights = getSpotlightProjects();
  const leadProject = featured[0];
  const gridProjects = featured.slice(1);

  return (
    <section
      id="architecture"
      aria-labelledby="architecture-heading"
      className="scroll-mt-20 py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="mb-8 space-y-1.5">
          <h2
            id="architecture-heading"
            className="text-2xl font-bold tracking-[-0.02em] text-fg"
          >
            Selected architecture
          </h2>
          <p className="max-w-[62ch] text-sm leading-[1.68] text-fg-muted">
            Six end-to-end systems built across the data lifecycle. Select any underlined metric to
            inspect its verified audit receipt.
          </p>
        </div>

        <div className="space-y-6">
          {leadProject ? <FeaturedProjectCard project={leadProject} /> : null}

          {gridProjects.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {gridProjects.map((project) => (
                <ProjectGridCard key={project.slug} project={project} />
              ))}
            </div>
          ) : null}

          {spotlights.map((project) => (
            <SpotlightCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
