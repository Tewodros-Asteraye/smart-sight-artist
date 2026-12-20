import * as React from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Cpu,
  Layers,
  Leaf,
  MapPin,
  Phone,
  Recycle,
} from 'lucide-react';
import { activeProjects } from '@/lib/projects-content';
import { media, mediaAlt } from '@/lib/media';
import { Button } from '@/components/ui/button';
import { ProjectMap } from '@/components/project-map';

export function ProjectsPage() {
  const [selectedSlug, setSelectedSlug] = React.useState<string | undefined>(undefined);
  const mapSectionRef = React.useRef<HTMLElement>(null);

  const handleLocateOnMap = (slug: string) => {
    setSelectedSlug(slug);
    if (mapSectionRef.current) {
      mapSectionRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main className="projects-page-root">
      {/* 1. Full-Bleed Dark-Green Climate Hero */}
      <section className="hero proj-hero">
        <img
          className="hero-media proj-hero-photo"
          src={media.landscape}
          alt={mediaAlt.landscape}
          fetchPriority="high"
        />
        <div className="proj-hero-scrim" aria-hidden="true" />
        <div className="shell hero-inner proj-hero-inner">
          <div className="proj-hero-copy">
            <div className="proj-hero-stack flex flex-col items-start gap-2">
              <nav className="proj-breadcrumb-plain" aria-label="Breadcrumb">
                <Link to="/">Home</Link>
                <ChevronRight aria-hidden="true" />
                <span>Projects</span>
              </nav>
              <div className="eyebrow proj-hero-eyebrow">
                <span className="eyebrow-leaf" aria-hidden="true">
                  <Leaf />
                </span>
                <span>Active Project Portfolio</span>
              </div>
            </div>
            <h1>
              What Africa Climate Actions PLC is{' '}
              <span className="hero-accent">
                working on now.
                <svg viewBox="0 0 320 22" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M4 16C94 4 226 3 316 15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="hero-description">
              Five active projects across Ethiopia connecting household and urban bioenergy,
              regenerative agroforestry, climate-smart dairy finance, and high-integrity digital
              MRV. Each initiative is engineered for measurable greenhouse gas mitigation, local
              economic vitality, and climate resilience.
            </p>
          </div>
        </div>
        <div className="proj-hero-curve" aria-hidden="true">
          <svg viewBox="0 0 1440 68" preserveAspectRatio="none">
            <path d="M0,68 L0,42 Q720,-22 1440,42 L1440,68 Z" />
          </svg>
        </div>
      </section>

      {/* 2. Interactive Map Section */}
      <section className="section proj-map-band" ref={mapSectionRef}>
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Geographic Footprint</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              Active project locations <span>across Ethiopia.</span>
            </h2>
            <p className="home-section-desc">
              Explore where our circular bioeconomy, nature-based carbon, and climate data
              initiatives are deployed or under active pilot development.
            </p>
          </div>

          <ProjectMap
            projects={activeProjects}
            {...(selectedSlug !== undefined ? { selectedSlug } : {})}
            onSelectProject={(slug) => setSelectedSlug(slug)}
            height={520}
          />
        </div>
      </section>

      {/* 3. KPI Strip */}
      <section className="proj-kpi-band">
        <div className="shell">
          <div className="proj-kpi-grid">
            <div className="proj-kpi-card">
              <div className="proj-kpi-top">
                <span className="proj-kpi-num">05</span>
                <span className="proj-kpi-icon" aria-hidden="true">
                  <Layers />
                </span>
              </div>
              <span className="proj-kpi-label">Active Initiatives</span>
              <p>Covering rural districts, urban bioeconomies, and national programs.</p>
            </div>
            <div className="proj-kpi-card">
              <div className="proj-kpi-top">
                <span className="proj-kpi-num">100%</span>
                <span className="proj-kpi-icon" aria-hidden="true">
                  <Recycle />
                </span>
              </div>
              <span className="proj-kpi-label">Circular &amp; Integrated</span>
              <p>Linking waste, clean energy, soil fertility, and food security.</p>
            </div>
            <div className="proj-kpi-card">
              <div className="proj-kpi-top">
                <span className="proj-kpi-num">AI + MRV</span>
                <span className="proj-kpi-icon" aria-hidden="true">
                  <Cpu />
                </span>
              </div>
              <span className="proj-kpi-label">High-Integrity Verification</span>
              <p>Empirical field records, remote sensing, and auditable GHG accounting.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Project Cards Grid (01 Featured Row + 02-05 2-Column Editorial Grid) */}
      <section className="section proj-portfolio-band" id="active-projects-grid">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Project Portfolio</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              Explore our <span>active initiatives.</span>
            </h2>
            <p className="home-section-desc">
              Select any project to inspect technical specifications, system workflow diagrams,
              verified benefits, and regional photo galleries.
            </p>
          </div>

          <div className="proj-cards-grid">
            {activeProjects.map((project, idx) => (
              <article
                className={`proj-card${idx === 0 ? ' is-featured' : ''}`}
                key={project.slug}
                id={`card-${project.slug}`}
              >
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="proj-card-media aspect-[16/10]"
                  aria-label={`View details for ${project.title}`}
                >
                  <img
                    src={project.heroImage.src}
                    alt={project.heroImage.alt}
                    loading="lazy"
                    width={640}
                    height={400}
                    className="h-full w-full object-cover"
                    style={
                      project.heroImage.objectPosition
                        ? { objectPosition: project.heroImage.objectPosition }
                        : undefined
                    }
                  />
                  <span className="proj-card-status">
                    {project.isRealFieldPhotography
                      ? `${project.status} · Real Field Photos`
                      : project.status}
                  </span>
                </Link>

                <div className="proj-card-body">
                  <div className="proj-card-top">
                    <span className="proj-card-num">Project {project.index}</span>
                    <button
                      type="button"
                      onClick={() => handleLocateOnMap(project.slug)}
                      className="locate-marker-btn"
                      title="Show location on map"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Locate on Map</span>
                    </button>
                  </div>

                  <h2>
                    <Link to="/projects/$slug" params={{ slug: project.slug }}>
                      {project.title}
                    </Link>
                  </h2>

                  <div className="proj-card-location">
                    <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
                    <span>{project.location}</span>
                  </div>

                  <p>{project.summary}</p>

                  <div className="active-project-tags">
                    {project.focusAreas.map((area) => (
                      <span key={area} className="active-project-tag">
                        {area}
                      </span>
                    ))}
                  </div>

                  <div className="proj-card-footer">
                    <Button asChild variant="brand" size="sm" className="proj-explore-btn">
                      <Link to="/projects/$slug" params={{ slug: project.slug }}>
                        <span>Explore Project</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </Button>
                    <Link
                      to="/projects/$slug"
                      params={{ slug: project.slug }}
                      className="text-link active-project-details-link"
                    >
                      View Full Specifications <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Work With Us Closing Banner */}
      <section className="proj-cta-band">
        <div className="shell">
          <div className="proj-cta-card">
            <div className="proj-cta-glow" aria-hidden="true" />
            <div className="eyebrow proj-hero-eyebrow">
              <span className="eyebrow-leaf" aria-hidden="true">
                <Leaf />
              </span>
              <span>Work With Us</span>
            </div>
            <h2>Interested in partnering on one of these projects? Let&apos;s talk.</h2>
            <p>
              Whether you are an institutional development partner, regional government agency, clean
              energy investor, or community cooperative, we invite open collaboration.
            </p>
            <div className="proj-cta-actions">
              <Link className="sol-btn-primary" to="/contact">
                <span>Partner With Us</span>
                <ArrowUpRight />
              </Link>
              <a className="sol-btn-outline" href="tel:+251923275050">
                <Phone />
                <span>Call Our Team</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
