import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  CircleDollarSign,
  Database,
  Leaf,
  MapPin,
  Microscope,
  Network,
  Repeat2,
  Sprout,
  Workflow,
  Zap,
} from 'lucide-react';
import { media, mediaAlt } from '@/lib/media';
import { AfricaOutlineMap } from '@/components/AfricaOutlineMap';

const solutions = [
  {
    id: 'advisory',
    title: 'Climate advisory & project development',
    short: 'Move a climate idea toward a practical, investment-ready project.',
    heading: 'From climate ideas to investment-ready projects',
    body: 'We support organizations from the first project idea through feasibility, design, investment planning, finance preparation, and implementation planning.',
    capabilities: [
      'Climate strategy',
      'Feasibility assessment',
      'Technical studies',
      'Project design',
      'Emissions assessment',
      'Business modelling',
      'Investment planning',
      'Climate finance preparation',
    ],
    flow: ['Idea', 'Feasibility', 'Project design', 'Investment planning', 'Finance preparation', 'Implementation'],
    icon: Microscope,
  },
  {
    id: 'energy',
    title: 'Renewable energy & biogas',
    short: 'Connect agricultural resources with renewable energy systems.',
    heading: 'Turning resources into clean energy',
    body: 'Biogas systems can convert livestock manure and other organic waste into renewable energy while producing nutrient-rich digestate. Our work spans assessment, design, technology selection, implementation, and operations planning.',
    capabilities: [
      'Site assessment',
      'System design',
      'Technology selection',
      'Procurement support',
      'Installation & commissioning',
      'Operations planning',
      'Performance monitoring',
      'Technical capacity building',
    ],
    flow: ['Agricultural waste', 'Biodigester', 'Biogas', 'Energy', 'Digestate', 'Agricultural production'],
    icon: Zap,
  },
  {
    id: 'circular',
    title: 'Circular agriculture & resource recovery',
    short: 'Design productive loops for agricultural resources and by-products.',
    heading: 'Waste is not the end of the system. It can be the beginning.',
    body: 'We connect livestock, manure management, renewable energy, fertilizer, forage, crop production, and waste recovery into circular production systems.',
    capabilities: [
      'Resource recovery',
      'Energy generation',
      'Nutrient recycling',
      'Organic fertilizer',
      'Forage production',
      'Waste recovery',
    ],
    flow: ['Livestock', 'Manure', 'Biogas', 'Energy', 'Digestate', 'Fertilizer', 'Forage', 'Agriculture'],
    icon: Workflow,
  },
  {
    id: 'agriculture',
    title: 'Climate-smart agriculture',
    short: 'Bring resilience, resource efficiency, and production into view together.',
    heading: 'Productivity and resilience can grow together',
    body: 'Climate-resilient agriculture connects practical production choices with better use of soil, water, nutrients, energy, and organic resources.',
    capabilities: [
      'Manure management',
      'Nutrient recycling',
      'Forage production',
      'Soil management',
      'Water efficiency',
      'Low-emission livestock',
    ],
    flow: ['Climate risk', 'Better practices', 'Resource efficiency', 'Productivity', 'Resilience', 'Economic value'],
    icon: Sprout,
  },
  {
    id: 'finance',
    title: 'Carbon markets & climate finance',
    short: 'Build credible evidence and assess suitable finance pathways.',
    heading: 'Turning climate performance into finance',
    body: 'Our support can include project screening, greenhouse gas baselines, emissions calculations, monitoring design, carbon project documentation, financial modelling, and market readiness.',
    capabilities: [
      'Project screening',
      'Baseline development',
      'GHG calculations',
      'Monitoring design',
      'Carbon project documentation',
      'Financial modelling',
      'Investor engagement',
      'Finance preparation',
      'Carbon revenue assessment',
      'Market readiness',
    ],
    flow: ['Climate project', 'Baseline', 'GHG calculations', 'Monitoring', 'Finance readiness', 'Investment'],
    icon: CircleDollarSign,
  },
  {
    id: 'mrv',
    title: 'Digital MRV & climate data',
    short: 'Connect field activity with clear monitoring and reporting.',
    heading: 'Climate data you can measure, use and trust',
    body: 'Reliable climate action depends on reliable data. We develop digital approaches for field data collection, emissions calculations, monitoring, NDC tracking, reporting, and verification-ready evidence.',
    capabilities: [
      'Field data collection',
      'Data quality checks',
      'Emissions calculations',
      'Technology monitoring',
      'Analytics',
      'Verification-ready reporting',
    ],
    flow: ['Field data', 'Validation', 'GHG calculations', 'Monitoring', 'Analytics', 'Reporting'],
    icon: Database,
  },
  {
    id: 'inventories',
    title: 'GHG inventories & NDC support',
    short: 'Connect locally relevant project data with climate planning.',
    heading: 'Connecting project data with climate planning',
    body: 'We support greenhouse gas data systems, emissions calculations, inventory improvement, climate reporting, and NDC implementation support. We emphasize country ownership, transparent calculations, locally relevant data, and practical systems institutions can maintain over time.',
    capabilities: [
      'GHG data systems',
      'Emissions calculations',
      'Inventory improvement',
      'Climate reporting',
      'NDC tracking',
      'Institutional data systems',
    ],
    flow: ['Field & project data', 'GHG data system', 'Inventory', 'NDC tracking', 'Climate reporting', 'Better decisions'],
    icon: Network,
  },
  {
    id: 'analytics',
    title: 'AI & climate analytics',
    short: 'Explore how data analysis can inform climate decisions.',
    heading: 'Data into better climate decisions',
    body: 'We explore artificial intelligence and climate analytics for emissions estimation, anomaly detection, technology performance monitoring, agricultural decision support, data quality assessment, and climate investment analysis.',
    capabilities: [
      'Emissions estimation',
      'Anomaly detection',
      'Performance monitoring',
      'Agricultural decision support',
      'Data quality assessment',
      'Investment analysis',
    ],
    flow: ['Data', 'AI & analytics', 'Insight', 'Decision', 'Climate action'],
    icon: BarChart3,
  },
];

const journey = [
  ['01', 'Understand', 'Identify the climate and development challenge.'],
  ['02', 'Design', 'Develop a practical technical solution.'],
  ['03', 'Assess', 'Evaluate feasibility, emissions, and economics.'],
  ['04', 'Finance', 'Explore suitable finance and investment pathways.'],
  ['05', 'Implement', 'Move from planning toward real-world implementation.'],
  ['06', 'Measure', 'Monitor performance, emissions, and results.'],
  ['07', 'Scale', 'Develop pathways for replication and growth.'],
];

const buildOptions = [
  ['Develop a climate project', 'From concept toward implementation.'],
  ['Build a renewable energy solution', 'Renewable energy and biogas pathways.'],
  ['Develop a circular agriculture model', 'Connect agriculture, energy, and resource recovery.'],
  ['Build a digital MRV system', 'Turn climate activity into reliable data.'],
  ['Explore climate finance', 'Assess investment and carbon-market opportunities.'],
  ['Develop a climate business', 'Build technically sound and financially practical models.'],
];

const benefitAreas = [
  'Cleaner energy',
  'Reduced emissions',
  'Productive agriculture',
  'Resource efficiency',
  'Stronger climate data',
  'Better investment decisions',
  'Green businesses',
  'Climate finance',
  'Institutional capacity',
  'Resilient communities',
];

const connectedItems = [
  'Agriculture',
  'Energy',
  'Resource recovery',
  'Data',
  'Finance',
  'Carbon',
  'Technology',
];

function Flow({
  items,
  circular = false,
  vertical = false,
}: {
  items: string[];
  circular?: boolean;
  vertical?: boolean;
}) {
  return (
    <ol
      className={`sol-flow${vertical ? ' is-vertical' : ''}${circular ? ' is-circular' : ''}`}
    >
      {items.map((item, index) => (
        <li key={item} className="sol-flow-step">
          <span className="sol-flow-pill">
            <em className="sol-flow-idx">{String(index + 1).padStart(2, '0')}</em>
            <span>{item}</span>
          </span>
          {index < items.length - 1 && (
            <ArrowRight className="sol-flow-sep" aria-hidden="true" />
          )}
        </li>
      ))}
      {circular && (
        <li className="sol-flow-return">
          <Repeat2 aria-hidden="true" />
          <span>Back to livestock</span>
        </li>
      )}
    </ol>
  );
}

function StoryVisual({ id, flow }: { id: string; flow: string[] }) {
  if (id === 'energy') {
    return (
      <div className="sol-vis sol-vis-photo">
        <img src={media.solar} alt={mediaAlt.solar} loading="lazy" />
        <div className="sol-vis-photo-shade" aria-hidden="true" />
        <span className="sol-vis-caption">
          Renewable energy systems · illustrative photography
        </span>
        <div className="sol-vis-photo-flow">
          <Flow items={flow} />
        </div>
      </div>
    );
  }

  if (id === 'mrv') {
    return (
      <div className="sol-vis sol-vis-mrv" aria-label="Illustrative digital MRV workflow">
        <div className="sol-mrv-bar">
          <div className="sol-mrv-dots" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <strong>CLIMATE DATA WORKSPACE</strong>
        </div>
        <div className="sol-mrv-head">
          <div>
            <span>MONITORING OVERVIEW</span>
            <strong>Project evidence</strong>
          </div>
          <span className="sol-mrv-badge">
            <i aria-hidden="true" />
            Illustrative
          </span>
        </div>
        <div className="sol-mrv-metrics">
          <div className="sol-mrv-metric">
            <span>FIELD DATA</span>
            <strong>
              <Database />
            </strong>
            <small>Collection &amp; activity records</small>
          </div>
          <div className="sol-mrv-metric">
            <span>DATA QUALITY</span>
            <strong>
              <Network />
            </strong>
            <small>Validation checks</small>
          </div>
          <div className="sol-mrv-metric">
            <span>GHG ACCOUNTING</span>
            <strong>
              <BarChart3 />
            </strong>
            <small>Calculations &amp; monitoring</small>
          </div>
        </div>
        <div className="sol-mrv-chart">
          <div className="sol-mrv-chart-head">
            <span>Monitoring workflow</span>
            <span>Illustrative concept</span>
          </div>
          <svg
            viewBox="0 0 600 105"
            role="img"
            aria-label="Illustrative monitoring line, without live or quantitative data"
          >
            <defs>
              <linearGradient id="solMrvArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(117, 201, 67, 0.28)" />
                <stop offset="100%" stopColor="rgba(117, 201, 67, 0)" />
              </linearGradient>
            </defs>
            <path
              className="sol-mrv-area"
              d="M0 82 C70 74 88 44 152 56 S240 81 300 46 S404 55 455 28 S535 38 600 12 L600 98 L0 98 Z"
              fill="url(#solMrvArea)"
            />
            <path
              className="sol-mrv-line"
              d="M0 82 C70 74 88 44 152 56 S240 81 300 46 S404 55 455 28 S535 38 600 12"
            />
            <path className="sol-mrv-baseline" d="M0 98 H600" />
          </svg>
        </div>
        <div className="sol-mrv-foot">
          <span>
            <i aria-hidden="true" /> Verification-ready evidence
          </span>
          <span>
            Field data <ArrowRight aria-hidden="true" /> Reporting
          </span>
        </div>
      </div>
    );
  }

  if (id === 'circular') {
    const ringItems = flow.slice(0, 6);
    const n = ringItems.length;
    return (
      <div className="sol-vis sol-vis-circle" aria-label="Circular agriculture resource recovery cycle">
        <div className="sol-circle-diagram">
          <svg viewBox="0 0 100 100" className="sol-circle-svg" aria-hidden="true">
            <circle cx="50" cy="50" r="36" className="sol-circle-track" />
            <circle cx="50" cy="50" r="24" className="sol-circle-inner" />
          </svg>
          <div className="sol-circle-hub">
            <Leaf aria-hidden="true" />
            <strong>
              Resource
              <br />
              recovery
            </strong>
          </div>
          {ringItems.map((step, index) => {
            const angle = (index / n) * 2 * Math.PI - Math.PI / 2;
            const left = 50 + 36 * Math.cos(angle);
            const top = 50 + 36 * Math.sin(angle);
            return (
              <div
                key={step}
                className="sol-circle-pill"
                style={{ left: `${left}%`, top: `${top}%` }}
              >
                {step}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  if (id === 'agriculture') {
    return (
      <div className="sol-vis sol-vis-photo">
        <img src={media.farm} alt={mediaAlt.farm} loading="lazy" />
        <div className="sol-vis-photo-shade" aria-hidden="true" />
        <div className="sol-agri-badge">
          <Sprout aria-hidden="true" />
          <span>
            Production systems
            <br />
            <strong>built around resilience</strong>
          </span>
        </div>
        <div className="sol-vis-photo-flow">
          <Flow items={flow} />
        </div>
      </div>
    );
  }

  if (id === 'finance') {
    return (
      <div className="sol-vis sol-vis-finance">
        <div className="sol-vis-head sol-vis-head-dark">
          <span>PROJECT READINESS</span>
          <CircleDollarSign aria-hidden="true" />
        </div>
        <Flow items={flow} vertical />
        <p className="sol-finance-note">
          Carbon revenue may be one component of a stronger overall business model. It is not
          guaranteed for every project.
        </p>
      </div>
    );
  }

  if (id === 'inventories' || id === 'analytics') {
    return (
      <div className="sol-vis sol-vis-data">
        <div className="sol-data-mark" aria-hidden="true">
          {id === 'inventories' ? <Network /> : <BarChart3 />}
        </div>
        <p className="sol-data-lead">
          {id === 'inventories'
            ? 'From locally relevant data to climate planning'
            : 'A considered path from information to action'}
        </p>
        <Flow items={flow} />
      </div>
    );
  }

  return (
    <div className="sol-vis sol-vis-advisory">
      <div className="sol-vis-head">
        <span>PROJECT DEVELOPMENT</span>
        <Workflow aria-hidden="true" />
      </div>
      <Flow items={flow} vertical />
      <div className="sol-advisory-foot">
        <span>Technical studies</span>
        <span>Business modelling</span>
        <span>Finance preparation</span>
      </div>
    </div>
  );
}

export function SolutionsPage() {
  const [activeSolution, setActiveSolution] = useState(0);
  const active = solutions[activeSolution] ?? solutions[0]!;

  const selectAndScroll = (index: number, id: string) => {
    setActiveSolution(index);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="solutions-page">
      {/* 1. Full-bleed Hero Banner */}
      <section className="hero sol-hero">
        <img
          className="hero-media sol-hero-photo"
          src={media.landscape}
          alt={mediaAlt.landscape}
          fetchPriority="high"
        />
        <div className="sol-hero-scrim" aria-hidden="true" />
        <div className="shell hero-inner sol-hero-inner">
          <div className="sol-hero-copy">
            <div className="eyebrow sol-hero-eyebrow">
              <span className="eyebrow-leaf" aria-hidden="true">
                <Leaf />
              </span>
              <span>Our solutions</span>
            </div>
            <h1>
              Practical Climate Solutions.
              <br />
              <span className="hero-accent">
                Built for Africa.
                <svg viewBox="0 0 300 22" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M4 16C88 4 212 3 296 15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="hero-description">
              We connect technology, finance, agriculture, energy, data, and local partnerships to
              develop practical climate solutions that create environmental, economic, and social
              value.
            </p>
            <div className="hero-actions sol-hero-actions">
              <a className="sol-btn-primary" href="#solutions-ecosystem">
                <span>Explore our solutions</span>
                <ArrowDown />
              </a>
              <Link className="sol-btn-outline" to="/contact">
                <span>Build a project with us</span>
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
        <div className="hero-bottom sol-hero-bottom">
          <div className="shell hero-bottom-inner">
            <div className="sol-hero-tags">
              <span>TECHNOLOGY</span>
              <i aria-hidden="true" />
              <span>AGRICULTURE</span>
              <i aria-hidden="true" />
              <span>ENERGY</span>
              <i aria-hidden="true" />
              <span>FINANCE</span>
              <i aria-hidden="true" />
              <span>DATA</span>
            </div>
            <div className="sol-hero-index">
              <span>01 / 08</span>
              <span>One connected ecosystem</span>
            </div>
          </div>
        </div>
        <div className="sol-hero-curve" aria-hidden="true">
          <svg viewBox="0 0 1440 68" preserveAspectRatio="none">
            <path d="M0,68 L0,42 Q720,-22 1440,42 L1440,68 Z" />
          </svg>
        </div>
      </section>

      {/* 2. Interactive Ecosystem Map */}
      <section className="section sol-ecosystem-band" id="solutions-ecosystem">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>One connected ecosystem</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              An Ecosystem of Connected <span>Climate Solutions</span>
            </h2>
            <p className="home-section-desc">
              Climate challenges rarely exist in isolation. Our approach connects technology,
              agriculture, energy, finance, data, engineering, and local knowledge into practical
              solutions.
            </p>
          </div>

          <div className="sol-eco-layout">
            <div
              className="sol-eco-diagram"
              aria-label="Interactive map of connected climate solution areas"
            >
              <svg className="sol-eco-svg" viewBox="0 0 100 100" aria-hidden="true">
                <circle cx="50" cy="50" r="37" className="sol-eco-ring" />
                {solutions.map((sol, idx) => {
                  const angle = (idx / solutions.length) * 2 * Math.PI - Math.PI / 2;
                  const x2 = 50 + 37 * Math.cos(angle);
                  const y2 = 50 + 37 * Math.sin(angle);
                  return (
                    <line
                      key={sol.id}
                      x1="50"
                      y1="50"
                      x2={x2}
                      y2={y2}
                      className={activeSolution === idx ? 'is-active' : ''}
                    />
                  );
                })}
              </svg>
              <div className="sol-eco-center">
                <span>AFRICA CLIMATE ACTIONS</span>
                <strong>
                  Practical climate
                  <br />
                  solutions
                </strong>
                <i>Connected by design</i>
              </div>
              {solutions.map(({ id, title, icon: Icon }, index) => {
                const angle = (index / solutions.length) * 2 * Math.PI - Math.PI / 2;
                const left = 50 + 38 * Math.cos(angle);
                const top = 50 + 38 * Math.sin(angle);
                return (
                  <button
                    type="button"
                    key={id}
                    style={{ left: `${left}%`, top: `${top}%` }}
                    className={`sol-eco-node${activeSolution === index ? ' is-active' : ''}`}
                    onMouseEnter={() => setActiveSolution(index)}
                    onFocus={() => setActiveSolution(index)}
                    onClick={() => selectAndScroll(index, id)}
                    aria-pressed={activeSolution === index}
                    aria-label={`${title}. Select and open this solution`}
                  >
                    <span className="sol-eco-node-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="sol-eco-node-title">{title}</span>
                  </button>
                );
              })}
            </div>

            <div className="sol-eco-detail" aria-live="polite">
              <span className="sol-eco-detail-pill">
                CAPABILITY {String(activeSolution + 1).padStart(2, '0')} / 08
              </span>
              <h3>{active.title}</h3>
              <p>{active.short}</p>
              <a
                className="sol-eco-link"
                href={`#${active.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  selectAndScroll(activeSolution, active.id);
                }}
              >
                <span>Explore this capability</span>
                <ArrowRight />
              </a>
            </div>
          </div>

          <div className="sol-eco-mobile" aria-label="Solution areas">
            {solutions.map(({ id, title, short, icon: Icon }, index) => (
              <button
                type="button"
                key={id}
                className={activeSolution === index ? 'is-active' : ''}
                onClick={() => selectAndScroll(index, id)}
              >
                <span className="sol-eco-mobile-icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="sol-eco-mobile-copy">
                  <strong>{title}</strong>
                  <small>{short}</small>
                </span>
                <ArrowRight className="sol-eco-mobile-arrow" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Eight Structured Editorial Solution Blocks */}
      <section className="section sol-stories-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Connected capabilities</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              From project idea to <span>practical climate action.</span>
            </h2>
            <p className="home-section-desc">
              Each capability can stand on its own. Together, they help shape technically grounded,
              measurable, and finance-aware climate work.
            </p>
          </div>

          <div className="sol-quick-tabs" role="navigation" aria-label="Jump to solution">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <button
                  type="button"
                  key={solution.id}
                  className={`sol-quick-tab${activeSolution === index ? ' is-active' : ''}`}
                  onClick={() => selectAndScroll(index, solution.id)}
                >
                  <Icon aria-hidden="true" />
                  <span>
                    <em>0{index + 1}</em> {solution.title}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="sol-stories-stack">
            {solutions.map((solution, index) => {
              const Icon = solution.icon;
              return (
                <article
                  className={`sol-story-card${index % 2 ? ' is-reversed' : ''}`}
                  id={solution.id}
                  key={solution.id}
                >
                  <div className="sol-story-visual">
                    <StoryVisual id={solution.id} flow={solution.flow} />
                  </div>
                  <div className="sol-story-copy">
                    <div className="sol-story-meta">
                      <span className="sol-story-index">
                        SOLUTION {String(index + 1).padStart(2, '0')} <span>/ 08</span>
                      </span>
                      <span className="sol-story-icon-badge" aria-hidden="true">
                        <Icon />
                      </span>
                    </div>
                    <div className="about-eyebrow-pill">{solution.title}</div>
                    <h2>{solution.heading}</h2>
                    <p>{solution.body}</p>
                    <ul className="sol-cap-pills">
                      {solution.capabilities.map((item) => (
                        <li key={item}>
                          <span aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {solution.id === 'finance' && (
                      <p className="sol-finance-caveat">
                        Carbon finance opportunities depend on project conditions and assessment.
                        Carbon revenue is not assured.
                      </p>
                    )}
                    {solution.id === 'mrv' && (
                      <div className="sol-illustrative-note">Illustrative concept</div>
                    )}
                    {solution.id === 'advisory' && (
                      <Link className="sol-story-cta" to="/contact">
                        <span>Discuss a project</span>
                        <ArrowUpRight />
                      </Link>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. 7-Step Practical Path */}
      <section className="section sol-journey-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>A practical path</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              From Climate Challenge to <span>Working Solution</span>
            </h2>
            <p className="home-section-desc">
              End-to-end project thinking keeps technical design, feasibility, finance,
              implementation, and measurement connected.
            </p>
          </div>
          <ol className="sol-journey-grid">
            {journey.map(([number, title, description]) => (
              <li key={number} className="sol-journey-card">
                <span className="sol-journey-num">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. Featured Solution Banner */}
      <section className="sol-featured-band">
        <img src={media.farm} alt={mediaAlt.farm} loading="lazy" />
        <div className="sol-featured-scrim" aria-hidden="true" />
        <div className="sol-featured-note">Illustrative stock photography</div>
        <div className="shell sol-featured-inner">
          <div className="sol-featured-copy">
            <div className="eyebrow sol-hero-eyebrow">
              <span className="eyebrow-leaf" aria-hidden="true">
                <Leaf />
              </span>
              <span>Featured solution</span>
            </div>
            <h2>Integrated Biogas, Forage and Dairy Circular Economy Project</h2>
            <div className="sol-featured-location">
              <MapPin aria-hidden="true" />
              <span>Furi, Sheger City, Ethiopia</span>
            </div>
            <p>
              An integrated circular agriculture concept connecting livestock production, renewable
              energy, organic fertilizer, forage production, and clean transport energy.
            </p>
            <div className="sol-featured-benefits">
              <span>Potential benefit areas</span>
              <ul>
                {[
                  'Reduced methane emissions',
                  'Renewable energy',
                  'Improved manure management',
                  'Nutrient recycling & organic fertilizer',
                  'Forage and feed production',
                  'Reduced waste and fossil energy dependence',
                  'Business and potential carbon finance opportunities',
                ].map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <Link className="sol-btn-light" to="/featured-project">
              <span>Explore the project</span>
              <ArrowUpRight />
            </Link>
          </div>
          <div className="sol-featured-system">
            <div className="sol-featured-system-label">A connected resource cycle</div>
            <Flow
              items={[
                'Livestock',
                'Manure',
                'Biodigester',
                'Biogas',
                'Energy',
                'Digestate',
                'Organic fertilizer',
                'Forage & feed',
              ]}
              vertical
              circular
            />
          </div>
        </div>
      </section>

      {/* 6. Connected Network */}
      <section className="section sol-connected-band">
        <div className="shell sol-connected-inner">
          <div className="sol-connected-copy">
            <div className="about-eyebrow-pill">The difference is in the connections</div>
            <h2>
              Climate Solutions Work Better When They <span>Work Together.</span>
            </h2>
            <p>
              Agriculture, energy, resource recovery, data, finance, carbon, and technology are
              linked parts of practical climate solutions, not isolated problems.
            </p>
          </div>
          <div
            className="sol-connected-network"
            aria-label="Interconnected solution areas around practical climate solutions"
          >
            <svg viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="36" className="sol-net-ring" />
              {connectedItems.map((item, index) => {
                const angle = (index / connectedItems.length) * 2 * Math.PI - Math.PI / 2;
                return (
                  <line
                    key={item}
                    x1="50"
                    y1="50"
                    x2={50 + 36 * Math.cos(angle)}
                    y2={50 + 36 * Math.sin(angle)}
                  />
                );
              })}
            </svg>
            <div className="sol-connected-center">
              Practical climate
              <br />
              <strong>solutions</strong>
            </div>
            {connectedItems.map((item, index) => {
              const angle = (index / connectedItems.length) * 2 * Math.PI - Math.PI / 2;
              const left = 50 + 37 * Math.cos(angle);
              const top = 50 + 37 * Math.sin(angle);
              return (
                <span
                  className="sol-connected-item"
                  style={{ left: `${left}%`, top: `${top}%` }}
                  key={item}
                >
                  {item}
                </span>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Designed Around Africa */}
      <section className="section sol-africa-band">
        <div className="shell sol-africa-card">
          <div
            className="sol-africa-map"
            aria-label="Illustrative outline map of Africa, with no project or coverage data"
          >
            <div className="sol-africa-glow" aria-hidden="true" />
            <AfricaOutlineMap
              variant="solutions"
              ariaLabel="Geographically accurate outline of the African continent and Madagascar"
            />
            <span>Designed around Africa</span>
          </div>
          <div className="sol-africa-copy">
            <div className="about-eyebrow-pill">Local context. Practical ambition.</div>
            <h2>
              Designed Around <span>Africa</span>
            </h2>
            <p>
              Africa requires climate solutions designed around its own production systems,
              institutions, markets, resources, and development priorities.
            </p>
            <p>
              We combine local implementation experience with international climate methods, digital
              technologies, engineering, science, and finance.
            </p>
            <div className="sol-africa-tags">
              {[
                'People',
                'Partnerships',
                'Science',
                'Engineering',
                'Technology',
                'Finance',
                'Local knowledge',
              ].map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. One Solution. Multiple Benefits. */}
      <section className="section sol-benefits-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>A wider view of value</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              One Solution. <span>Multiple Benefits.</span>
            </h2>
            <p className="home-section-desc">
              We consider the broader environmental, economic, and social value that connected
              climate solutions can support, without reducing impact to a single number.
            </p>
          </div>
          <div className="sol-benefit-network">
            {benefitAreas.map((item, index) => (
              <span key={item} className="sol-benefit-pill">
                <em>{String(index + 1).padStart(2, '0')}</em>
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 9. What Climate Solution Are You Building? (01–06) */}
      <section className="section sol-build-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Start with the challenge</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              What Climate Solution <span>Are You Building?</span>
            </h2>
            <p className="home-section-desc">
              Bring a project idea, a technical question, or a climate investment challenge. We can
              explore the right starting point together.
            </p>
          </div>
          <div className="sol-build-grid">
            {buildOptions.map(([title, body], index) => (
              <Link to="/contact" key={title} className="sol-build-card">
                <div className="sol-build-top">
                  <span className="sol-build-num">0{index + 1}</span>
                  <span className="sol-build-arrow" aria-hidden="true">
                    <ArrowUpRight />
                  </span>
                </div>
                <h3>{title}</h3>
                <p>{body}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Final CTA */}
      <section className="sol-cta-band">
        <div className="shell">
          <div className="sol-cta-card">
            <div className="sol-cta-glow" aria-hidden="true" />
            <div className="eyebrow sol-hero-eyebrow">
              <span className="eyebrow-leaf" aria-hidden="true">
                <Leaf />
              </span>
              <span>Africa Climate Actions PLC</span>
            </div>
            <h2>Have a Climate Challenge?</h2>
            <p>Let’s turn it into a practical solution.</p>
            <div className="sol-cta-actions">
              <Link className="sol-btn-primary" to="/contact">
                <span>Partner with us</span>
                <ArrowUpRight />
              </Link>
              <Link className="sol-btn-outline" to="/contact">
                <span>Develop a project</span>
                <ArrowUpRight />
              </Link>
              <Link className="sol-btn-outline" to="/carbon-markets">
                <span>Explore climate finance</span>
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
