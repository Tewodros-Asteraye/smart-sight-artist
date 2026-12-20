import { Link } from '@tanstack/react-router';
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  ChevronRight,
  Cog,
  Coins,
  Compass,
  Cpu,
  Database,
  Eye,
  FileText,
  FlaskConical,
  Globe,
  Handshake,
  Leaf,
  Lightbulb,
  Network,
  Rocket,
  Search,
  Settings,
  Star,
  Target,
  TrendingUp,
  Users,
  Wrench,
  Zap,
  Recycle,
} from 'lucide-react';
import { useState } from 'react';
import { team, teamPortraits } from '@/lib/site-content';
import { media, mediaAlt } from '@/lib/media';
import { Button } from '@/components/ui/button';
import { AfricaOutlineMap } from '@/components/AfricaOutlineMap';
import partnerMoa from '@/assets/partner-moa.png';
import partnerMopd from '@/assets/partner-mopd.png';
import partnerWsu from '@/assets/partner-wsu.jpg';
import partnerIlri from '@/assets/partner-ilri.png';
import partnerWorldbank from '@/assets/partner-worldbank.png';
import partnerUndp from '@/assets/partner-undp.png';
import partnerUnep from '@/assets/partner-unep.jpg';
import windHills from '@/assets/projects/waste-biogas-facility.webp';
import droneSurvey from '@/assets/projects/geospatial-drone-survey.webp';
import harvestGrain from '@/assets/projects/east-africa-harvest.webp';
import saplingHands from '@/assets/projects/agroforestry-canopy.webp';

const capabilities = [
  {
    name: 'Science',
    icon: FlaskConical,
    note: 'Climate science and research methods ground every project.',
    image: media.data,
    imageAlt: mediaAlt.data,
  },
  {
    name: 'Engineering',
    icon: Cog,
    note: 'Technical design turns concepts into functioning systems.',
    image: windHills,
    imageAlt: 'Wind turbines across lush green rolling hills',
  },
  {
    name: 'Finance',
    icon: Coins,
    note: 'Climate finance and investment planning make projects viable.',
    image: harvestGrain,
    imageAlt: 'Hands holding golden harvest grain',
  },
  {
    name: 'Digital technologies',
    icon: Cpu,
    note: 'Data systems and digital tools support measurement and decisions.',
    image: droneSurvey,
    imageAlt: 'Aerial monitoring drone in flight',
  },
  {
    name: 'Local knowledge',
    icon: Users,
    note: 'Solutions are designed around local production systems and institutions.',
    image: media.landscape,
    imageAlt: mediaAlt.landscape,
  },
  {
    name: 'Partnerships',
    icon: Handshake,
    note: 'Collaboration connects government, research, finance, and communities.',
    image: saplingHands,
    imageAlt: 'Hands cradling a young green sapling in fertile soil',
  },
];

const journey = [
  { num: '01', label: 'Concept development', icon: Lightbulb },
  { num: '02', label: 'Feasibility', icon: Search },
  { num: '03', label: 'Financing', icon: Coins },
  { num: '04', label: 'Implementation', icon: Settings },
  { num: '05', label: 'Monitoring', icon: Activity },
  { num: '06', label: 'Reporting', icon: FileText },
  { num: '07', label: 'Scaling', icon: Rocket },
];

const expertise = [
  {
    icon: Zap,
    name: 'Renewable Energy & Biogas',
    body: 'Site assessment, system design, technology selection, installation, commissioning, and performance monitoring for biogas and renewable energy systems.',
  },
  {
    icon: Leaf,
    name: 'Climate-Smart Agriculture',
    body: 'Improved manure management, nutrient recycling, forage production, soil management, and climate-resilient agricultural technologies.',
  },
  {
    icon: BarChart3,
    name: 'Carbon Markets & Climate Finance',
    body: 'Project screening, greenhouse gas baselines, emissions calculations, monitoring design, financial modelling, and climate finance preparation.',
  },
  {
    icon: Database,
    name: 'Digital MRV & Climate Data',
    body: 'Digital solutions for greenhouse gas inventories, NDC tracking, field data collection, emissions calculations, and verification-ready reporting.',
  },
  {
    icon: Compass,
    name: 'Climate Advisory & Business Models',
    body: 'Climate strategy, feasibility assessment, project design, investment planning, and business modelling around climate technologies.',
  },
  {
    icon: Recycle,
    name: 'Circular Bioeconomy & Resource Recovery',
    body: 'Converting agricultural waste into energy, fertilizer, feed-related resources, and other productive inputs.',
  },
];

const ideaFlow = ['Idea', 'Science', 'Engineering', 'Finance', 'Implementation', 'Measurement', 'Scale'];

const ecosystem = ['Government', 'Research', 'Finance', 'Technology', 'Development', 'Private sector', 'Communities'];

const partnerLogos = [
  { src: partnerMoa, name: 'Ethiopian Ministry of Agriculture', round: false },
  { src: partnerMopd, name: 'Ethiopian Ministry of Planning and Development', round: false },
  { src: partnerWsu, name: 'Wolaita Sodo University', round: true },
  { src: partnerIlri, name: 'International Livestock Research Institute (ILRI)', round: false },
  { src: partnerWorldbank, name: 'World Bank', round: false },
  { src: partnerUndp, name: 'United Nations Development Programme (UNDP)', round: false },
  { src: partnerUnep, name: 'United Nations Environment Programme (UNEP)', round: false },
];

const principles = [
  { name: 'Practical', body: 'Turn climate ideas into practical projects.', icon: Wrench },
  { name: 'Measurable', body: 'Design projects around measurable results.', icon: BarChart3 },
  {
    name: 'Connected',
    body: 'Connect climate action with technology, finance, agriculture, energy, data and partnerships.',
    icon: Network,
  },
  {
    name: 'Scalable',
    body: 'Develop solutions that can move from concept toward implementation and scaling.',
    icon: TrendingUp,
  },
];

export function AboutPage() {
  const [activeCap, setActiveCap] = useState(0);

  return (
    <main className="about-page">
      {/* 1. Hero Section */}
      <section className="hero about-hero-pro">
        <img
          className="hero-media about-hero-photo"
          src={media.landscape}
          alt={mediaAlt.landscape}
          fetchPriority="high"
        />
        <div className="about-hero-scrim" aria-hidden="true" />
        <div className="shell hero-inner about-hero-inner">
          <div className="about-hero-copy">
            <nav className="about-breadcrumb-pill" aria-label="Breadcrumb">
              <Link to="/">Home</Link>
              <ChevronRight aria-hidden="true" />
              <span>About</span>
            </nav>
            <div className="eyebrow about-hero-eyebrow">
              <span className="eyebrow-leaf" aria-hidden="true">
                <Leaf />
              </span>
              <span>About Africa Climate Actions</span>
            </div>
            <h1>
              Turning Climate Challenges into{' '}
              <span className="hero-accent">
                Practical Solutions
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
              Africa Climate Actions PLC is an African climate solutions company working at the
              intersection of technology, agriculture, energy, climate finance, and digital
              innovation.
            </p>
            <div className="hero-actions about-hero-actions">
              <Button asChild variant="brand" size="lg" className="home-btn-primary">
                <Link to="/services">
                  <span>Explore Our Solutions</span>
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild variant="heroOutline" size="lg" className="home-btn-outline">
                <Link to="/contact">
                  <span>Partner With Us</span>
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="about-hero-curve" aria-hidden="true">
          <svg viewBox="0 0 1440 68" preserveAspectRatio="none">
            <path d="M0,68 L0,42 Q720,-22 1440,42 L1440,68 Z" />
          </svg>
        </div>
      </section>

      {/* 2. Who We Are — Company Introduction */}
      <section className="section about-intro-band">
        <div className="shell about-intro-grid">
          <div className="about-intro-copy">
            <div className="about-eyebrow-pill">Who we are</div>
            <h2>
              An African climate <span>solutions company.</span>
            </h2>
            <p>
              Africa Climate Actions PLC is an African climate solutions company that turns climate
              priorities into practical projects, technologies, finance opportunities, and
              measurable results.
            </p>
            <p>
              We work across renewable energy, climate smart agriculture, carbon markets, climate
              finance, circular bioeconomy, and digital MRV.
            </p>
            <p>
              Our approach brings together science, engineering, finance, digital technology, local
              knowledge, and partnerships to develop solutions suited to African production systems
              and development priorities.
            </p>
          </div>
          <figure className="about-intro-visual">
            <div className="about-intro-frame">
              <img src={media.solar} alt={mediaAlt.solar} loading="lazy" />
              <div className="about-intro-glow" aria-hidden="true" />
            </div>
            <figcaption className="image-caption">Illustrative stock photography</figcaption>
          </figure>
        </div>
      </section>

      {/* 3. What We Believe + Purpose, Mission & Vision Ribbon */}
      <section className="about-belief-mv-section">
        <div className="shell">
          <div className="about-belief-card">
            <div className="about-belief-head">
              <span className="about-belief-emblem" aria-hidden="true">
                <Globe />
              </span>
              <div className="about-belief-text">
                <div className="about-eyebrow-pill">What we believe</div>
                <p className="about-belief-statement-pro">
                  Climate action should go beyond plans and reports.
                </p>
                <p className="about-belief-support-pro">
                  It should result in functioning technologies, stronger enterprises, measurable
                  emissions reductions, better use of resources, new investment opportunities, and
                  improved livelihoods.
                </p>
              </div>
            </div>

            <div className="about-mv-grid">
              <article className="about-mv-card">
                <span className="about-mv-icon" aria-hidden="true">
                  <Star />
                </span>
                <h3>Our Purpose</h3>
                <p>
                  To turn climate challenges into investable and implementable solutions that
                  improve livelihoods, strengthen food and energy systems, reduce greenhouse gas
                  emissions, and build climate resilience.
                </p>
              </article>
              <article className="about-mv-card">
                <span className="about-mv-icon" aria-hidden="true">
                  <Target />
                </span>
                <h3>Our mission</h3>
                <p>
                  To design, finance, implement, and monitor scalable climate solutions that
                  generate measurable environmental, economic, and social value.
                </p>
              </article>
              <article className="about-mv-card">
                <span className="about-mv-icon" aria-hidden="true">
                  <Eye />
                </span>
                <h3>Our vision</h3>
                <p>
                  To become a trusted African climate solutions company connecting technology,
                  finance, data, and implementation.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 4. How We Work — Six Capabilities Photo Cards */}
      <section className="section about-capabilities-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>How we work</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              Six capabilities, <span>one outcome.</span>
            </h2>
            <p className="home-section-desc">
              We combine science, engineering, finance, digital technologies, local knowledge, and
              partnerships — all connected to one goal: practical climate solutions.
            </p>
          </div>
          <div className="about-cap-grid" role="group" aria-label="Our six capabilities">
            {capabilities.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <button
                  type="button"
                  key={cap.name}
                  className={`about-cap-card${activeCap === i ? ' is-active' : ''}`}
                  onClick={() => setActiveCap(i)}
                  onMouseEnter={() => setActiveCap(i)}
                  aria-pressed={activeCap === i}
                >
                  <div className="about-cap-media">
                    <img src={cap.image} alt={cap.imageAlt} loading="lazy" />
                    <div className="about-cap-shade" aria-hidden="true" />
                    <span className="about-cap-num">0{i + 1}</span>
                    <span className="about-cap-badge" aria-hidden="true">
                      <Icon />
                    </span>
                  </div>
                  <div className="about-cap-body">
                    <h3>{cap.name}</h3>
                    <p>{cap.note}</p>
                  </div>
                </button>
              );
            })}
          </div>
          <div className="about-cap-outcome" aria-live="polite">
            <Leaf aria-hidden="true" />
            <span>
              <strong>Practical Climate Solutions</strong> —{' '}
              {capabilities[activeCap]?.name}: {capabilities[activeCap]?.note}
            </span>
          </div>
        </div>
      </section>

      {/* 5. Our Project Journey — Horizontal Connected Timeline */}
      <section className="section about-journey-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Our project journey</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              From early concept <span>to scaling.</span>
            </h2>
            <p className="home-section-desc">
              Our projects are designed around measurable results — from early concept development
              through feasibility, financing, implementation, monitoring, reporting, and scaling.
            </p>
          </div>
          <ol className="about-timeline">
            {journey.map(({ num, label, icon: Icon }, i) => (
              <li key={num} className="about-timeline-step">
                <div className="about-timeline-top">
                  <span className="about-timeline-node" aria-hidden="true">
                    <Icon />
                  </span>
                  {i < journey.length - 1 && (
                    <span className="about-timeline-connector" aria-hidden="true">
                      <ArrowRight />
                    </span>
                  )}
                </div>
                <span className="about-timeline-num">{num}</span>
                <span className="about-timeline-label">{label}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Areas of Expertise */}
      <section className="section about-expertise-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>What we do</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              Our areas of <span>expertise.</span>
            </h2>
            <p className="home-section-desc">
              Connected capabilities across energy, agriculture, finance, data, and the circular
              bioeconomy.
            </p>
          </div>
          <div className="about-expertise-grid">
            {expertise.map((area, i) => {
              const Icon = area.icon;
              return (
                <article className="about-expertise-card" key={area.name}>
                  <div className="about-expertise-top">
                    <span className="about-expertise-icon" aria-hidden="true">
                      <Icon />
                    </span>
                    <span className="about-expertise-num">0{i + 1}</span>
                  </div>
                  <h3>{area.name}</h3>
                  <p>{area.body}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Built Around Africa — Showcase with Clipped Africa Silhouette */}
      <section className="about-africa-band">
        <div className="shell">
          <div className="about-africa-showcase">
            <div className="about-africa-copy-pro">
              <div className="eyebrow about-africa-eyebrow">Why Africa</div>
              <h2>
                Built Around <span>Africa</span>
              </h2>
              <p>
                Africa requires climate solutions designed around its own production systems,
                institutions, markets, resources, and development priorities.
              </p>
              <p>
                We combine local implementation experience with international climate methods,
                digital technologies, engineering, science, and finance.
              </p>
              <div className="about-africa-tags-pro" aria-label="Elements of our Africa-first approach">
                {['Technology', 'Agriculture', 'Energy', 'Finance', 'Data', 'Partnerships'].map(
                  (tag) => (
                    <span key={tag} className="about-africa-tag-pro">
                      <Check aria-hidden="true" />
                      {tag}
                    </span>
                  ),
                )}
              </div>
            </div>
            <div className="about-africa-visual-pro" aria-hidden="true">
              <div className="about-africa-halo" />
              <AfricaOutlineMap
                variant="about"
                imageHref={windHills}
                className="about-africa-map-svg"
                showMarker
              />
            </div>
          </div>
        </div>
      </section>

      {/* 8. From Idea to Implementation */}
      <section className="section about-ideaflow-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Our approach</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              From idea to <span>implementation.</span>
            </h2>
          </div>
          <ol className="about-ideaflow-pro">
            {ideaFlow.map((step, i) => (
              <li key={step} className="about-ideaflow-item">
                <span className="about-ideaflow-pill">
                  <span className="about-ideaflow-idx">0{i + 1}</span>
                  <span>{step}</span>
                </span>
                {i < ideaFlow.length - 1 && (
                  <ArrowRight className="about-ideaflow-arrow" aria-hidden="true" />
                )}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. Our People — Executive Team Cards (100% Original Portraits) */}
      <section className="section about-team-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Our people</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              The people connecting <span>the possibilities.</span>
            </h2>
          </div>
          <div className="about-team-grid-pro">
            {team.map(([name, role, description]) => {
              const portrait = teamPortraits[name];
              return (
                <article className="about-team-card" key={name}>
                  {portrait && (
                    <div className="about-team-frame">
                      <img
                        className="about-team-portrait"
                        src={portrait}
                        alt={`${name} — ${role}`}
                        loading="lazy"
                      />
                    </div>
                  )}
                  <div className="about-team-info">
                    <h3>{name}</h3>
                    <div className="about-team-role">{role}</div>
                    <p>{description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. Who We Work With — Partners Ecosystem */}
      <section className="section about-partners-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Who we work with</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              We Don&apos;t Work <span>Alone</span>
            </h2>
            <p className="home-section-desc">
              Climate action requires collaboration across government, research, finance,
              technology, development, and the private sector.
            </p>
          </div>
          <div className="about-eco-pills">
            {ecosystem.map((item) => (
              <span key={item} className="about-eco-pill">
                {item}
              </span>
            ))}
          </div>
          <div className="about-partners-grid">
            {partnerLogos.map((p) => (
              <figure key={p.name} className="about-partner-card">
                <div className="about-partner-img-wrap">
                  <img
                    src={p.src}
                    alt={`${p.name} logo`}
                    loading="lazy"
                    className={p.round ? 'logo-round-mask' : ''}
                  />
                </div>
                <figcaption>{p.name}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Our Principles */}
      <section className="section about-principles-band">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Our principles</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              How we think about <span>climate work.</span>
            </h2>
          </div>
          <div className="about-principles-grid">
            {principles.map(({ name, body, icon: Icon }, i) => (
              <article key={name} className="about-principle-card">
                <div className="about-principle-head">
                  <span className="about-principle-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span className="about-principle-num">0{i + 1}</span>
                </div>
                <h3>{name}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Final Call-to-Action Banner */}
      <section className="about-final-cta-section">
        <div className="shell">
          <div className="about-final-cta-card">
            <img
              src={media.landscape}
              alt=""
              aria-hidden="true"
              className="about-final-cta-bg"
              loading="lazy"
            />
            <div className="about-final-cta-scrim" aria-hidden="true" />
            <div className="about-final-cta-content">
              <div className="eyebrow about-hero-eyebrow">
                <span className="eyebrow-leaf" aria-hidden="true">
                  <Leaf />
                </span>
                <span>Let&apos;s build together</span>
              </div>
              <h2>
                Have a climate challenge? Let&apos;s turn it into a{' '}
                <span>practical solution.</span>
              </h2>
              <div className="hero-actions about-final-cta-actions">
                <Button asChild variant="brand" size="lg" className="home-btn-primary">
                  <Link to="/contact">
                    <span>Partner With Us</span>
                    <ArrowUpRight />
                  </Link>
                </Button>
                <Button asChild variant="heroOutline" size="lg" className="home-btn-outline">
                  <Link to="/services">
                    <span>Explore Our Solutions</span>
                    <ArrowRight />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
