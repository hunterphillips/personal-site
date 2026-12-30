import { useState, useEffect, useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { CompassToolIcon } from '@phosphor-icons/react';
import { projects } from '../data/projects';
import type { Project } from '../data/projects';
import ProjectModal from './ProjectModal';
import SectionHeader from './SectionHeader';
import { navigateTo } from '../navigation';

export default function Projects({ isMobile }: { isMobile?: boolean }) {
  const [selected, setSelected] = useState<Project | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'center',
    containScroll: false,
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setActiveIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section id="projects" style={{ padding: '64px 0' }}>
      <SectionHeader icon={CompassToolIcon} label="Projects" marginBottom="28px" />

      {/* Breakout wrapper — lets the carousel extend beyond the content column */}
      <div
        style={
          isMobile
            ? {}
            : {
                marginLeft: '-136px',
                marginRight: '-136px',
              }
        }
      >
      {/* Carousel container */}
      <div style={{ position: 'relative' }}>
        {/* Fade edges */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '-1px',
            width: '48px',
            maxWidth: '9vw',
            height: '100%',
            background: 'linear-gradient(to right, var(--c-bg), transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: '-1px',
            width: '48px',
            maxWidth: '9vw',
            height: '100%',
            background: 'linear-gradient(to left, var(--c-bg), transparent)',
            zIndex: 2,
            pointerEvents: 'none',
          }}
        />

        {/* Embla viewport */}
        <div ref={emblaRef} style={{ overflow: 'hidden' }}>
          <div style={{ display: 'flex' }}>
            {projects.map((project, i) => (
              <div
                key={project.id}
                style={{
                  flex: isMobile ? '0 0 84%' : '0 0 min(520px, 88%)',
                  minWidth: 0,
                  paddingLeft: '8px',
                  paddingRight: '8px',
                }}
              >
                <ProjectCard
                  project={project}
                  isActive={i === activeIndex}
                  isMobile={isMobile}
                  onClick={() => {
                    if (i === activeIndex) {
                      const pagePath =
                        project.caseStudyPath ?? project.appPath;
                      if (pagePath) {
                        navigateTo(pagePath);
                      } else {
                        setSelected(project);
                      }
                    } else {
                      emblaApi?.scrollTo(i);
                    }
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Dot nav + arrows */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '16px',
          marginTop: '20px',
        }}
      >
        <NavArrow direction="left" label="Previous project" onClick={scrollPrev} />

        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          {projects.map((project, i) => (
            <button
              key={i}
              aria-label={`Show ${project.name}`}
              aria-current={i === activeIndex}
              onClick={() => emblaApi?.scrollTo(i)}
              style={{
                width: i === activeIndex ? '20px' : '6px',
                height: '6px',
                borderRadius: '3px',
                border: 'none',
                cursor: 'pointer',
                padding: 0,
                backgroundColor:
                  i === activeIndex ? 'var(--c-accent)' : 'var(--c-accent-border)',
                transition: 'all 0.25s ease',
              }}
            />
          ))}
        </div>

        <NavArrow direction="right" label="Next project" onClick={scrollNext} />
      </div>
      </div> {/* end breakout wrapper */}

      {selected && (
        <ProjectModal
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

/* ─── Project Card ─── */

function ProjectCard({
  project,
  isActive,
  isMobile,
  onClick,
}: {
  project: Project;
  isActive: boolean;
  isMobile?: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const pagePath = project.caseStudyPath ?? project.appPath;

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: 'var(--c-card-bg)',
        border: '1px solid var(--c-divider)',
        borderRadius: '10px',
        overflow: 'hidden',
        cursor: isActive ? 'pointer' : 'default',
        transform: isActive ? 'scale(1)' : 'scale(0.9)',
        opacity: isActive ? 1 : 0.5,
        transition: 'transform 0.35s ease, opacity 0.35s ease, box-shadow 0.25s ease',
        boxShadow:
          isActive && hovered
            ? '0 16px 48px rgba(61, 90, 128, 0.22)'
            : isActive
              ? '0 8px 32px rgba(61, 90, 128, 0.16)'
              : 'none',
      }}
    >
      {/* Screenshot */}
      <div
        style={{
          aspectRatio: '16 / 10',
          overflow: 'hidden',
          backgroundColor: 'var(--c-img-bg)',
          borderBottom: '1px solid var(--c-divider)',
        }}
      >
        <img
          src={project.images[0]}
          alt={project.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top',
            display: 'block',
            transition: 'transform 0.3s ease',
            transform: isActive && hovered ? 'scale(1.03)' : 'scale(1)',
          }}
        />
      </div>

      {/* Content */}
      <div style={{ padding: isMobile ? '18px 20px' : '22px 24px 24px' }}>
        <div
          style={{
            fontSize: isMobile ? '16px' : '18px',
            fontWeight: 700,
            color: 'var(--c-text)',
            marginBottom: '6px',
            letterSpacing: '-0.01em',
          }}
        >
          {project.name}
        </div>
        <div
          style={{
            fontSize: isMobile ? '14px' : '15px',
            color: 'var(--c-text-secondary)',
            lineHeight: 1.5,
            marginBottom: '16px',
          }}
        >
          {project.shortDescription}
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {project.tags.map((tag) => (
            <span
              key={tag}
              style={{
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.04em',
                color: 'var(--c-accent)',
                backgroundColor: 'var(--c-accent-light)',
                padding: '4px 9px',
                borderRadius: '4px',
              }}
            >
              {tag}
            </span>
          ))}
        </div>
        {pagePath && (
          // A real link so crawlers and modified clicks can follow it; a plain
          // click is left to the card, which scrolls or navigates.
          <a
            href={pagePath}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                event.stopPropagation();
              } else {
                event.preventDefault();
              }
            }}
            style={{
              display: 'block',
              marginTop: '18px',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              color: isActive ? 'var(--c-accent)' : 'var(--c-muted)',
            }}
          >
            {project.caseStudyPath ? 'Read case study' : 'View app page'}
          </a>
        )}
      </div>
    </div>
  );
}

/* ─── Arrow Button ─── */

function NavArrow({
  direction,
  label,
  onClick,
}: {
  direction: 'left' | 'right';
  label: string;
  onClick: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <button
      aria-label={label}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'none',
        border: '1px solid',
        borderColor: hovered ? 'var(--c-accent)' : 'var(--c-divider)',
        borderRadius: '50%',
        width: '32px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        color: hovered ? 'var(--c-accent)' : 'var(--c-strike)',
        transition: 'all 0.2s',
        flexShrink: 0,
      }}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {direction === 'left' ? (
          <polyline points="15 18 9 12 15 6" />
        ) : (
          <polyline points="9 18 15 12 9 6" />
        )}
      </svg>
    </button>
  );
}
