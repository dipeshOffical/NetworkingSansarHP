import { lazy, Suspense, useEffect, useRef, useState } from "react";
import logo from "../assets/network-sansar-logo.png";
import heroBackground from "../assets/hero-background.webp";
import heroRobot from "../assets/hero-robot.webp";
import heroRobot480 from "../assets/hero-robot-480.webp";
import heroRobot800 from "../assets/hero-robot-800.webp";
import codeIcon from "../assets/service-code-icon.png";

const FACEBOOK_PAGE_URL =
  "https://www.facebook.com/people/Network-Sansar/61579695418458/";

const InnovationScene = lazy(() => import("./InnovationScene.jsx"));
const HeroScene = lazy(() => import("./HeroScene.jsx"));

export const services = [
  {
    title: "Full-Stack Development",
    tag: "Web & Software",
    icon: "code",
    href: "/services/full-stack-development/",
    description:
      "Custom websites, applications and software built around your business goals, with thoughtful experiences across devices.",
    intro:
      "Build a digital product that works as beautifully behind the scenes as it does for the people who use it. Net Working Sansar plans, architects, and develops high-performance web applications, portals, and custom software tailored to your workflows.",
    overview:
      "Whether you are launching a customer-facing platform, modernizing legacy spreadsheets into a fast web app, or integrating payment and CRM APIs, our engineers focus on clean architecture, search-friendly performance, and maintainability from day one.",
    points: [
      "Responsive corporate websites, SaaS dashboards, and customer portals",
      "Custom internal software, role-based workflows, and database architecture",
      "Third-party API integrations, payment gateways, and automated reporting",
      "Technical SEO architecture, Core Web Vitals optimization, and ongoing support",
    ],
    stack: ["React & Vite", "Node.js", "TypeScript", "PostgreSQL", "REST & GraphQL", "Cloudflare Workers"],
    useCases: [
      {
        title: "Custom Business Portals",
        text: "Replace fragmented spreadsheets with role-based web applications built around your exact daily operations.",
      },
      {
        title: "High-Speed Marketing Sites",
        text: "Launch SEO-ready, static-prerendered websites engineered for fast mobile load times and clear conversion funnels.",
      },
      {
        title: "API & System Integration",
        text: "Connect billing, notifications, analytics, and third-party tools into a single dependable backend.",
      },
    ],
    faqs: [
      {
        q: "How long does a custom website or web application take to build?",
        a: "Focused business websites typically launch in 2–4 weeks, while custom full-stack web applications and portals take 4–10 weeks depending on modules, roles, and third-party integrations.",
      },
      {
        q: "Will our website be SEO-friendly and fast on mobile devices?",
        a: "Yes. Every web project is built with semantic HTML, fast asset loading, clean URL structure, structured data, and responsive layouts tested across mobile and desktop screens.",
      },
      {
        q: "Do you provide ongoing maintenance and feature updates after launch?",
        a: "Yes. We stay available as a long-term technology partner for security updates, performance monitoring, and new feature iterations as your business grows.",
      },
    ],
  },
  {
    title: "AI Based Digital Solutions",
    tag: "Applied AI",
    icon: "ai",
    href: "/services/ai-digital-solutions/",
    description:
      "Practical AI and digital solutions that help teams make better use of their information and simplify everyday work.",
    intro:
      "Explore practical ways to bring AI into your digital products and business workflows. We focus on dependable AI solutions that solve real operational bottlenecks rather than adding hype.",
    overview:
      "From intelligent document processing and customer inquiry assistants to automated reporting and internal knowledge search, Net Working Sansar integrates modern AI models cleanly into your existing web apps and data pipelines.",
    points: [
      "Custom AI assistants trained on your documentation, FAQs, and workflows",
      "Automated document extraction, summarization, and lead qualification",
      "Data-informed dashboards and intelligent search across business records",
      "Secure API integration with clear human-in-the-loop safeguards",
    ],
    stack: ["LLM APIs", "RAG & Vector Search", "Python & Node.js", "Workflow Automation", "Structured Extraction", "Webhooks"],
    useCases: [
      {
        title: "Smart Inquiry Triage",
        text: "Automatically categorize incoming customer inquiries, extract key requirements, and draft fast responses for your staff.",
      },
      {
        title: "Internal Knowledge Search",
        text: "Let teams query policies, handbooks, or client histories in plain language instead of digging through folders.",
      },
      {
        title: "Document & Report Automation",
        text: "Turn unstructured forms, PDFs, and operational notes into clean structured records and management summaries.",
      },
    ],
    faqs: [
      {
        q: "Can you add AI features to our existing website or internal software?",
        a: "Yes. We build modular AI endpoints and interfaces that integrate directly into existing web portals, CRMs, or custom dashboards without forcing a full rewrite.",
      },
      {
        q: "How do you keep business data private when using AI tools?",
        a: "We apply strict role-based access controls, minimize sensitive payload exposure, and design architectures around API providers with clear data-privacy boundaries.",
      },
      {
        q: "What kind of businesses benefit most from applied AI workflows?",
        a: "Service teams, consultancies, agencies, and growing operations that handle repetitive inquiries, document checks, or multi-step reporting see the fastest return.",
      },
    ],
  },
  {
    title: "Cloud Computing and DevOps",
    tag: "Cloud & Scale",
    icon: "cloud",
    href: "/services/cloud-devops/",
    description:
      "Cloud and DevOps support to help your applications deploy reliably and grow with your business.",
    intro:
      "A dependable cloud foundation makes it faster and safer to ship digital products. Net Working Sansar helps teams architect cloud infrastructure, automate deployments, and keep production systems fast and resilient.",
    overview:
      "We eliminate fragile manual server uploads by setting up Git-driven CI/CD pipelines, edge caching, SSL security, backups, and observability so your team can ship updates confidently with zero downtime.",
    points: [
      "Cloud hosting architecture across Cloudflare, AWS, and modern edge platforms",
      "Automated CI/CD build, test, and zero-downtime deployment pipelines",
      "HTTPS security hardening, DNS management, caching, and CDN tuning",
      "Uptime monitoring, backup strategy, and cost-aware scaling support",
    ],
    stack: ["Cloudflare Workers & Pages", "GitHub Actions", "Docker", "AWS", "Linux & Nginx", "Automated Backups"],
    useCases: [
      {
        title: "Auto-Deployment Pipelines",
        text: "Move from manual FTP/SSH deploys to clean push-to-deploy pipelines with build verification and rollback safety.",
      },
      {
        title: "Global Edge Performance",
        text: "Serve static assets, APIs, and web apps from global edge networks with automatic HTTPS and smart caching headers.",
      },
      {
        title: "Reliability & Cost Audits",
        text: "Right-size existing servers, lock down permissions, and implement automated database backups before issues happen.",
      },
    ],
    faqs: [
      {
        q: "Which cloud platforms do you work with?",
        a: "We commonly deploy on Cloudflare (Workers, Pages, R2, DNS), AWS, DigitalOcean, and managed Postgres/container platforms depending on your budget and traffic profile.",
      },
      {
        q: "Can you migrate our existing website or app without downtime?",
        a: "Yes. We stage and validate the new environment first, synchronize data carefully, and cut over DNS cleanly to keep disruption near zero.",
      },
      {
        q: "Do you set up SSL, custom domains, and automated deployments?",
        a: "Yes. Full domain DNS setup, strict HTTPS enforcement, caching headers, and Git-based auto-deployments are standard in our DevOps engagements.",
      },
    ],
  },
  {
    title: "Mobile App Development",
    tag: "iOS & Android",
    icon: "mobile",
    href: "/services/mobile-app-development/",
    description:
      "Mobile app design and development to make your digital services useful and easy to access on the go.",
    intro:
      "Extend your digital product to phones and tablets with fast, intuitive mobile experiences. We help shape mobile app concepts into dependable iOS and Android applications connected smoothly to your backend.",
    overview:
      "From student and customer companion apps to field-team operational tools, we focus on smooth navigation, offline-resilient flows, push notifications, and unified APIs shared with your web platform.",
    points: [
      "Cross-platform iOS and Android mobile application development",
      "Mobile-first UX architecture, gestures, and responsive layouts",
      "Real-time sync with web dashboards, REST APIs, and push notifications",
      "App Store and Google Play preparation, release support, and updates",
    ],
    stack: ["React Native", "Flutter", "Progressive Web Apps", "REST APIs", "Push Notifications", "App Store & Play Store"],
    useCases: [
      {
        title: "Customer & Student Companion Apps",
        text: "Give clients instant mobile access to application milestones, notifications, schedules, and support.",
      },
      {
        title: "Field & Staff Operations",
        text: "Enable teams to log attendance, inquiries, checklists, and updates directly from their phones.",
      },
      {
        title: "Web-to-Mobile Expansion",
        text: "Connect a dedicated mobile app to your existing web portal and database with shared authentication.",
      },
    ],
    faqs: [
      {
        q: "Do you build apps for both Android and iOS?",
        a: "Yes. We use modern cross-platform architectures so you can reach both Android and iOS users cleanly from a unified codebase without doubling maintenance cost.",
      },
      {
        q: "Can our mobile app share the same data as our web dashboard?",
        a: "Absolutely. We design shared backend APIs so updates made on the web dashboard appear immediately in the mobile app and vice versa.",
      },
      {
        q: "Do you help with Play Store and App Store publishing?",
        a: "Yes. We guide your team through store assets, privacy compliance, review checklists, and production release rollouts.",
      },
    ],
  },
  {
    title: "UI/UX Design",
    tag: "Product Design",
    icon: "design",
    href: "/services/ui-ux-design/",
    description:
      "User-focused web and mobile app design that makes digital products clearer, easier to use and consistent.",
    intro:
      "Thoughtful design helps people trust and navigate your product effortlessly. We craft visual systems, wireframes, and interactive interfaces that balance brand distinction with everyday usability.",
    overview:
      "Good UI/UX is not just decoration—it reduces user confusion, accelerates onboarding, and turns visitors into inquiries. Our designers collaborate directly with engineers so every component translates faithfully into production code.",
    points: [
      "Information architecture, user journeys, and clickable prototypes",
      "Distinctive web, SaaS dashboard, and mobile interface design",
      "Reusable design systems with accessible contrast and typography",
      "UX audits and visual revamps for existing websites and apps",
    ],
    stack: ["Figma", "Design Systems", "Interactive Prototypes", "WCAG Accessibility", "Responsive Grids", "Motion Design"],
    useCases: [
      {
        title: "Website Visual Revamps",
        text: "Transform dated or generic websites into confident, distinctive brand experiences that earn client trust.",
      },
      {
        title: "SaaS & Dashboard UX",
        text: "Organize complex workflows—like pipelines, billing, and analytics—into calm, intuitive daily workspaces.",
      },
      {
        title: "Design-to-Code Systems",
        text: "Establish consistent tokens, components, and spacing rules that keep future screens cohesive as your product scales.",
      },
    ],
    faqs: [
      {
        q: "Can you redesign our existing website without losing our brand identity?",
        a: "Yes. We build around your core brand logo and colors while upgrading typography, visual hierarchy, depth, and responsiveness so it feels unmistakably yours.",
      },
      {
        q: "Do you deliver interactive prototypes before coding begins?",
        a: "Yes. We review key screens, user flows, and layouts with your team early so decisions are validated before full engineering starts.",
      },
      {
        q: "Do you design for both marketing sites and complex web apps?",
        a: "Yes—we design high-converting landing pages as well as multi-role SaaS dashboards, forms, and mobile interfaces.",
      },
    ],
  },
  {
    title: "IT Consulting",
    tag: "Tech Strategy",
    icon: "consulting",
    href: "/services/it-consulting/",
    description:
      "Technology planning and IT consulting to help you choose practical next steps for your business.",
    intro:
      "Choosing the right software, architecture, or digital roadmap can save months of wasted effort. Net Working Sansar provides practical IT consulting aligned with your budget, team capacity, and long-term goals.",
    overview:
      "Whether you are deciding between building custom software vs. adopting an existing platform, planning a cloud migration, or auditing an underperforming website, we give honest, actionable recommendations in plain language.",
    points: [
      "Business workflow discovery and software requirements specification",
      "Build-vs-buy evaluation, architecture reviews, and vendor guidance",
      "Digital transformation roadmaps with clear phased milestones",
      "Website SEO, speed, and technical health audits",
    ],
    stack: ["System Architecture", "Technical Discovery", "SEO & Performance Audits", "Security Reviews", "Roadmapping", "Vendor Selection"],
    useCases: [
      {
        title: "Pre-Build Scope & Blueprint",
        text: "Clarify features, timelines, and architecture before investing in custom software development.",
      },
      {
        title: "Digital Workflow Modernization",
        text: "Map manual bottlenecks across intake, tracking, and reporting to choose the simplest high-impact tools.",
      },
      {
        title: "Technical & SEO Health Audits",
        text: "Identify why a website is slow or failing to rank, and receive a prioritized checklist of concrete fixes.",
      },
    ],
    faqs: [
      {
        q: "We are not sure what technology stack or software we need—can we start with consulting?",
        a: "Yes. Many clients start with a focused discovery conversation to clarify requirements, compare options, and map a phased plan before committing to full development.",
      },
      {
        q: "Do you work with businesses across Nepal as well as international clients?",
        a: "Yes. Based in Gaindakot, Nawalparasi, we support organizations across Nepal—including Chitwan and Kathmandu—alongside remote clients worldwide.",
      },
      {
        q: "Can you audit an existing website or software project built by another vendor?",
        a: "Yes. We review performance, SEO, security posture, hosting setup, and code maintainability and outline clear next steps.",
      },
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
];

export const productModules = [
  {
    key: "intake",
    title: "Visitor & Inquiry Intake",
    accent: "blue",
    summary: "Capture walk-ins, IELTS baseline scores, and mentor assignments in one flow.",
  },
  {
    key: "enrollment",
    title: "Student Enrollment",
    accent: "indigo",
    summary: "Convert inquiries into enrolled students linked to class, batch, and billing.",
  },
  {
    key: "visa",
    title: "Visa Stage Pipelines",
    accent: "cyan",
    summary: "Track every milestone from documents and fee payment through biometrics and decision.",
  },
  {
    key: "exams",
    title: "Exams & Score Analytics",
    accent: "violet",
    summary: "Schedule IELTS, PTE, and TOEFL dates and log band scores across all four modules.",
  },
  {
    key: "payments",
    title: "Payments & Billing",
    accent: "emerald",
    summary: "Record full or partial tuition payments via cash or bank with clear pending logs.",
  },
  {
    key: "reports",
    title: "Reports & Staff Operations",
    accent: "amber",
    summary: "Manage team roles, tasks, and attendance, and export filtered Excel reports in one click.",
  },
];

const productLifecycle = [
  "Visitor Intake",
  "Enrollment",
  "Exams & Prep",
  "Visa Stages",
  "Analytics & Export",
];

export const productFaqs = [
  {
    q: "Who is Consultancy Project CMS built for?",
    a: "It is purpose-built for education consultancies, immigration and visa advisory firms, and test-prep centers (IELTS, PTE, TOEFL) that want to replace scattered spreadsheets with one unified system.",
  },
  {
    q: "Can Consultancy Project CMS be white-labeled with our agency's branding?",
    a: "Yes. Every deployment can be configured with your consultancy's own brand identity, custom domain, user roles (admins, managers, receptionists, counselors), and branch workflows.",
  },
  {
    q: "Does it support visa stage tracking, payments, and Excel exports?",
    a: "Yes. Teams track applicants across a 6-step visa workflow (Documents, Submitted, Fee Paid, Biometrics, Interview, Decision), record cash or bank tuition payments, and export filtered Excel (.xlsx) reports in one click.",
  },
];

export const servicesPageFaqs = [
  {
    q: "How do we get started on a project with Net Working Sansar?",
    a: "Share your goals through our Contact page or reach out by phone/email. We start with a short discovery session to understand your workflow, then provide a clear scope, timeline, and recommended approach.",
  },
  {
    q: "Do you build custom software as well as business websites?",
    a: "Yes. Alongside responsive, SEO-ready websites, we engineer custom full-stack web applications, mobile apps, AI workflows, cloud setups, and white-label SaaS platforms like Consultancy Project CMS.",
  },
  {
    q: "Where is Net Working Sansar located, and who do you work with?",
    a: "Our office is in Gaindakot-2, Nawalparasi, Nepal (near Namuna Boarding School), and we partner with businesses across Chitwan, Kathmandu, all of Nepal, and internationally.",
  },
];

const deliveryProcess = [
  {
    phase: "Discovery & Scope",
    text: "We align on your business goals, user journeys, technical constraints, and measurable outcomes before writing code.",
  },
  {
    phase: "Architecture & UI/UX",
    text: "We design clear interfaces, data models, and SEO-friendly site structures so every screen has a clear purpose.",
  },
  {
    phase: "Iterative Engineering",
    text: "Clean, modular development with regular previews so you can see real progress and give feedback early.",
  },
  {
    phase: "Launch & Ongoing Care",
    text: "Automated cloud deployment, speed and search checks, and continued support as your product evolves.",
  },
];

const aboutPrinciples = [
  {
    title: "Built to Last, Not Just Launch",
    text: "We focus on clean architecture, maintainable codebases, and fast edge hosting so your digital foundation stays dependable years after launch.",
  },
  {
    title: "Product & Service Craft Combined",
    text: "Building our own flagship product—Consultancy Project CMS—keeps our engineering grounded in real daily user needs, not theory.",
  },
  {
    title: "Clear Communication Throughout",
    text: "You speak directly with the people designing and building your product, with straightforward timelines and zero technical jargon.",
  },
  {
    title: "Local Roots, Modern Standards",
    text: "Headquartered in Gaindakot, Nawalparasi, Nepal, we bring modern engineering, SEO, and cloud standards to ambitious local and global businesses.",
  },
];

const productAudiences = [
  {
    title: "Education Consultancies",
    text: "Manage walk-in inquiries, IELTS/PTE/TOEFL prep batches, counselor assignments, and university application milestones in one workspace.",
  },
  {
    title: "Immigration & Visa Agencies",
    text: "Track every client through documents, fee logs, biometrics, interviews, and final decisions without losing files across spreadsheets.",
  },
  {
    title: "Multi-Branch Advisory Teams",
    text: "Assign granular permissions for admins, managers, receptionists, and consultants with instant Excel exports for leadership reporting.",
  },
];

export const routes = {
  "/": {
    title: "Net Working Sansar | Custom IT Solutions & Consultancy CMS",
    description:
      "Net Working Sansar builds custom web, mobile, AI and cloud solutions alongside Consultancy Project CMS, our white-label Consultancy Management System.",
    page: "home",
  },
  "/about/": {
    title: "About Net Working Sansar | Digital Solutions in Nepal",
    description:
      "Meet Net Working Sansar, a Nepal-based technology partner for custom software, mobile apps, UI/UX design, AI workflows, and practical IT consulting.",
    page: "about",
  },
  "/products/": {
    title: "Consultancy Project CMS | Products | Net Working Sansar",
    description:
      "Explore Consultancy Project CMS, our white-label Consultancy Management System for education, immigration, and advisory teams—intake, visas, exams, and billing.",
    page: "products",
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

function RevealAnimations({ routeKey }) {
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
      { threshold: 0.01, rootMargin: "0px 0px 80px 0px" },
    );

    document.documentElement.classList.add("motion-ready");
    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, [routeKey]);

  return null;
}

function TiltCard({ as: Tag = "article", className = "", children, ...props }) {
  function handlePointerMove(event) {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * 7.5;
    const rotateX = (0.5 - y) * 7.5;

    event.currentTarget.style.setProperty("--tilt-x", `${rotateX.toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--tilt-y", `${rotateY.toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--spot-x", `${(x * 100).toFixed(1)}%`);
    event.currentTarget.style.setProperty("--spot-y", `${(y * 100).toFixed(1)}%`);
  }

  function handlePointerLeave(event) {
    event.currentTarget.style.setProperty("--tilt-x", "0deg");
    event.currentTarget.style.setProperty("--tilt-y", "0deg");
  }

  return (
    <Tag
      className={`tilt-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </Tag>
  );
}

function PageMeta({ metadata, currentPath, isIndexable }) {
  useEffect(() => {
    document.title = metadata.title;

    const upsertMeta = (selector, attrName, attrValue, content) => {
      let tag = document.querySelector(selector);
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute(attrName, attrValue);
        document.head.append(tag);
      }
      tag.setAttribute("content", content);
    };

    upsertMeta('meta[name="description"]', "name", "description", metadata.description);
    upsertMeta(
      'meta[name="robots"]',
      "name",
      "robots",
      isIndexable ? "index, follow, max-image-preview:large, max-snippet:-1" : "noindex, nofollow",
    );
    upsertMeta('meta[property="og:title"]', "property", "og:title", metadata.title);
    upsertMeta('meta[property="og:description"]', "property", "og:description", metadata.description);
    upsertMeta('meta[name="twitter:title"]', "name", "twitter:title", metadata.title);
    upsertMeta('meta[name="twitter:description"]', "name", "twitter:description", metadata.description);

    const existingCanonical = document.querySelector('link[rel="canonical"]');
    let canonicalOrigin = window.location.origin;
    if (existingCanonical?.href) {
      try {
        canonicalOrigin = new URL(existingCanonical.href).origin;
      } catch {
        canonicalOrigin = window.location.origin;
      }
    }

    if (isIndexable) {
      const canonicalUrl = `${canonicalOrigin}${currentPath}`;
      let canonical = existingCanonical;
      if (!canonical) {
        canonical = document.createElement("link");
        canonical.setAttribute("rel", "canonical");
        document.head.append(canonical);
      }
      canonical.setAttribute("href", canonicalUrl);
      upsertMeta('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    } else if (existingCanonical) {
      existingCanonical.remove();
    }
  }, [metadata, currentPath, isIndexable]);

  return null;
}

function ArrowIcon() {
  return <span aria-hidden="true">→</span>;
}

function ServiceIcon({ kind }) {
  if (kind === "code") {
    return <img src={codeIcon} alt="" width="146" height="146" decoding="async" />;
  }
  const icons = {
    ai: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 2.5 1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9L12 2.5Z" />
        <path d="m18.5 15.5.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z" />
      </svg>
    ),
    cloud: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7.5 18.5h9.2a4.3 4.3 0 0 0 .5-8.6A5.8 5.8 0 0 0 6 8.6a4.8 4.8 0 0 0 1.5 9.9Z" />
      </svg>
    ),
    mobile: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="6.5" y="2.5" width="11" height="19" rx="2.5" />
        <path d="M10.5 5.5h3M11 18.5h2" />
      </svg>
    ),
    design: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 3.5 20.5 12 12 20.5 3.5 12 12 3.5Z" />
        <circle cx="12" cy="12" r="2.8" />
      </svg>
    ),
    consulting: (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" />
        <path d="m15.2 8.8-2 5.4-5.4 2 2-5.4 5.4-2Z" />
      </svg>
    ),
  };
  return (
    <span className={`service-icon__symbol service-icon__symbol--${kind}`} aria-hidden="true">
      {icons[kind]}
    </span>
  );
}

function ReasonIcon({ title }) {
  const map = {
    "Tailored Solutions": (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7h10M18 7h2M4 17h2m4 0h10" />
        <circle cx="16" cy="7" r="2.2" />
        <circle cx="8" cy="17" r="2.2" />
      </svg>
    ),
    "Expert Team": (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="9" cy="8" r="3" />
        <path d="M3.5 19a5.5 5.5 0 0 1 11 0M16 5.5a3 3 0 0 1 0 5.8M17 14a4.5 4.5 0 0 1 3.5 4.4" />
      </svg>
    ),
    "Cutting-Edge Technology": (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="3" />
        <path d="M9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" />
      </svg>
    ),
    "Customer-Centric Approach": (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.2 5.8a5 5 0 0 0-7.1 0L12 6.9l-1.1-1.1a5 5 0 0 0-7.1 7.1l1.1 1.1L12 21l7.1-7 1.1-1.1a5 5 0 0 0 0-7.1Z" />
      </svg>
    ),
  };
  return <span className="reason__icon" aria-hidden="true">{map[title]}</span>;
}

function Header({ currentPath, onNavigate }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setMobileOpen(false);
  }, [currentPath]);

  useEffect(() => {
    let frame = 0;
    const updateProgress = () => {
      frame = 0;
      const bar = progressRef.current;
      if (!bar) return;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      bar.style.transform = `scaleX(${ratio})`;
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [currentPath]);

  const closeMenu = () => {
    setMenuOpen(false);
    setMobileOpen(false);
  };

  const isServicesActive = currentPath === "/services/" || currentPath.startsWith("/services/");

  return (
    <header className="site-header">
      <span className="header-progress" ref={progressRef} aria-hidden="true" />
      <a className="brand" href="/" aria-label="Net Working Sansar home" onClick={closeMenu}>
        <img
          src={logo}
          width="4161"
          height="746"
          alt="Net Working Sansar — Your Digital Success Partner"
        />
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
        <a href="/" className={currentPath === "/" ? "is-active" : undefined} onClick={closeMenu}>Home</a>
        <a href="/about/" className={currentPath === "/about/" ? "is-active" : undefined} onClick={closeMenu}>About Us</a>
        <a href="/products/" className={currentPath === "/products/" ? "is-active" : undefined} onClick={closeMenu}>Products</a>
        <div className="nav-dropdown">
          <button
            type="button"
            className={`nav-dropdown__toggle${isServicesActive ? " is-active" : ""}`}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            Services <span className={`chevron${menuOpen ? " chevron--open" : ""}`} aria-hidden="true" />
          </button>
          {menuOpen && (
            <div className="nav-dropdown__menu">
              <a href="/services/" className={currentPath === "/services/" ? "is-active" : undefined} onClick={closeMenu}>All Services</a>
              {services.map((service) => (
                <a
                  href={service.href}
                  className={currentPath === service.href ? "is-active" : undefined}
                  onClick={closeMenu}
                  key={service.href}
                >
                  {service.title}
                </a>
              ))}
            </div>
          )}
        </div>
        <a href="/contact/" className={currentPath === "/contact/" ? "is-active" : undefined} onClick={closeMenu}>Contact Us</a>
        <a className="header-cta header-cta--mobile" href="/contact/" onClick={closeMenu}>
          Start a Project <ArrowIcon />
        </a>
      </nav>
      <div className="header-actions">
        <a
          className="header-cta"
          href="/contact/"
          onClick={(event) => {
            closeMenu();
            if (onNavigate) onNavigate(event, "/contact/");
          }}
        >
          Start a Project <ArrowIcon />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  const pointerRef = useRef({ x: 0, y: 0 });
  const [sceneReady, setSceneReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(() => setSceneReady(true), { timeout: 300 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(() => setSceneReady(true), 200);
    return () => window.clearTimeout(timer);
  }, []);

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

    pointerRef.current.x = x * 2;
    pointerRef.current.y = y * 2;
    event.currentTarget.style.setProperty("--pointer-x", `${x * 16}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${y * 12}px`);
  }

  function resetPointerPosition(event) {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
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
      {sceneReady && (
        <Suspense fallback={null}>
          <HeroScene pointer={pointerRef} />
        </Suspense>
      )}
      <div className="hero__grid-overlay" aria-hidden="true" />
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
        <span className="hero__tag">
          <i className="hero__tag-dot" aria-hidden="true" />
          Full-Stack · AI · Cloud · Design
        </span>
        <h1>
          Empowering Businesses
          <br className="hero__mobile-break" />
          {" "}with
          <br className="hero__desktop-break" />
          {" "}Cutting-Edge <span>IT Solutions</span>
        </h1>
        <p className="hero__lead">
          We craft custom web applications, intelligent AI workflows, and resilient cloud systems built to move your business forward.
        </p>
        <div className="hero__actions">
          <a className="button button--accent" href="/contact/">Get in Touch <ArrowIcon /></a>
          <a className="button button--glass" href="/services/">Explore All Services</a>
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
      <div className="hero__ribbon" aria-label="Core capabilities">
        <span>Custom Software</span>
        <i aria-hidden="true" />
        <span>Applied AI</span>
        <i aria-hidden="true" />
        <span>Cloud &amp; DevOps</span>
        <i aria-hidden="true" />
        <span>Mobile &amp; UI/UX</span>
        <i aria-hidden="true" />
        <span>Long-Term Support</span>
      </div>
      <a className="hero__scroll" href="#solutions" aria-label="Scroll to solutions">
        <span />
      </a>
    </section>
  );
}

function Services() {
  return (
    <section id="solutions" className="services-band" data-reveal>
      <div className="ambient-aura ambient-aura--services" aria-hidden="true">
        <span className="ambient-aura__orb ambient-aura__orb--one" />
        <span className="ambient-aura__orb ambient-aura__orb--two" />
        <span className="ambient-aura__orb ambient-aura__orb--three" />
      </div>
      <div className="services section-wrap">
        <div className="section-heading">
          <div>
            <p className="section-eyebrow">Capabilities</p>
            <h2>Solutions We Provide</h2>
            <p>Explore web, mobile, design and technology services tailored to your business needs</p>
          </div>
          <a className="button button--primary" href="/services/">Overview All Services <ArrowIcon /></a>
        </div>
        <div className="services-grid">
          {services.map((service, index) => (
            <TiltCard
              className={`service-card service-card--${service.icon}`}
              data-reveal
              style={{ "--reveal-delay": `${Math.min(index, 5) * 65}ms` }}
              key={service.href}
            >
              <div className="service-card__head">
                <div className="service-card__icon"><ServiceIcon kind={service.icon} /></div>
                <span className="service-card__tag">{service.tag}</span>
              </div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a className="service-card__link" href={service.href}>
                Explore Service <span><ArrowIcon /></span>
              </a>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function CmsPreviewMockup() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Dashboard" },
    { id: "intake", label: "Intake" },
    { id: "visa", label: "Visa Pipeline" },
    { id: "payments", label: "Payments" },
  ];

  const visaStages = [
    { label: "Documents", state: "done" },
    { label: "Submitted", state: "done" },
    { label: "Fee Paid", state: "done" },
    { label: "Biometrics", state: "active" },
    { label: "Interview", state: "pending" },
    { label: "Decision", state: "pending" },
  ];

  return (
    <TiltCard as="div" className="cms-window" aria-label="Minimal interactive preview of Consultancy Project CMS software">
      <div className="cms-window__chrome">
        <div className="cms-window__dots" aria-hidden="true">
          <span /><span /><span />
        </div>
        <div className="cms-window__url">consultancy-project / cms / {activeTab}</div>
        <div className="cms-window__status">
          <i aria-hidden="true" /> Live Workspace
        </div>
      </div>

      <div className="cms-window__body">
        <aside className="cms-window__sidebar" aria-label="Software preview views">
          <div className="cms-window__brand">
            <span className="cms-window__brand-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24">
                <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
                <path d="m3 12 9 4.5 9-4.5" />
                <path d="m3 16.5 9 4.5 9-4.5" />
              </svg>
            </span>
            <div>
              <strong>Consultancy</strong>
              <small>CMS</small>
            </div>
          </div>

          <div className="cms-window__nav" role="tablist" aria-label="CMS modules">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`cms-window__nav-item${activeTab === tab.id ? " is-active" : ""}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </aside>

        <div className="cms-window__canvas" role="tabpanel">
          {activeTab === "overview" && (
            <>
              <div className="cms-window__metrics">
                <div className="cms-metric cms-metric--blue">
                  <span>Enrolled Students</span>
                  <strong>Unified</strong>
                  <small>Class &amp; batch ready</small>
                </div>
                <div className="cms-metric cms-metric--cyan">
                  <span>Visa Applications</span>
                  <strong>Multi-Stage</strong>
                  <small>6-step workflow</small>
                </div>
                <div className="cms-metric cms-metric--emerald">
                  <span>Payment Logs</span>
                  <strong>Real-Time</strong>
                  <small>Cash &amp; bank transfer</small>
                </div>
              </div>

              <div className="cms-stepper-card">
                <div className="cms-stepper-card__head">
                  <strong>Visa Application Stage Stepper</strong>
                  <span>6-step tracked workflow</span>
                </div>
                <div className="cms-stepper">
                  {visaStages.map((stage) => (
                    <span key={stage.label} className={`cms-stage cms-stage--${stage.state}`}>
                      <i aria-hidden="true" />
                      {stage.label}
                    </span>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === "intake" && (
            <div className="cms-panel-view">
              <div className="cms-panel-view__head">
                <strong>Visitor Intake &amp; Enrollment</strong>
                <span>IELTS / PTE / TOEFL ready</span>
              </div>
              <div className="cms-mini-list">
                <div className="cms-mini-row">
                  <div>
                    <strong>Walk-In Inquiry</strong>
                    <small>Baseline score &amp; mentor assigned</small>
                  </div>
                  <span className="cms-pill cms-pill--blue">In Review</span>
                </div>
                <div className="cms-mini-row">
                  <div>
                    <strong>Class &amp; Batch Assignment</strong>
                    <small>Unified student profile created</small>
                  </div>
                  <span className="cms-pill cms-pill--emerald">Enrolled</span>
                </div>
                <div className="cms-mini-row">
                  <div>
                    <strong>Exam Schedule</strong>
                    <small>4-module band scores tracked</small>
                  </div>
                  <span className="cms-pill cms-pill--indigo">Scheduled</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "visa" && (
            <div className="cms-panel-view">
              <div className="cms-panel-view__head">
                <strong>Active Visa Milestones</strong>
                <span>Zero spreadsheet drift</span>
              </div>
              <div className="cms-stepper cms-stepper--compact">
                {visaStages.map((stage) => (
                  <span key={stage.label} className={`cms-stage cms-stage--${stage.state}`}>
                    <i aria-hidden="true" />
                    {stage.label}
                  </span>
                ))}
              </div>
              <div className="cms-mini-list">
                <div className="cms-mini-row">
                  <div>
                    <strong>Document Verification &amp; Fee</strong>
                    <small>Completed before submission</small>
                  </div>
                  <span className="cms-pill cms-pill--emerald">Verified</span>
                </div>
                <div className="cms-mini-row">
                  <div>
                    <strong>Biometrics &amp; Interview</strong>
                    <small>Date logged with staff alerts</small>
                  </div>
                  <span className="cms-pill cms-pill--blue">In Progress</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "payments" && (
            <div className="cms-panel-view">
              <div className="cms-panel-view__head">
                <strong>Billing &amp; One-Click Exports</strong>
                <span>Excel (.xlsx) ready</span>
              </div>
              <div className="cms-mini-list">
                <div className="cms-mini-row">
                  <div>
                    <strong>Tuition Installment · Bank Transfer</strong>
                    <small>Linked to enrolled student ledger</small>
                  </div>
                  <span className="cms-pill cms-pill--emerald">Completed</span>
                </div>
                <div className="cms-mini-row">
                  <div>
                    <strong>Exam Registration · Cash</strong>
                    <small>Balance tracked automatically</small>
                  </div>
                  <span className="cms-pill cms-pill--amber">Partial</span>
                </div>
                <div className="cms-mini-row">
                  <div>
                    <strong>Role-Based Staff &amp; KPI Report</strong>
                    <small>Filtered export across all modules</small>
                  </div>
                  <span className="cms-pill cms-pill--blue">Export .xlsx</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </TiltCard>
  );
}

function FeaturedProduct({ showAllModules = false }) {
  return (
    <section id="products" className="product-band" data-reveal>
      <div className="ambient-aura ambient-aura--product" aria-hidden="true">
        <span className="ambient-aura__orb ambient-aura__orb--one" />
        <span className="ambient-aura__orb ambient-aura__orb--two" />
      </div>
      <div className="product-showcase section-wrap">
        <div className="product-showcase__grid">
          <div className="product-showcase__copy" data-reveal="left">
            <span className="product-launch-badge">
              <i aria-hidden="true" />
              Launching Product · White-Label CMS
            </span>

            <div className="product-lockup">
              <span className="product-lockup__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="m12 3 9 4.5-9 4.5-9-4.5L12 3Z" />
                  <path d="m3 12 9 4.5 9-4.5" />
                  <path d="m3 16.5 9 4.5 9-4.5" />
                </svg>
              </span>
              <span className="product-lockup__name">Consultancy Project</span>
              <span className="product-lockup__pill">CMS</span>
            </div>

            <h2>Run your entire consultancy pipeline on one unified platform.</h2>
            <p className="product-showcase__lead">
              Built in-house by Net Working Sansar for education, immigration, and advisory teams. Replace scattered
              spreadsheets with a white-label workspace for visitor intake, student enrollments, exam tracking,
              multi-stage visa workflows, payments, and one-click Excel reports.
            </p>

            <div className="product-highlights">
              <span>Role-based access control</span>
              <span>Multi-stage visa workflows</span>
              <span>One-click Excel exports</span>
            </div>

            <div className="product-lifecycle" aria-label="End-to-end consultancy workflow">
              {productLifecycle.map((step, index) => (
                <span key={step} className="product-lifecycle__step">
                  {step}
                  {index < productLifecycle.length - 1 && <b aria-hidden="true">→</b>}
                </span>
              ))}
            </div>

            <div className="product-showcase__actions">
              <a
                className="button button--accent"
                href="https://consultancy-project-cms.pages.dev/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit Live Product <span aria-hidden="true">↗</span>
              </a>
              {showAllModules ? (
                <a className="button button--primary" href="/contact/">
                  Request a Demo <ArrowIcon />
                </a>
              ) : (
                <a className="button button--primary" href="/products/">
                  Explore Product Details <ArrowIcon />
                </a>
              )}
            </div>
          </div>

          <div className="product-showcase__preview" data-reveal="right">
            <CmsPreviewMockup />
            <p className="product-preview-hint">
              Interactive minimal preview · Click sidebar tabs to explore modules
            </p>
          </div>
        </div>

        {showAllModules && (
          <div className="product-modules" data-reveal>
            <div className="product-modules__heading">
              <p className="section-eyebrow">Platform Modules</p>
              <h3>Built to run every department inside your consultancy</h3>
            </div>
            <div className="product-modules__grid">
              {productModules.map((mod) => (
                <article className={`product-module-card product-module-card--${mod.accent}`} key={mod.key}>
                  <h4>{mod.title}</h4>
                  <p>{mod.summary}</p>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function FeatureSections() {
  return (
    <section className="features-band">
      <article className="feature-panel feature-panel--intro" data-reveal="left">
        <div className="feature-panel__copy">
          <p className="section-eyebrow section-eyebrow--light">Vision &amp; Craft</p>
          <h2>Innovating Today, Shaping Tomorrow</h2>
          <p className="feature-panel__eyebrow">
            Engineering reliable digital systems built for long-term business growth
          </p>
          <p>
            Welcome to Net Working Sansar, where innovation meets excellence. As a dedicated technology partner, we
            specialize in delivering resilient digital solutions tailored to the evolving needs of modern businesses.
            From custom software and AI workflows to cloud infrastructure and design, our team builds systems meant to
            last.
          </p>
          <a className="button button--accent" href="/contact/">Get in Touch <ArrowIcon /></a>
        </div>
        <InnovationArtwork />
      </article>
      <article className="feature-panel feature-panel--reasons" data-reveal="right">
        <div className="reasons-header">
          <div>
            <p className="section-eyebrow section-eyebrow--light">Why Net Working Sansar</p>
            <h2>Built for Reliability, Designed for the Long Run</h2>
          </div>
          <p className="feature-panel__eyebrow">
            Four pillars that guide every engagement—from architecture and design to deployment and ongoing support.
          </p>
        </div>
        <div className="reasons-grid">
          {reasons.map((reason) => (
            <div className="reason" key={reason.title}>
              <ReasonIcon title={reason.title} />
              <h3>{reason.title}</h3>
              <p>{reason.text}</p>
            </div>
          ))}
        </div>
      </article>
    </section>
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

  function handleArtPointerMove(event) {
    if (
      event.pointerType === "touch" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    event.currentTarget.style.setProperty("--art-rx", `${(-y * 10).toFixed(2)}deg`);
    event.currentTarget.style.setProperty("--art-ry", `${(x * 12).toFixed(2)}deg`);
  }

  function handleArtPointerLeave(event) {
    event.currentTarget.style.setProperty("--art-rx", "5deg");
    event.currentTarget.style.setProperty("--art-ry", "-7deg");
  }

  const loadScene = isNearViewport && motionAllowed;

  return (
    <div
      ref={artworkRef}
      className="feature-art feature-art--innovation"
      aria-hidden="true"
      onPointerMove={handleArtPointerMove}
      onPointerLeave={handleArtPointerLeave}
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
    <section className="client-values-band" data-reveal>
      <div className="ambient-aura ambient-aura--values" aria-hidden="true">
        <span className="ambient-aura__orb ambient-aura__orb--one" />
        <span className="ambient-aura__orb ambient-aura__orb--two" />
      </div>
      <div className="client-values section-wrap">
        <div className="client-values__heading">
          <p className="client-values__eyebrow">The Net Working Sansar approach</p>
          <h2>What clients value</h2>
          <p>Our principles for making digital projects clearer, more collaborative, and ready for what’s next.</p>
        </div>
        <div className="client-values__grid">
          {clientValues.map((value, index) => (
            <TiltCard
              className="client-values__card"
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` }}
              key={value.step}
            >
              <div className={`client-values__illustration client-values__illustration--${value.illustration}`} aria-hidden="true">
                <ClientValueIllustration type={value.illustration} />
              </div>
              <p className="client-values__step">{value.step}</p>
              <h3>{value.title}</h3>
              <p className="client-values__description">{value.text}</p>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
}

function ClientFeedback() {
  return (
    <section className="client-feedback-band" data-reveal>
      <div className="client-feedback section-wrap">
        <div className="client-feedback__heading">
          <p className="client-feedback__eyebrow">Client testimonials</p>
          <h2>Feedback from our clients</h2>
          <p>A few words from the people behind our long-term client partnerships.</p>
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
    <section className="contact-band" data-reveal>
      <div className="ambient-aura ambient-aura--contact" aria-hidden="true">
        <span className="ambient-aura__orb ambient-aura__orb--one" />
        <span className="ambient-aura__orb ambient-aura__orb--two" />
      </div>
      <div className="contact section-wrap">
        <div className="contact__map" data-reveal="left" role="img" aria-label="Map showing the Net Working Sansar office in Gaindakot-2, Nawalparasi, near Namuna Boarding School">
          <div className="map-road map-road--one" />
          <div className="map-road map-road--two" />
          <div className="map-road map-road--three" />
          <div className="map-water" />
          <span className="map-radar" aria-hidden="true" />
          <span className="map-pin">●</span>
          <span className="map-label">Gaindakot-2, Nawalparasi, near Namuna Boarding School</span>
        </div>
        <div className="contact-card" data-reveal="right">
          <p className="section-eyebrow section-eyebrow--light">Let’s Build Together</p>
          <h2>Drop Us a Message and Let’s Collaborate</h2>
          <p>Discover how we’ve helped businesses succeed with tailored tech solutions.</p>
          <form onSubmit={handleSubmit}>
            <label>
              Full Name
              <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
            </label>
            <label>
              Email
              <input name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
            </label>
            <label>
              Message
              <textarea name="message" rows="4" placeholder="Tell us about your project, timeline, or goals..." required />
            </label>
            <button className="button button--accent" type="submit">Send Message <ArrowIcon /></button>
            {submitted && <p className="form-message" role="status">Thanks for reaching out. We’ll be in touch.</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer-wrap" data-reveal>
      <div className="footer-ribbon">
        <div className="footer-ribbon__inner section-wrap">
          <div className="footer-ribbon__brand">
            <a href="/" aria-label="Net Working Sansar home">
              <img src={logo} width="4161" height="746" alt="Net Working Sansar" loading="lazy" decoding="async" />
            </a>
            <p>With a commitment to excellence, we deliver resilient software, AI, and cloud solutions engineered to last.</p>
          </div>
          <div className="footer-ribbon__cta">
            <span>Ready to launch your next digital initiative?</span>
            <a className="button button--accent" href="/contact/">Start a Conversation <ArrowIcon /></a>
          </div>
        </div>
      </div>
      <div className="site-footer">
        <div className="site-footer__about">
          <h2>Connect</h2>
          <p>Follow our updates on Facebook or reach out directly to discuss custom web, mobile, AI, or cloud projects.</p>
          <div className="social-links social-links--footer" aria-label="Social media">
            <a
              className="social-facebook-link"
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow Net Working Sansar on Facebook"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.5v3.2h2.7V21h3.3Z" />
              </svg>
              <span>Follow on Facebook</span>
            </a>
          </div>
        </div>
        <div className="site-footer__column">
          <h2>Links</h2>
          <a href="/about/">About Us</a>
          <a href="/products/">Products</a>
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
        <p className="site-footer__copyright">© 2026 Net Working Sansar. All Rights Reserved.</p>
      </div>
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
      <FeaturedProduct />
      <FeatureSections />
      <ClientValues />
      <ClientFeedback />
      <Contact />
    </>
  );
}

function FaqSection({ eyebrow = "Common Questions", title = "Frequently Asked Questions", items }) {
  return (
    <section className="faq-section section-wrap" data-reveal>
      <div className="faq-section__heading">
        <p className="section-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      <div className="faq-list">
        {items.map((item, index) => (
          <details className="faq-item" open={index === 0} key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function ProductsPage() {
  return (
    <>
      <PageIntro
        label="Products"
        title="Software products engineered by Net Working Sansar"
        description="Purpose-built platforms designed to streamline real business operations—starting with our flagship white-label Consultancy Management System."
      />
      <FeaturedProduct showAllModules />
      <section className="subpage-band section-wrap" data-reveal>
        <div className="section-title">
          <p className="section-eyebrow">Who It Serves</p>
          <h2>Designed for modern consultancy teams</h2>
          <p>Structured workflows that adapt smoothly from single-branch offices to growing multi-team operations.</p>
        </div>
        <div className="subpage-cards-3">
          {productAudiences.map((item) => (
            <article className="subpage-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <FaqSection
        eyebrow="Product Questions"
        title="Consultancy Project CMS FAQs"
        items={productFaqs}
      />
      <section className="section-wrap services-cta">
        <h2>Want Consultancy Project CMS tailored for your brand?</h2>
        <p>Get a white-label deployment configured for your roles, branches, and workflows.</p>
        <a className="button button--primary" href="/contact/">Talk to our product team <ArrowIcon /></a>
      </section>
    </>
  );
}

function AboutPage() {
  return (
    <>
      <PageIntro
        label="About Us"
        title="Technology shaped around your business"
        description="Net Working Sansar is a Nepal-based software engineering and IT partner building custom web applications, applied AI workflows, cloud platforms, and white-label software products."
      />
      <section className="subpage-story section-wrap" data-reveal>
        <div className="subpage-story__grid">
          <div>
            <p className="section-eyebrow">Who We Are</p>
            <h2>A focused engineering team rooted in Nepal, building for the long run</h2>
            <p>
              Based in Gaindakot, Nawalparasi, Net Working Sansar partners with consultancies, growing enterprises, and
              service businesses across Nepal and abroad to turn complex operational workflows into fast, dependable
              digital products.
            </p>
            <p>
              Alongside custom client engineering across full-stack web, mobile, UI/UX, AI, and cloud DevOps, we build
              our own specialized software—starting with{" "}
              <a className="inline-link" href="/products/">Consultancy Project CMS</a>, a white-label management
              workspace designed for education and immigration teams.
            </p>
            <div className="subpage-story__actions">
              <a className="button button--accent" href="/contact/">Start a Conversation <ArrowIcon /></a>
              <a className="button button--primary" href="/products/">Explore Our Product <ArrowIcon /></a>
            </div>
          </div>
          <div className="subpage-principles">
            {aboutPrinciples.map((item) => (
              <article className="subpage-principle" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-wrap related-services" data-reveal>
        <p className="section-eyebrow">Capabilities</p>
        <h2>Core services we deliver</h2>
        <div className="related-services__links">
          {services.map((item) => (
            <a href={item.href} key={item.href}>
              <span>
                <strong>{item.title}</strong>
                <small>{item.tag}</small>
              </span>
              <ArrowIcon />
            </a>
          ))}
        </div>
      </section>
      <section className="section-wrap services-cta" data-reveal>
        <h2>Looking for a dependable long-term tech partner?</h2>
        <p>Tell us what your team is building and let’s map out a clear, practical path forward.</p>
        <a className="button button--primary" href="/contact/">Talk to our team <ArrowIcon /></a>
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
      <section className="subpage-band section-wrap" data-reveal>
        <div className="section-title">
          <p className="section-eyebrow">How We Deliver</p>
          <h2>A clear, structured process from idea to production</h2>
          <p>Every engagement follows transparent milestones so your team stays informed at every step.</p>
        </div>
        <div className="subpage-cards-4">
          {deliveryProcess.map((step, index) => (
            <article className="subpage-card" key={step.phase}>
              <span className="subpage-card__step">Step {index + 1}</span>
              <h3>{step.phase}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
      </section>
      <FaqSection
        eyebrow="Working With Us"
        title="IT Services FAQs"
        items={servicesPageFaqs}
      />
      <section className="section-wrap services-cta">
        <h2>Have a project in mind—or looking for our ready-to-launch CMS?</h2>
        <p>
          Discuss a custom build with our engineers or explore{" "}
          <a className="inline-link inline-link--light" href="/products/">Consultancy Project CMS</a>.
        </p>
        <a className="button button--primary" href="/contact/">Talk to our team <ArrowIcon /></a>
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
        <div className="service-detail__aside" data-reveal="left">
          <div className="service-detail__icon"><ServiceIcon kind={service.icon} /></div>
          <div className="service-detail__stack">
            <h3>Core Technologies &amp; Focus</h3>
            <div className="stack-chips">
              {service.stack.map((tech) => <span key={tech}>{tech}</span>)}
            </div>
          </div>
        </div>
        <div className="service-detail__content" data-reveal="right">
          <p className="section-eyebrow">{service.tag} · Net Working Sansar</p>
          <h2>{service.title} built for real business outcomes</h2>
          <p>{service.intro}</p>
          <p>{service.overview}</p>
          <h3>Key Deliverables</h3>
          <ul>
            {service.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
          <a className="button button--accent" href="/contact/">Discuss your project <ArrowIcon /></a>
        </div>
      </article>
      <section className="subpage-band section-wrap" data-reveal>
        <div className="section-title">
          <p className="section-eyebrow">Where It Helps Most</p>
          <h2>Practical {service.title.toLowerCase()} use cases</h2>
        </div>
        <div className="subpage-cards-3">
          {service.useCases.map((item) => (
            <article className="subpage-card" key={item.title}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <FaqSection
        eyebrow={`${service.title} FAQs`}
        title={`Common questions about ${service.title}`}
        items={service.faqs}
      />
      <section className="section-wrap related-services">
        <h2>Explore our other services</h2>
        <div className="related-services__links">
          {services.filter((item) => item.href !== service.href).map((item) => (
            <a href={item.href} key={item.href}>
              <span>
                <strong>{item.title}</strong>
                <small>{item.tag}</small>
              </span>
              <ArrowIcon />
            </a>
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
        description="Get in touch with Net Working Sansar in Gaindakot, Nawalparasi to discuss custom web, mobile, AI, cloud, or Consultancy Project CMS deployments."
      />
      <section className="contact-channels section-wrap" data-reveal>
        <article className="subpage-card">
          <p className="section-eyebrow">Phone</p>
          <h3>Call Our Team Directly</h3>
          <p>
            <a className="inline-link" href="tel:+9779845150490">+977 984 515 0490</a>
            <br />
            <a className="inline-link" href="tel:+9779849102823">+977 984 910 2823</a>
          </p>
        </article>
        <article className="subpage-card">
          <p className="section-eyebrow">Email</p>
          <h3>Send Project Requirements</h3>
          <p>
            <a className="inline-link" href="mailto:sansarnetworking@gmail.com">sansarnetworking@gmail.com</a>
            <br />
            We respond with practical next steps and scheduling options.
          </p>
        </article>
        <article className="subpage-card">
          <p className="section-eyebrow">Office &amp; Social</p>
          <h3>Gaindakot-2, Nawalparasi, Nepal</h3>
          <p>
            Near Namuna Boarding School · Serving Nepal &amp; international clients.{" "}
            <a
              className="inline-link"
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Follow on Facebook ↗
            </a>
          </p>
        </article>
      </section>
      <Contact />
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
    case "products":
      return <ProductsPage />;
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
  const [currentPath, setCurrentPath] = useState(() => normalizePath(path));

  useEffect(() => {
    const syncPath = () => setCurrentPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", syncPath);

    const handleLinkClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const anchor = event.target.closest("a[href]");
      if (!anchor || anchor.target === "_blank" || anchor.hasAttribute("download")) return;
      const href = anchor.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(anchor.href, window.location.origin);
      if (url.origin !== window.location.origin) return;

      const nextPath = normalizePath(url.pathname);
      if (!routes[nextPath]) return;

      event.preventDefault();
      if (nextPath !== normalizePath(window.location.pathname)) {
        window.history.pushState({}, "", nextPath);
        setCurrentPath(nextPath);
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };

    document.addEventListener("click", handleLinkClick);
    return () => {
      window.removeEventListener("popstate", syncPath);
      document.removeEventListener("click", handleLinkClick);
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  const route = routes[currentPath];
  const metadata = route ?? {
    title: "Page Not Found | Net Working Sansar",
    description: "The requested Net Working Sansar page could not be found.",
  };

  return (
    <>
      <PageMeta metadata={metadata} currentPath={currentPath} isIndexable={Boolean(route)} />
      <RevealAnimations routeKey={currentPath} />
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header currentPath={currentPath} />
      <main id="main-content" key={currentPath} className="page-shell">
        <RouteContent route={route ?? { page: "not-found" }} />
      </main>
      <Footer />
    </>
  );
}
