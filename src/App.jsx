import { lazy, Suspense, useEffect, useRef, useState } from "react";
import logo from "../assets/network-sansar-logo.png";
import heroBackground from "../assets/hero-background.webp";
import heroRobot from "../assets/hero-robot.webp";
import heroRobot480 from "../assets/hero-robot-480.webp";
import heroRobot800 from "../assets/hero-robot-800.webp";
import codeIcon from "../assets/service-code-icon.png";
import client1 from "../Logo Client 1.png";
import client2 from "../Logo Client 2.png";
import client3 from "../Logo Client 3.png";
import client4 from "../Logo Client 4.png";
import client5 from "../Logo Client 5.png";

const InnovationScene = lazy(() => import("./InnovationScene.jsx"));

export const services = [
  {
    title: "Full-Stack Development",
    icon: "code",
    href: "/services/full-stack-development/",
    description:
      "Custom websites, applications and software built around your business goals, with thoughtful experiences across devices.",
    intro:
      "Build a digital product that works as beautifully behind the scenes as it does for the people who use it. Net Working Sansar helps businesses plan and develop web experiences and software tailored to their needs.",
    points: [
      "Responsive website and application development",
      "Custom software and business workflow solutions",
      "API integration and ongoing product improvements",
    ],
  },
  {
    title: "AI Based Digital Solutions",
    icon: "ai",
    href: "/services/ai-digital-solutions/",
    description:
      "Practical AI and digital solutions that help teams make better use of their information and simplify everyday work.",
    intro:
      "Explore practical ways to bring AI into your digital products and business workflows. We focus on solutions that support real needs and fit into the way your team works.",
    points: [
      "AI features designed around specific business needs",
      "Data-informed digital experiences and workflows",
      "Integration of AI capabilities into web applications",
    ],
  },
  {
    title: "Cloud Computing and DevOps",
    icon: "cloud",
    href: "/services/cloud-devops/",
    description:
      "Cloud and DevOps support to help your applications deploy reliably and grow with your business.",
    intro:
      "A dependable cloud foundation can make it easier to release and operate digital products. Net Working Sansar helps teams improve their cloud setup and development workflows as their needs evolve.",
    points: [
      "Cloud environment planning and configuration",
      "Deployment automation and CI/CD workflows",
      "Application operations, reliability and scaling support",
    ],
  },
  {
    title: "Mobile App Development",
    icon: "mobile",
    href: "/services/mobile-app-development/",
    description:
      "Mobile app design and development to make your digital services useful and easy to access on the go.",
    intro:
      "Extend your digital product to mobile with an experience designed for the way people use phones and tablets. We help shape mobile app ideas into clear, practical experiences for your customers and team.",
    points: [
      "Mobile-first product planning and interface design",
      "App development for common mobile platforms",
      "Integration with websites, services and business tools",
    ],
  },
  {
    title: "UI/UX Design",
    icon: "design",
    href: "/services/ui-ux-design/",
    description:
      "User-focused web and mobile app design that makes digital products clearer, easier to use and consistent.",
    intro:
      "Thoughtful design helps people understand and use your digital product. We work on the structure and interface of web and mobile experiences, keeping your users and business goals in view.",
    points: [
      "User flows and information structure",
      "Web and mobile interface design",
      "Consistent visual systems for digital products",
    ],
  },
  {
    title: "IT Consulting",
    icon: "consulting",
    href: "/services/it-consulting/",
    description:
      "Technology planning and IT consulting to help you choose practical next steps for your business.",
    intro:
      "Choosing the right technology can be challenging. Net Working Sansar provides IT consulting to help clarify your requirements, evaluate options and plan digital work around your business priorities.",
    points: [
      "Technology needs and requirements discovery",
      "Digital project planning and solution guidance",
      "Practical recommendations aligned with business goals",
    ],
  },
];

const reasons = [
  {
    icon: "✦",
    title: "Tailored Solutions",
    text: "We understand that every business is unique, which is why we deliver custom technology solutions designed to fit your specific needs.",
  },
  {
    icon: "♟",
    title: "Expert Team",
    text: "Our experienced professionals bring expertise and creativity to every project, ensuring the highest quality outcomes.",
  },
  {
    icon: "➤",
    title: "Cutting-Edge Technology",
    text: "We leverage the latest tools and technologies to create solutions that are future-ready.",
  },
  {
    icon: "◎",
    title: "Customer-Centric Approach",
    text: "Your success is our priority. We work closely with you to understand your goals and deliver beyond expectations.",
  },
];

const clientValues = [
  {
    step: "01 / DISCOVER",
    title: "Start with understanding",
    text: "We begin by learning your goals, users, and constraints, then shape a practical direction for the work.",
    illustration: "discover",
  },
  {
    step: "02 / COLLABORATE",
    title: "Build in partnership",
    text: "Clear communication keeps decisions, progress, and next steps visible throughout the project.",
    illustration: "collaborate",
  },
  {
    step: "03 / GROW",
    title: "Plan for what’s next",
    text: "We consider how your digital product can adapt as your customers and business needs change.",
    illustration: "grow",
  },
];

const clientOrganizations = [
  {
    name: "Devraj",
    company: "Connect Consultancy",
    role: "Client representative",
    avatar: "devraj",
    quote:
      "Your team took the time to understand what we needed and gave us clear, practical guidance. Communication was straightforward from the first conversation.",
  },
  {
    name: "Meg Raj",
    company: "Opal Pest Control & Cleaning",
    role: "Client representative",
    avatar: "meg-raj",
    quote:
      "Net Working Sansar helped us think through how our online presence can better support customer enquiries. The recommendations were clear and easy for our team to act on.",
  },
  {
    name: "Ganesh",
    company: "Grace International Consultancy",
    role: "Client representative",
    avatar: "ganesh",
    quote:
      "The team listened to our goals and helped us plan a digital experience that makes it easier for people to learn about and contact us.",
  },
];

const clients = [client1, client2, client3, client4, client5];

export const routes = {
  "/": {
    title: "Net Working Sansar | Your Digital Success Partner",
    description:
      "Net Working Sansar provides tailored web and mobile app development, UI/UX design, IT consulting, AI and cloud solutions for businesses.",
    page: "home",
  },
  "/about/": {
    title: "About Net Working Sansar | Digital Solutions in Nepal",
    description:
      "Meet Net Working Sansar, a technology partner for custom software, mobile apps, web design and practical IT consulting.",
    page: "about",
  },
  "/services/": {
    title: "IT Services | Net Working Sansar",
    description:
      "Explore web and mobile app development, UI/UX design, IT consulting, AI-based digital solutions and cloud DevOps services.",
    page: "services",
  },
  "/services/full-stack-development/": {
    title: "Full-Stack Development Services | Net Working Sansar",
    description:
      "Explore custom website, web application and software development services from Net Working Sansar.",
    page: "service",
    serviceIndex: 0,
  },
  "/services/ai-digital-solutions/": {
    title: "AI Digital Solutions | Net Working Sansar",
    description:
      "Discover practical AI features and digital workflows tailored to your business with Net Working Sansar.",
    page: "service",
    serviceIndex: 1,
  },
  "/services/cloud-devops/": {
    title: "Cloud Computing and DevOps | Net Working Sansar",
    description:
      "Explore cloud setup, deployment automation and DevOps support for your applications from Net Working Sansar.",
    page: "service",
    serviceIndex: 2,
  },
  "/services/mobile-app-development/": {
    title: "Mobile App Development Services | Net Working Sansar",
    description:
      "Plan and build mobile app experiences designed around your users and business goals with Net Working Sansar.",
    page: "service",
    serviceIndex: 3,
  },
  "/services/ui-ux-design/": {
    title: "UI/UX Design Services | Net Working Sansar",
    description:
      "Explore user-focused UI/UX design for websites and mobile apps from Net Working Sansar.",
    page: "service",
    serviceIndex: 4,
  },
  "/services/it-consulting/": {
    title: "IT Consulting Services | Net Working Sansar",
    description:
      "Get practical IT consulting and technology planning tailored to your business priorities from Net Working Sansar.",
    page: "service",
    serviceIndex: 5,
  },
  "/contact/": {
    title: "Contact Net Working Sansar | Let’s Collaborate",
    description:
      "Contact Net Working Sansar to discuss a website, software, AI or cloud project for your business.",
    page: "contact",
  },
};

function normalizePath(path) {
  if (!path || path === "/") return "/";
  return `/${path.replace(/^\/+|\/+$/g, "")}/`;
}

function RevealAnimations() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return undefined;
    }

    const revealElements = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -24px 0px" },
    );

    document.documentElement.classList.add("motion-ready");
    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, []);

  return null;
}

function PageMeta({ metadata }) {
  useEffect(() => {
    document.title = metadata.title;
    let description = document.querySelector('meta[name="description"]');
    if (!description) {
      description = document.createElement("meta");
      description.name = "description";
      document.head.append(description);
    }
    description.content = metadata.description;
  }, [metadata]);

  return null;
}

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

function ServiceIcon({ kind }) {
  if (kind === "code") {
    return <img src={codeIcon} alt="" />;
  }
  const symbols = {
    ai: "AI",
    cloud: "☁",
    mobile: "▯",
    design: "✎",
    consulting: "◎",
  };
  return (
    <span className={`service-icon__symbol service-icon__symbol--${kind}`} aria-hidden="true">
      {symbols[kind]}
    </span>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="Net Working Sansar home" onClick={closeMenu}>
        <img src={logo} alt="Net Working Sansar — Your Digital Success Partner" />
      </a>
      <button
        className="mobile-menu-toggle"
        type="button"
        aria-expanded={mobileOpen}
        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        onClick={() => setMobileOpen((open) => !open)}
      >
        <span />
        <span />
        <span />
      </button>
      <nav className={`main-nav${mobileOpen ? " main-nav--open" : ""}`} aria-label="Main navigation">
        <a href="/" onClick={closeMenu}>Home</a>
        <a href="/about/" onClick={closeMenu}>About Us</a>
        <div className="nav-dropdown">
          <button
            type="button"
            className="nav-dropdown__toggle"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            Services <span className="chevron" aria-hidden="true" />
          </button>
          {menuOpen && (
            <div className="nav-dropdown__menu">
              <a href="/services/" onClick={closeMenu}>All Services</a>
              {services.map((service) => (
                <a href={service.href} onClick={closeMenu} key={service.href}>{service.title}</a>
              ))}
            </div>
          )}
        </div>
        <a href="/contact/" onClick={closeMenu}>Contact Us</a>
      </nav>
      <div className="social-links" aria-label="Social media">
        <a href="/contact/" aria-label="Facebook">f</a>
        <a href="/contact/" aria-label="Instagram" className="social-links__instagram">◎</a>
        <a href="/contact/" aria-label="LinkedIn">in</a>
      </div>
    </header>
  );
}

function Hero() {
  function handlePointerMove(event) {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;

    event.currentTarget.style.setProperty("--pointer-x", `${x * 10}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * 8}px`);
  }

  function resetPointerPosition(event) {
    event.currentTarget.style.setProperty("--pointer-x", "0px");
    event.currentTarget.style.setProperty("--pointer-y", "0px");
  }

  return (
    <section
      className="hero"
      style={{ "--hero-background": `url("${heroBackground}")` }}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointerPosition}
    >
      <svg className="hero__network" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="hero-node-sphere" cx="30%" cy="26%" r="76%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="34%" stopColor="#d7fcff" />
            <stop offset="70%" stopColor="#63e2ff" />
            <stop offset="100%" stopColor="#2485ff" />
          </radialGradient>
        </defs>
        <g className="hero__network-lines">
          <path d="M110 245 260 320 410 235 560 330 720 240 875 315 1060 215" />
          <path d="M180 520 350 430 520 520 695 410 865 500 1050 415" />
          <path d="M260 320 350 430M560 330 520 520M720 240 695 410M875 315 865 500" />
        </g>
        <g className="hero__network-nodes">
          <circle cx="110" cy="245" r="3" />
          <circle cx="260" cy="320" r="4" />
          <circle cx="410" cy="235" r="3" />
          <circle cx="560" cy="330" r="4" />
          <circle cx="720" cy="240" r="3" />
          <circle cx="875" cy="315" r="4" />
          <circle cx="1060" cy="215" r="3" />
          <circle cx="180" cy="520" r="3" />
          <circle cx="350" cy="430" r="4" />
          <circle cx="520" cy="520" r="3" />
          <circle cx="695" cy="410" r="4" />
          <circle cx="865" cy="500" r="3" />
          <circle cx="1050" cy="415" r="4" />
        </g>
      </svg>
      <div className="hero__atmosphere" aria-hidden="true">
        <span className="hero__air-layer hero__air-layer--one" />
        <span className="hero__air-layer hero__air-layer--two" />
        <span className="hero__air-layer hero__air-layer--three" />
      </div>
      <div className="hero__copy">
        <span className="hero__tag">Full-Stack Development</span>
        <h1>
          Empowering Businesses
          <br className="hero__mobile-break" />
          {" "}with
          <br className="hero__desktop-break" />
          {" "}Cutting-Edge <span>IT Solutions</span>
        </h1>
        <div className="hero__actions">
          <a className="button button--light" href="/contact/">Get in Touch</a>
          <a className="button button--outline" href="/services/">Overview All Services</a>
        </div>
      </div>
      <div className="hero__artwork">
        <img
          className="hero__robot"
          src={heroRobot}
          srcSet={`${heroRobot480} 480w, ${heroRobot800} 800w, ${heroRobot} 1555w`}
          sizes="(max-width: 768px) 100vw, 900px"
          width="1555"
          height="768"
          alt="A friendly robot working on a laptop"
          fetchpriority="high"
        />
      </div>
      <a className="hero__scroll" href="/services/" aria-label="View our services">
        <span />
      </a>
    </section>
  );
}

function Services() {
  return (
    <section className="services section-wrap" data-reveal>
      <div className="section-heading">
        <div>
          <h2>Solutions We Provide</h2>
          <p>Explore web, mobile, design and technology services tailored to your business needs</p>
        </div>
        <a className="button button--primary" href="/services/">Overview All Services</a>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <article
            className="service-card"
            data-reveal
            style={{ "--reveal-delay": `${Math.min(index, 5) * 70}ms` }}
            key={service.href}
          >
            <span className="service-card__number">{String(index + 1).padStart(2, "0")}</span>
            <div className="service-card__icon"><ServiceIcon kind={service.icon} /></div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
            <a className="service-card__link" href={service.href}>
              Read More <span><ArrowIcon /></span>
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function FeatureSections() {
  return (
    <section className="features-band">
      <article className="feature-panel feature-panel--intro" data-reveal="left">
        <div className="feature-panel__copy">
          <h2>Innovating Today, Shaping Tomorrow</h2>
          <p className="feature-panel__eyebrow">
            Explore a wide range of tailored solutions designed to meet your unique business needs
          </p>
          <p>
            Welcome to Net Working Sansar, where innovation meets excellence. As a leading tech company, we specialize in
            providing cutting-edge digital solutions tailored to meet the evolving needs of businesses. From custom
            software development and IT consulting to web and mobile app design, our team of experts is dedicated to
            delivering exceptional results.
          </p>
          <a className="button button--primary" href="/contact/">Get in Touch</a>
        </div>
        <InnovationArtwork />
      </article>
      <article className="feature-panel feature-panel--reasons" data-reveal="right">
        <WhyFitArtwork />
        <div className="feature-panel__copy">
          <h2>Why We’re the Perfect Fit for You</h2>
          <p className="feature-panel__eyebrow">
            Explore a wide range of tailored solutions designed to meet your unique business needs
          </p>
          <div className="reasons-grid">
            {reasons.map((reason) => (
              <div className="reason" key={reason.title}>
                <span className="reason__icon" aria-hidden="true">{reason.icon}</span>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}

function WhyFitArtwork() {
  return (
    <div className="feature-art feature-art--reasons" aria-hidden="true">
      <svg className="fit-art__routes" viewBox="0 0 400 260" preserveAspectRatio="none">
        <path className="fit-art__route fit-art__route--tailored" d="M112 58C132 56 142 71 158 94" />
        <path className="fit-art__route fit-art__route--expert" d="M288 58C268 56 258 71 242 94" />
        <path className="fit-art__route fit-art__route--future" d="M112 202C132 204 142 189 158 166" />
        <path className="fit-art__route fit-art__route--people" d="M288 202C268 204 258 189 242 166" />
        <circle className="fit-art__route-dot fit-art__route-dot--tailored" cx="158" cy="94" r="3" />
        <circle className="fit-art__route-dot fit-art__route-dot--expert" cx="242" cy="94" r="3" />
        <circle className="fit-art__route-dot fit-art__route-dot--future" cx="158" cy="166" r="3" />
        <circle className="fit-art__route-dot fit-art__route-dot--people" cx="242" cy="166" r="3" />
      </svg>
      <div className="fit-art__orbit" aria-hidden="true">
        <i />
      </div>
      <div className="fit-art__core">
        <span className="fit-art__core-mark">
          <svg viewBox="0 0 32 32">
            <path d="M16 2.5c2.5 7 4 8.5 11 11-7 2.5-8.5 4-11 11-2.5-7-4-8.5-11-11 7-2.5 8.5-4 11-11Z" />
            <circle cx="16" cy="13.5" r="2" />
          </svg>
        </span>
        <span className="fit-art__core-label">THE PERFECT FIT</span>
        <strong>Built around you</strong>
      </div>
      <div className="fit-art__node fit-art__node--tailored">
        <span className="fit-art__node-icon">
          <svg viewBox="0 0 24 24">
            <path d="M4 7h10M18 7h2M4 17h2m4 0h10" />
            <circle cx="16" cy="7" r="2" />
            <circle cx="8" cy="17" r="2" />
          </svg>
        </span>
        <span className="fit-art__node-copy"><strong>Tailored</strong><small>for your goals</small></span>
      </div>
      <div className="fit-art__node fit-art__node--expert">
        <span className="fit-art__node-icon">
          <svg viewBox="0 0 24 24">
            <circle cx="9" cy="8" r="3" />
            <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17 14a4.5 4.5 0 0 1 3.5 4.4" />
          </svg>
        </span>
        <span className="fit-art__node-copy"><strong>Expert team</strong><small>ideas in sync</small></span>
      </div>
      <div className="fit-art__node fit-art__node--future">
        <span className="fit-art__node-icon">
          <svg viewBox="0 0 24 24">
            <rect x="6" y="6" width="12" height="12" rx="3" />
            <path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3M10 10h4v4h-4z" />
          </svg>
        </span>
        <span className="fit-art__node-copy"><strong>Future-ready</strong><small>ready to evolve</small></span>
      </div>
      <div className="fit-art__node fit-art__node--people">
        <span className="fit-art__node-icon">
          <svg viewBox="0 0 24 24">
            <path d="M20.2 5.8a5 5 0 0 0-7.1 0L12 6.9l-1.1-1.1a5 5 0 0 0-7.1 7.1l1.1 1.1L12 21l7.1-7 1.1-1.1a5 5 0 0 0 0-7.1Z" />
            <path d="M7.5 12h2l1.2-2.2 2.1 4.4 1.3-2.2h2.4" />
          </svg>
        </span>
        <span className="fit-art__node-copy"><strong>People first</strong><small>you come first</small></span>
      </div>
    </div>
  );
}

function InnovationArtwork() {
  const artworkRef = useRef(null);
  const [isNearViewport, setIsNearViewport] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateMotionPreference = () => setMotionAllowed(!mediaQuery.matches);
    updateMotionPreference();
    mediaQuery.addEventListener("change", updateMotionPreference);
    return () => mediaQuery.removeEventListener("change", updateMotionPreference);
  }, []);

  useEffect(() => {
    const artwork = artworkRef.current;
    if (!artwork) return undefined;
    if (!("IntersectionObserver" in window)) {
      setIsNearViewport(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          setIsNearViewport(true);
        }
      },
      { rootMargin: "180px" },
    );
    observer.observe(artwork);

    return () => observer.disconnect();
  }, []);

  const loadScene = isNearViewport && motionAllowed;

  return (
    <div
      ref={artworkRef}
      className="feature-art feature-art--innovation"
      aria-hidden="true"
    >
      {loadScene && (
        <Suspense fallback={null}>
          <InnovationScene />
        </Suspense>
      )}
      <InnovationConnectionsFallback />
      <SolutionComposition />
    </div>
  );
}

function InnovationConnectionsFallback() {
  return (
    <div className="feature-art__fallback">
      <svg viewBox="0 0 400 260" preserveAspectRatio="none">
        <path d="M46 51C91 49 111 80 153 104" />
        <path d="M354 51C309 49 289 80 247 104" />
        <path d="M46 209C91 211 111 180 153 156" />
        <path d="M354 209C309 211 289 180 247 156" />
        <circle cx="46" cy="51" r="4" />
        <circle cx="354" cy="51" r="4" />
        <circle cx="46" cy="209" r="4" />
        <circle cx="354" cy="209" r="4" />
      </svg>
    </div>
  );
}

function SolutionComposition() {
  return (
    <div className="feature-art__composition">
      <div className="feature-art__service feature-art__service--web">
        <span className="feature-art__service-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
            <path d="M4 8.5h16M8 6.5h.01M11 6.5h.01" />
          </svg>
        </span>
        <span>Web</span>
      </div>
      <div className="feature-art__service feature-art__service--mobile">
        <span className="feature-art__service-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <rect x="7" y="3" width="10" height="18" rx="2" />
            <path d="M10 6h4M11 18h2" />
          </svg>
        </span>
        <span>Mobile</span>
      </div>
      <div className="feature-art__service feature-art__service--ai">
        <span className="feature-art__service-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" />
            <path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" />
          </svg>
        </span>
        <span>AI &amp; data</span>
      </div>
      <div className="feature-art__service feature-art__service--cloud">
        <span className="feature-art__service-icon">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.5 18.5h9a4 4 0 0 0 .4-8 5.5 5.5 0 0 0-10.7-1.2 4.7 4.7 0 0 0 1.3 9.2Z" />
          </svg>
        </span>
        <span>Cloud</span>
      </div>
      <div className="feature-art__solution-card">
        <div className="feature-art__solution-toolbar">
          <span className="feature-art__solution-mark"><i /><i /><i /><i /></span>
          <span className="feature-art__solution-label">CUSTOM WORKSPACE</span>
          <span className="feature-art__solution-status">LIVE</span>
        </div>
        <div className="feature-art__solution-heading">
          <span>YOUR BUSINESS, CONNECTED</span>
          <strong>Built around you.</strong>
        </div>
        <div className="feature-art__solution-widgets">
          <span className="feature-art__solution-widget feature-art__solution-widget--chart">
            <i /><i /><i /><i /><i />
          </span>
          <span className="feature-art__solution-widget feature-art__solution-widget--lines">
            <i /><i /><i />
          </span>
        </div>
        <span className="feature-art__solution-footer">
          <i /> Thoughtful by design <b>↗</b>
        </span>
      </div>
    </div>
  );
}

function ClientValueIllustration({ type }) {
  if (type === "discover") {
    return (
      <svg viewBox="0 0 160 110">
        <circle className="value-illustration__halo" cx="80" cy="55" r="44" />
        <path className="value-illustration__bubble" d="M43 32h64a15 15 0 0 1 15 15v20a15 15 0 0 1-15 15H69L52 94l4-13h-13a15 15 0 0 1-15-15V47a15 15 0 0 1 15-15Z" />
        <path className="value-illustration__line" d="M52 51h46M52 63h31" />
        <circle className="value-illustration__pulse" cx="111" cy="31" r="7" />
      </svg>
    );
  }

  if (type === "collaborate") {
    return (
      <svg viewBox="0 0 160 110">
        <circle className="value-illustration__halo" cx="80" cy="55" r="44" />
        <rect className="value-illustration__panel" x="35" y="23" width="72" height="58" rx="12" />
        <path className="value-illustration__line" d="M48 40h45M48 52h31M48 64h38" />
        <rect className="value-illustration__accent" x="83" y="58" width="43" height="30" rx="10" />
        <path className="value-illustration__accent-line" d="M94 69h21" />
        <circle className="value-illustration__pulse" cx="119" cy="27" r="6" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 160 110">
      <circle className="value-illustration__halo" cx="80" cy="55" r="44" />
      <path className="value-illustration__bar" d="M42 82V66h17v16M70 82V51h17v31M98 82V36h17v46" />
      <path className="value-illustration__growth" d="m43 54 24-13 18 7 31-27" />
      <path className="value-illustration__growth-arrow" d="M103 21h13v13" />
      <circle className="value-illustration__pulse" cx="116" cy="21" r="5" />
    </svg>
  );
}

function ClientValues() {
  return (
    <section className="client-values section-wrap" data-reveal>
      <div className="client-values__heading">
        <p className="client-values__eyebrow">The Net Working Sansar approach</p>
        <h2>What clients value</h2>
        <p>Our principles for making digital projects clearer, more collaborative, and ready for what’s next.</p>
      </div>
      <div className="client-values__grid">
        {clientValues.map((value, index) => (
          <article
            className="client-values__card"
            data-reveal
            style={{ "--reveal-delay": `${index * 100}ms` }}
            key={value.step}
          >
            <div className={`client-values__illustration client-values__illustration--${value.illustration}`} aria-hidden="true">
              <ClientValueIllustration type={value.illustration} />
            </div>
            <p className="client-values__step">{value.step}</p>
            <h3>{value.title}</h3>
            <p className="client-values__description">{value.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function ClientFeedback() {
  return (
    <section className="client-feedback section-wrap" data-reveal>
      <div className="client-feedback__heading">
        <p className="client-feedback__eyebrow">Client testimonials</p>
        <h2>Feedback from our clients</h2>
        <p>A few words from the people behind our client partnerships.</p>
      </div>
      <div className="client-feedback__grid">
        {clientOrganizations.map((client, index) => (
          <article
            className="client-feedback__card"
            data-reveal
            style={{ "--reveal-delay": `${index * 100}ms` }}
            key={client.company}
          >
            <div className="client-feedback__person">
              <ClientAvatar name={client.name} variant={client.avatar} />
              <div>
                <p className="client-feedback__type">{client.role}</p>
                <h3>{client.name}</h3>
                <p className="client-feedback__company">{client.company}</p>
              </div>
            </div>
            <blockquote className="client-feedback__quote">“{client.quote}”</blockquote>
          </article>
        ))}
      </div>
    </section>
  );
}

function ClientAvatar({ name, variant }) {
  return (
    <svg
      className={`client-feedback__portrait client-feedback__portrait--${variant}`}
      viewBox="0 0 80 80"
      role="img"
      aria-label={`Illustrated avatar for ${name}`}
    >
      <circle className="client-feedback__portrait-bg" cx="40" cy="40" r="40" />
      <path className="client-feedback__portrait-shirt" d="M10 80c2-15 13-24 30-24s28 9 30 24" />
      <path className="client-feedback__portrait-neck" d="M32 47h16v13H32z" />
      <ellipse className="client-feedback__portrait-face" cx="40" cy="35" rx="15" ry="18" />
      <path className="client-feedback__portrait-hair" d="M25 35c-3-15 5-24 16-24 12 0 19 9 15 24l-4-7c-8 2-16 1-23-4z" />
      <circle className="client-feedback__portrait-feature" cx="35" cy="36" r="1.2" />
      <circle className="client-feedback__portrait-feature" cx="45" cy="36" r="1.2" />
      <path className="client-feedback__portrait-smile" d="M36 43q4 4 8 0" />
    </svg>
  );
}

function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="contact section-wrap" data-reveal>
      <div className="contact__map" data-reveal="left" role="img" aria-label="Map showing the Net Working Sansar office in Gaindakot-2, Nawalparasi, near Namuna Boarding School">
        <div className="map-road map-road--one" />
        <div className="map-road map-road--two" />
        <div className="map-road map-road--three" />
        <div className="map-water" />
        <span className="map-pin">●</span>
        <span className="map-label">Gaindakot-2, Nawalparasi, near Namuna Boarding School</span>
      </div>
      <div className="contact-card" data-reveal="right">
        <h2>Drop Us a Message and Let’s Collaborate</h2>
        <p>Discover how we’ve helped businesses succeed with tailored tech solutions.</p>
        <form onSubmit={handleSubmit}>
          <label>
            Full Name
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Email
            <input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Message
            <textarea name="message" rows="4" required />
          </label>
          <button className="button button--light" type="submit">Send Message</button>
          {submitted && <p className="form-message" role="status">Thanks for reaching out. We’ll be in touch.</p>}
        </form>
      </div>
    </section>
  );
}

function Partners() {
  return (
    <section className="partners section-wrap">
      <div className="section-title section-title--center">
        <h2>Partner With</h2>
        <p>Discover how we’ve helped businesses succeed with tailored tech solutions.</p>
      </div>
      <div className="partners__logos">
        {clients.map((client, index) => (
          <img
            src={client}
            alt={`Partner ${index + 1} logo`}
            data-reveal
            style={{ "--reveal-delay": `${index * 70}ms` }}
            loading="lazy"
            decoding="async"
            key={client}
          />
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" data-reveal>
      <div className="site-footer__about">
        <a href="/" aria-label="Net Working Sansar home"><img src={logo} alt="" /></a>
        <p>With a commitment to excellence, we deliver advanced IT solutions designed to empower businesses in a competitive landscape.</p>
        <div className="social-links social-links--footer" aria-label="Social media">
          <a href="/contact/" aria-label="Facebook">f</a>
          <a href="/contact/" aria-label="Instagram">◎</a>
          <a href="/contact/" aria-label="LinkedIn">in</a>
        </div>
      </div>
      <div className="site-footer__column">
        <h2>Links</h2>
        <a href="/about/">About Us</a>
        <a href="/services/">Services</a>
        <a href="/contact/">Contact Us</a>
      </div>
      <div className="site-footer__column">
        <h2>Contact Info</h2>
        <a href="tel:+9779845150490">+977 984 515 0490</a>
        <a href="tel:+9779849102823">+977 984 910 2823</a>
        <a href="mailto:sansarnetworking@gmail.com">sansarnetworking@gmail.com</a>
        <span>Gaindakot-2, Nawalparasi, near Namuna Boarding School</span>
      </div>
      <div className="site-footer__column site-footer__newsletter">
        <h2>Newsletter</h2>
        <form onSubmit={(event) => event.preventDefault()}>
          <label className="visually-hidden" htmlFor="newsletter-email">Email address</label>
          <input id="newsletter-email" type="email" placeholder="Email Goes Here" required />
          <button type="submit" aria-label="Subscribe"><ArrowIcon /></button>
        </form>
      </div>
      <p className="site-footer__copyright">2024 © NetworkSansar. All Rights Reserved</p>
    </footer>
  );
}

function PageIntro({ label, title, description, parentBreadcrumbs = [] }) {
  return (
    <section className="page-intro" data-reveal>
      <div className="page-intro__inner">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <a href="/">Home</a>
          {parentBreadcrumbs.map((breadcrumb) => (
            <span className="breadcrumbs__parent" key={breadcrumb.href}>
              <span aria-hidden="true">/</span>
              <a href={breadcrumb.href}>{breadcrumb.label}</a>
            </span>
          ))}
          <span aria-hidden="true">/</span><span aria-current="page">{label}</span>
        </nav>
        <p className="page-intro__label">{label}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <FeatureSections />
      <ClientValues />
      <ClientFeedback />
      <Contact />
      <Partners />
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro
        label="About Us"
        title="Technology shaped around your business"
        description="Net Working Sansar helps businesses move forward with thoughtfully designed software and digital solutions."
      />
      <FeatureSections />
      <section className="section-wrap about-services">
        <div className="section-title">
          <h2>A technology partner for your next step</h2>
          <p>From a new digital product to better business workflows, explore how we can help.</p>
        </div>
        <Services />
      </section>
    </>
  );
}

function ServicesPage() {
  return (
    <>
      <PageIntro
        label="Services"
        title="Digital solutions for growing businesses"
        description="Explore full-stack development, mobile apps, UI/UX design, IT consulting, AI and cloud services tailored to your business."
      />
      <Services />
      <section className="section-wrap services-cta">
        <h2>Have a project in mind?</h2>
        <p>Tell us what you’re working on and let’s explore the right solution for your business.</p>
        <a className="button button--primary" href="/contact/">Talk to our team</a>
      </section>
    </>
  );
}

function ServiceDetailPage({ service }) {
  return (
    <>
      <PageIntro
        label={service.title}
        title={service.title}
        description={service.description}
        parentBreadcrumbs={[{ label: "Services", href: "/services/" }]}
      />
      <article className="service-detail section-wrap">
        <div className="service-detail__icon" data-reveal="left"><ServiceIcon kind={service.icon} /></div>
        <div className="service-detail__content" data-reveal="right">
          <p className="page-intro__label">Net Working Sansar Services</p>
          <h2>{service.title} for your business</h2>
          <p>{service.intro}</p>
          <h3>How we can help</h3>
          <ul>
            {service.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <a className="button button--primary" href="/contact/">Discuss your project</a>
        </div>
      </article>
      <section className="section-wrap related-services">
        <h2>Explore our other services</h2>
        <div className="related-services__links">
          {services.filter((item) => item.href !== service.href).map((item) => (
            <a href={item.href} key={item.href}>{item.title} <ArrowIcon /></a>
          ))}
        </div>
      </section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <PageIntro
        label="Contact"
        title="Let’s talk about your project"
        description="Get in touch with Net Working Sansar to discuss your goals and find a solution that fits."
      />
      <Contact />
      <Partners />
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="page-not-found">
      <p className="page-intro__label">404</p>
      <h1>We couldn’t find that page</h1>
      <p>The link may be incorrect or the page may have moved.</p>
      <a className="button button--primary" href="/">Return to home</a>
    </section>
  );
}

function RouteContent({ route }) {
  switch (route.page) {
    case "home":
      return <HomePage />;
    case "about":
      return <AboutPage />;
    case "services":
      return <ServicesPage />;
    case "service":
      return <ServiceDetailPage service={services[route.serviceIndex]} />;
    case "contact":
      return <ContactPage />;
    default:
      return <NotFoundPage />;
  }
}

export default function App({ path = "/" }) {
  const normalizedPath = normalizePath(path);
  const route = routes[normalizedPath];
  const metadata = route ?? {
    title: "Page Not Found | Net Working Sansar",
    description: "The requested Net Working Sansar page could not be found.",
  };

  return (
    <>
      <PageMeta metadata={metadata} />
      <RevealAnimations />
      <Header />
      <main>
        <RouteContent route={route ?? { page: "not-found" }} />
      </main>
      <Footer />
    </>
  );
}
