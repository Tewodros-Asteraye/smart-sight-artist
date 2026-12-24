import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Facebook, Home, Instagram, Linkedin, Mail, MapPin, Menu, Phone, Send, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo-transparent.png";
export const moreLinks = [
  ["/carbon-markets", "Carbon Markets & Climate Finance"],
  ["/climate-business-models", "Climate Business Models"],
  ["/partners", "Partners & Engagement"],
  ["/impact", "Impact Priorities"],
  ["/why-africa-climate-actions", "Why Africa Climate Actions"],
] as const;
const navLinks = [
  ["/", "Home"],
  ["/about", "About Us"],
  ["/services", "Solutions"],
  ["/projects", "Projects"],
  ["/digital-mrv", "Digital MRV"],
] as const;
export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Africa Climate Actions home">
      <img
        src={logo}
        alt="Africa Climate Actions — People | Partnerships | Resilient Africa"
        width="1151"
        height="350"
      />
    </Link>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [mobileMore, setMobileMore] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);
  const pathname = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobileMenu = () => {
    setOpen(false);
    setMobileMore(false);
  };

  useEffect(() => {
    setOpen(false);
    setMobileMore(false);
    setMore(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setMobileMore(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  useEffect(() => {
    if (!more) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(event.target as Node)) {
        setMore(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMore(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [more]);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
      <div className="shell header-inner">
        <div className="header-pill">
          <div className="header-brand-slot">
            <Brand />
          </div>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map(([to, label]) => (
              <Link
                key={to}
                to={to}
                className={`nav-link${to === "/" ? " nav-link-home" : ""}`}
                {...(to === "/" ? { activeOptions: { exact: true } } : {})}
              >
                {to === "/" && <Home className="nav-home-icon" aria-hidden="true" />}
                <span>{label}</span>
              </Link>
            ))}
            <div className="nav-more" ref={moreRef}>
              <Button
                variant="nav"
                className="nav-more-trigger"
                aria-expanded={more}
                aria-haspopup="menu"
                onClick={() => setMore(!more)}
              >
                <span>More</span>
                <ChevronDown className={more ? "is-open" : ""} />
              </Button>
              {more && (
                <div className="nav-menu" role="menu">
                  {moreLinks.map(([to, label]) => (
                    <Link key={to} to={to} role="menuitem" onClick={() => setMore(false)}>
                      {label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Button asChild variant="brand" size="lg" className="header-cta">
              <Link to="/contact">
                <span>Let’s Talk</span>
                <ArrowUpRight />
              </Link>
            </Button>
          </nav>
          <Button
            variant="ghost"
            size="icon"
            className="mobile-toggle"
            aria-label={open ? "Close navigation" : "Open navigation"}
            aria-expanded={open}
            onClick={() => {
              if (open) {
                closeMobileMenu();
              } else {
                setOpen(true);
              }
            }}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <>
          <div
            className="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={closeMobileMenu}
          />
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {navLinks.map(([to, label]) => (
              <Link key={to} to={to} onClick={closeMobileMenu}>
                {label}
              </Link>
            ))}
            <button
              className="mobile-more-trigger"
              type="button"
              aria-expanded={mobileMore}
              onClick={() => setMobileMore((prev) => !prev)}
            >
              More <ChevronDown className={mobileMore ? "is-open" : ""} />
            </button>
            {mobileMore && (
              <div className="mobile-more-links">
                {moreLinks.map(([to, label]) => (
                  <Link
                    key={to}
                    to={to}
                    onClick={closeMobileMenu}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
            <Link to="/contact" onClick={closeMobileMenu}>
              Let’s Talk
            </Link>
          </nav>
        </>
      )}
    </header>
  );
}
export function ContactBand() {
  return (
    <section className="contact-band">
      <div className="shell">
        <div className="contact-band-card">
          <div className="contact-band-inner">
            <div>
              <h2>Build the next climate solution with us.</h2>
              <p>
                Bring your project, your ambition, or your next big question. Let’s explore what we can
                build together.
              </p>
            </div>
            <Button className="cta" asChild variant="brand" size="lg">
              <Link to="/contact">
                Partner With Us <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-pattern" aria-hidden="true" />
      <div className="footer-glow" aria-hidden="true" />
      <div className="shell footer-shell">
        <div className="footer-grid">
          <div className="footer-brand-column">
            <Brand />
            <p className="footer-about">
              Climate solutions for cleaner energy, productive agriculture, stronger businesses, and
              resilient communities across Africa.
            </p>
            <div className="social-row">
              <a href="https://www.linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="Africa Climate Actions on LinkedIn"><Linkedin /></a>
              <a href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Africa Climate Actions on Instagram"><Instagram /></a>
              <a href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Africa Climate Actions on Facebook"><Facebook /></a>
              <a href="https://t.me" target="_blank" rel="noopener noreferrer" aria-label="Africa Climate Actions on Telegram"><Send /></a>
            </div>
          </div>
          <div className="footer-col">
            <h3 className="footer-heading">Explore</h3>
            <nav className="footer-links" aria-label="Explore">
              <Link to="/about">About Us</Link>
              <Link to="/services">Our Solutions</Link>
              <Link to="/projects">Projects</Link>
              <Link to="/digital-mrv">Digital MRV</Link>
              <Link to="/carbon-markets">Carbon Markets &amp; Climate Finance</Link>
              <Link to="/climate-business-models">Climate Business Models</Link>
            </nav>
          </div>
          <div className="footer-col">
            <h3 className="footer-heading">Connect</h3>
            <nav className="footer-links" aria-label="Connect">
              <Link to="/partners">Partners &amp; Engagement</Link>
              <Link to="/impact">Impact Priorities</Link>
              <Link to="/why-africa-climate-actions">Why Africa Climate Actions</Link>
              <Link to="/contact">Let’s Talk</Link>
            </nav>
          </div>
          <div className="footer-col">
            <h3 className="footer-heading">Addis Ababa, Ethiopia</h3>
            <div className="footer-contact">
              <div className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <MapPin />
                </span>
                <span>
                  Nefas Silk Lafto Sub City,
                  <br />
                  Woreda 01, Addis Ababa
                </span>
              </div>
              <a href="tel:+251923275050" className="footer-contact-item footer-contact-link">
                <span className="footer-contact-icon" aria-hidden="true">
                  <Phone />
                </span>
                <span>+251 923 275 050</span>
              </a>
              <a href="mailto:info@africaclimateactions.com" className="footer-contact-item footer-contact-link">
                <span className="footer-contact-icon" aria-hidden="true">
                  <Mail />
                </span>
                <span>info@africaclimateactions.com</span>
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Africa Climate Actions PLC. All rights reserved. Commercial Registration No. NL/AA/2/0025481/2015 · TIN 0083655879.</span>
          <div className="footer-bottom-links">
            <span className="footer-tagline">People · Partnerships · Resilient Africa</span>
            <Link to="/privacy" className="footer-privacy-link">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
