import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { ArrowRight, Sun, Sprout, Coins, Radio, Briefcase, Recycle, Activity, Gauge, Flag, MapPin, Cpu, Pause, Play } from 'lucide-react';
import { cycleSteps, pages } from '@/lib/site-content';
import { media } from '@/lib/media';
import droneSurvey from '@/assets/projects/geospatial-drone-survey.webp';
import harvestGrain from '@/assets/projects/east-africa-harvest.webp';
import saplingHands from '@/assets/projects/agroforestry-canopy.webp';
import soilShoots from '@/assets/projects/soil-crops.webp';
import moa from '@/assets/partner-moa.png';
import mopd from '@/assets/partner-mopd.png';
import wsu from '@/assets/partner-wsu.jpg';
import ilri from '@/assets/partner-ilri.png';
import worldbank from '@/assets/partner-worldbank.png';
import undp from '@/assets/partner-undp.png';
import unep from '@/assets/partner-unep.jpg';

const services = [
  {
    icon: Sun,
    title: 'Renewable Energy & Biogas',
    body: 'Site assessment, system design, installation, commissioning and performance monitoring.',
    to: '/services' as const,
    image: media.solar,
    imageAlt: 'Solar renewable energy array under vivid blue sky',
  },
  {
    icon: Sprout,
    title: 'Climate Smart Agriculture',
    body: 'Manure management, nutrient recycling, forage production and low-emission livestock systems.',
    to: '/services' as const,
    image: media.landscape,
    imageAlt: 'Lush green agricultural hills in East Africa',
  },
  {
    icon: Coins,
    title: 'Carbon Markets & Climate Finance',
    body: 'Project screening, GHG baselines, emissions reduction calculations and investor engagement.',
    to: '/carbon-markets' as const,
    image: harvestGrain,
    imageAlt: 'Golden agricultural harvest grain in hands representing climate value',
  },
  {
    icon: Radio,
    title: 'Digital MRV & Climate Data',
    body: 'GHG inventories, NDC tracking, field data collection, reporting and verification.',
    to: '/digital-mrv' as const,
    image: droneSurvey,
    imageAlt: 'Aerial geospatial monitoring drone in flight',
  },
  {
    icon: Briefcase,
    title: 'Climate Advisory & Business Models',
    body: 'Climate strategy, feasibility, project design, investment planning and business modelling.',
    to: '/climate-business-models' as const,
    image: saplingHands,
    imageAlt: 'Hands cradling a young green sapling in fertile soil',
  },
  {
    icon: Recycle,
    title: 'Circular Bioeconomy & Resource Recovery',
    body: 'Converting agricultural waste into energy, fertilizer, feed-related resources and productive inputs.',
    to: '/services' as const,
    image: soilShoots,
    imageAlt: 'Fresh green seedlings emerging from rich organic compost soil',
  },
];

export function ServicesGrid() {
  return (
    <div className="pillar-grid home-solutions-grid">
      {services.map(({ icon: Icon, title, body, to, image, imageAlt }, i) => (
        <Link to={to} key={title} className="home-solution-card">
          <div className="home-solution-media">
            <img src={image} alt={imageAlt} loading="lazy" />
            <div className="home-solution-shade" aria-hidden="true" />
            <span className="home-solution-num">0{i + 1}</span>
            <span className="home-solution-badge" aria-hidden="true">
              <Icon />
            </span>
          </div>
          <div className="home-solution-body">
            <h3>{title}</h3>
            <p>{body}</p>
            <div className="home-solution-foot">
              <span className="home-solution-link-label">Learn more</span>
              <span className="home-solution-arrow" aria-hidden="true">
                <ArrowRight />
              </span>
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

const impacts = [
  'Productive starting point',
  'Waste becomes a resource',
  'Methane capture',
  'Renewable gas',
  'Heat, power & potential vehicle fuel',
  'Nutrient-rich by-product',
  'Organic fertilizer for soils',
  'Feed returns to the herd',
];

export function CircularRing() {
  const [active, setActive] = useState(0);
  const n = cycleSteps.length;
  return (
    <div className="ring-wrap">
      <div className="ring" role="group" aria-label="Circular economy steps">
        <svg viewBox="0 0 100 100" className="ring-track" aria-hidden="true">
          <circle cx="50" cy="50" r="46" className="ring-outer-halo" />
          <circle cx="50" cy="50" r="40" />
          <circle
            cx="50"
            cy="50"
            r="40"
            className="ring-progress"
            style={{ strokeDashoffset: 251.3 * (1 - (active + 1) / n) }}
          />
        </svg>
        {cycleSteps.map(([name], i) => {
          const a = (i / n) * 2 * Math.PI - Math.PI / 2;
          return (
            <button
              key={name}
              type="button"
              className={`ring-node ${i === active ? 'is-active' : ''}`}
              style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}
              onClick={() => setActive(i)}
              aria-pressed={i === active}
            >
              <span className="ring-dot">{i + 1}</span>
              <span className="ring-name">{name}</span>
            </button>
          );
        })}
        <div className="ring-center" aria-live="polite">
          <span className="ring-step">Step {active + 1} of {n}</span>
          <strong>{cycleSteps[active]?.[0]}</strong>
          <em>{impacts[active]}</em>
          <p>{cycleSteps[active]?.[1]}</p>
        </div>
      </div>
    </div>
  );
}

export function MrvDashboard() {
  const bars = [38, 52, 46, 64, 58, 72, 68, 80];
  return (
    <div className="dash" aria-label="Illustrative digital MRV dashboard layout">
      <div className="dash-head">
        <span>
          <Cpu />
          Digital MRV · concept preview
        </span>
        <span className="dash-tag">
          <i className="dash-pulse" aria-hidden="true" />
          Illustrative · no live data
        </span>
      </div>
      <div className="dash-grid">
        <div className="dash-tile">
          <span className="dash-label">
            <MapPin />
            Field data collection
          </span>
          <div className="dash-rows">
            {['Activity records', 'Site surveys', 'Technology logs'].map((r) => (
              <div key={r}>
                <span>{r}</span>
                <i />
              </div>
            ))}
          </div>
        </div>
        <div className="dash-tile">
          <span className="dash-label">
            <Activity />
            Sensor feeds
          </span>
          <svg viewBox="0 0 200 60" className="dash-line" aria-hidden="true">
            <defs>
              <linearGradient id="dashLineArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(132, 204, 22, 0.36)" />
                <stop offset="100%" stopColor="rgba(132, 204, 22, 0)" />
              </linearGradient>
            </defs>
            <polygon
              points="0,60 0,40 25,34 50,38 75,22 100,28 125,16 150,24 175,12 200,18 200,60"
              fill="url(#dashLineArea)"
            />
            <polyline points="0,40 25,34 50,38 75,22 100,28 125,16 150,24 175,12 200,18" />
          </svg>
        </div>
        <div className="dash-tile dash-wide">
          <span className="dash-label">
            <Gauge />
            GHG emissions calculations · baseline vs project
          </span>
          <div className="dash-bars" aria-hidden="true">
            {bars.map((h, i) => (
              <span key={i} style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="dash-tile dash-wide-sm">
          <span className="dash-label">
            <Flag />
            NDC indicators
          </span>
          <div className="dash-rows">
            {['Energy', 'Agriculture', 'Waste'].map((r) => (
              <div key={r}>
                <span>{r}</span>
                <i />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

const partnerLogos: Record<string, string> = {
  'Ethiopian Ministry of Agriculture': moa,
  'Ethiopian Ministry of Planning and Development': mopd,
  'Wolaita Sodo University': wsu,
  'International Livestock Research Institute (ILRI)': ilri,
  'World Bank': worldbank,
  'United Nations Development Programme (UNDP)': undp,
  'United Nations Environment Programme (UNEP)': unep,
};

export function PartnersGrid() {
  const [paused, setPaused] = useState(false);
  const list = (pages['partners']?.sections ?? []).map((p) => p.title);

  return (
    <div
      className={`marquee-shell${paused ? ' is-paused' : ''}`}
      role="region"
      aria-label="Partnerships and engagement institution logos"
    >
      <div className="marquee-controls">
        <button
          type="button"
          className="marquee-toggle"
          onClick={() => setPaused((prev) => !prev)}
          aria-pressed={paused}
          aria-label={paused ? 'Play logo marquee' : 'Pause logo marquee'}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
          <span>{paused ? 'Play' : 'Pause'}</span>
        </button>
      </div>

      <div className="marquee">
        <div className="marquee-track">
          {[0, 1].map((copyIdx) => (
            <div
              key={copyIdx}
              className="marquee-group"
              aria-hidden={copyIdx === 1 ? true : undefined}
            >
              {list.map((t) => (
                <div className="marquee-item" key={`${copyIdx}-${t}`}>
                  <div className="marquee-logo-wrap">
                    <img
                      src={partnerLogos[t]}
                      alt={copyIdx === 0 ? `${t} logo` : ''}
                      loading="lazy"
                      className={t === 'Wolaita Sodo University' ? 'logo-round-mask' : ''}
                    />
                  </div>
                  <span>{t}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
