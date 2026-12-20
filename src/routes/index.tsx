import { createFileRoute, Link } from '@tanstack/react-router';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  ChevronDown,
  Coins,
  Leaf,
  MapPin,
  Radio,
  Activity,
  ChartNoAxesCombined,
  ShieldCheck,
  Sprout,
  Sun,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ServicesGrid, CircularRing, MrvDashboard, PartnersGrid } from '@/components/home-sections';
import { HeroMedia } from '@/components/hero-media';
import { media, mediaAlt } from '@/lib/media';

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'Africa Climate Actions PLC | Climate Solutions Built for Africa' },
      {
        name: 'description',
        content:
          'Practical climate solutions connecting renewable energy, climate-smart agriculture, carbon markets, climate finance, and digital MRV across Africa.',
      },
      { property: 'og:title', content: 'Africa Climate Actions PLC | Climate Solutions Built for Africa' },
      {
        property: 'og:description',
        content:
          'Connecting technology, finance, agriculture, energy, and data to develop practical climate solutions for Africa.',
      },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary_large_image' },
    ],
  }),
  component: Index,
});

const focusLinks = [
  { label: 'Renewable Energy', to: '/services' as const, icon: Sun },
  { label: 'Climate-Smart Agriculture', to: '/services' as const, icon: Sprout },
  { label: 'Carbon Markets', to: '/carbon-markets' as const, icon: Coins },
  { label: 'Climate Finance', to: '/carbon-markets' as const, icon: ChartNoAxesCombined },
  { label: 'Digital MRV', to: '/digital-mrv' as const, icon: Radio },
  { label: 'Climate Advisory', to: '/services' as const, icon: Briefcase },
];

const approachItems = [
  {
    n: '01',
    title: 'Built for real-world implementation',
    body: 'From early concept and feasibility to financing, implementation, monitoring, and scaling.',
    to: '/why-africa-climate-actions' as const,
  },
  {
    n: '02',
    title: 'Connected through partnerships',
    body: 'Bringing institutions, research, investment, and communities into the same conversation.',
    to: '/partners' as const,
  },
  {
    n: '03',
    title: 'Focused on meaningful outcomes',
    body: 'Cleaner energy, productive agriculture, stronger businesses, and resilient communities.',
    to: '/impact' as const,
  },
];

function Index() {
  return (
    <main className="home-page">
      <section className="hero home-hero">
        <HeroMedia />
        <div className="shell hero-inner home-hero-inner">
          <div className="home-hero-copy">
            <div className="eyebrow home-hero-eyebrow">
              <span className="eyebrow-leaf" aria-hidden="true">
                <Leaf />
              </span>
              <span>People. Partnerships. Resilient Africa.</span>
            </div>
            <h1>
              Climate Solutions
              <br />
              Built for{' '}
              <span className="hero-accent">
                Africa.
                <svg viewBox="0 0 260 22" preserveAspectRatio="none" aria-hidden="true">
                  <path
                    d="M4 16C74 4 184 3 256 15"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>
            <p className="hero-description">
              We design, finance, implement, and digitize climate solutions across clean energy,
              climate smart agriculture, carbon markets, circular bioeconomy, and digital MRV.
            </p>
            <div className="hero-actions home-hero-actions">
              <Button variant="brand" size="lg" className="home-btn-primary" asChild>
                <Link to="/services">
                  <span>Explore Our Solutions</span>
                  <ArrowUpRight />
                </Link>
              </Button>
              <Button variant="heroOutline" size="lg" className="home-btn-outline" asChild>
                <Link to="/contact">
                  <span>Partner With Us</span>
                  <ArrowUpRight />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="hero-bottom home-hero-bottom">
          <div className="shell hero-bottom-inner">
            <span className="hero-position">
              <MapPin />
              Rooted in Africa. Connected to possibility.
            </span>
            <a href="#solutions" className="home-scroll-link">
              <span>Discover our approach</span>
              <ChevronDown size={15} />
            </a>
          </div>
        </div>
        <div className="home-hero-curve" aria-hidden="true">
          <svg viewBox="0 0 1440 72" preserveAspectRatio="none">
            <path d="M0,72 L0,46 Q720,-24 1440,46 L1440,72 Z" />
          </svg>
        </div>
      </section>

      <div className="focus-strip home-focus-strip">
        <div className="shell">
          <div className="home-focus-bar">
            <span className="home-focus-label">Our focus</span>
            <div className="home-focus-items">
              {focusLinks.map(({ label, to, icon: Icon }) => (
                <Link key={label} to={to} className="home-focus-item">
                  <span className="home-focus-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <span>{label}</span>
                </Link>
              ))}
            </div>
            <a href="#solutions" className="home-focus-cta">
              <span>Discover our approach</span>
              <ArrowRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <section className="section home-solutions-section" id="solutions">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Connected expertise. Practical solutions.</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              Climate action that moves
              <br />
              <span>Africa forward.</span>
            </h2>
            <p className="home-section-desc">
              From cleaner energy to stronger food systems, we bring science, engineering, finance,
              and local knowledge together to turn ambition into action.
            </p>
          </div>
          <ServicesGrid />
          <div className="home-solutions-foot">
            <div className="home-foot-rule-row">
              <span className="foot-line" aria-hidden="true" />
              <Leaf className="foot-leaf" aria-hidden="true" />
              <Link className="home-pill-link" to="/services">
                <span>View all solutions</span>
                <ArrowRight />
              </Link>
              <Leaf className="foot-leaf foot-leaf-flip" aria-hidden="true" />
              <span className="foot-line" aria-hidden="true" />
            </div>
            <p className="home-foot-caption">
              One connected approach. Across energy, agriculture, finance, and data.
            </p>
          </div>
        </div>
      </section>

      <section className="section project-section home-project-section">
        <div className="shell project-grid">
          <div className="project-copy home-project-copy">
            <div className="eyebrow">Featured project · Circular agriculture</div>
            <h2>
              Nothing wasted.
              <br />
              <span className="text-accent-forest">New possibilities created.</span>
            </h2>
            <div className="project-location home-location-pill">
              <MapPin />
              <span>Furi, Sheger City, Ethiopia</span>
            </div>
            <p>
              The Integrated Biogas, Forage and Dairy Circular Economy Project connects livestock,
              clean energy, organic fertilizer, and feed production in one regenerative system.
            </p>
            <p>
              We are advancing a circular agriculture concept that transforms manure from a waste
              challenge into a productive resource.
            </p>
            <figure className="project-thumb home-project-thumb">
              <div className="home-project-thumb-frame">
                <img src={media.farm} alt={mediaAlt.farm} loading="lazy" />
              </div>
              <figcaption className="image-caption">Illustrative dairy farming imagery</figcaption>
            </figure>
            <Link to="/featured-project" className="home-pill-link home-pill-link-solid">
              <span>Explore the featured project</span>
              <ArrowUpRight />
            </Link>
          </div>
          <CircularRing />
        </div>
      </section>

      <section className="section mrv-section home-mrv-section">
        <div className="shell mrv-grid">
          <div className="mrv-copy home-mrv-copy">
            <div className="eyebrow">Digital MRV &amp; climate intelligence</div>
            <h2>
              Better data.
              <br />
              <span>Stronger climate decisions.</span>
            </h2>
            <p>
              Credible climate action starts with credible evidence. Our digital MRV approach
              connects field activities with greenhouse gas accounting, reporting, and verification.
            </p>
            <div className="mrv-points home-mrv-points">
              <span>
                <Radio />
                Field &amp; sensor data
              </span>
              <span>
                <Activity />
                Emissions calculations
              </span>
              <span>
                <ChartNoAxesCombined />
                NDC tracking &amp; analytics
              </span>
              <span>
                <ShieldCheck />
                Verification-ready reports
              </span>
            </div>
            <Button variant="inverse" size="lg" className="home-btn-light" asChild>
              <Link to="/digital-mrv">
                <span>Explore Digital MRV</span>
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
          <MrvDashboard />
        </div>
      </section>

      <section className="section home-approach-section">
        <div className="shell approach-grid">
          <div className="home-approach-lead">
            <div className="eyebrow text-primary">Our approach</div>
            <h2>
              Local understanding.
              <br />
              <span>Global climate ambition.</span>
            </h2>
            <p>
              Africa needs climate solutions designed around its own resources, institutions,
              markets, and communities. We connect local implementation experience with international
              climate methods.
            </p>
            <Link to="/about" className="home-pill-link home-pill-link-solid mt-6">
              <span>Get to know Africa Climate Actions</span>
              <ArrowUpRight />
            </Link>
          </div>
          <div className="home-approach-list">
            {approachItems.map((item) => (
              <Link to={item.to} key={item.n} className="home-approach-card">
                <span className="home-approach-num">{item.n}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
                <span className="home-approach-arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section partners-section home-partners-section">
        <div className="shell">
          <div className="home-section-head">
            <div className="home-eyebrow-rule">
              <span className="rule-line" aria-hidden="true" />
              <span>Partnerships &amp; engagement</span>
              <span className="rule-line" aria-hidden="true" />
            </div>
            <h2>
              Working across institutions,
              <br />
              <span>research and development.</span>
            </h2>
            <p className="home-section-desc">
              Practical climate solutions bring public institutions, research organizations,
              development partners, businesses, and communities together.
            </p>
          </div>
          <PartnersGrid />
          <div className="home-partners-foot">
            <span>Engagement areas with each organisation are described on our Partners page.</span>
            <Link className="home-pill-link" to="/partners">
              <span>View partnerships</span>
              <ArrowRight />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
