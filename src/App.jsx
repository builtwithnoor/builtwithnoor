import React, { useState, useEffect, useRef, useMemo } from 'react';
import { 
  ArrowUpRight, ArrowRight, ArrowLeft, Check, Calendar, 
  Menu, X, ExternalLink, CheckCircle2, AlertCircle, 
  Send, Mail
} from 'lucide-react';

// ============================================================================
// DESIGN TOKENS & CENTRALIZED CONFIGURATION
// ============================================================================
const CONFIG = {
  brandName: "BUILT WITH NOOR",
  tagline: "DESIGNED WITH PURPOSE. BUILT TO PERFORM.",
  calBookingUrl: "https://cal.com/buildwithnoor/book-a-meeting",
  contactEmail: "builtwithnoor@gmail.com",
  whatsappUrl: "https://wa.me/message",
  colors: {
    bgPrimary: "#080808",
    bgSecondary: "#101010",
    bgCard: "#171717",
    textPrimary: "#F5F3EF",
    textSecondary: "#A09D98",
    accent: "#C6A77D",
    border: "rgba(255,255,255,0.12)"
  }
};

// ============================================================================
// INITIAL CONTENT & CONFIGURABLE PRICING RULES (ADMIN EDITABLE)
// ============================================================================
const INITIAL_SERVICES = [
  {
    id: "website-design",
    number: "01",
    title: "Website Design",
    shortDesc: "Premium interface design, user experience, responsive layouts, and visual direction.",
    fullDesc: "We craft bespoke digital flagships rooted in editorial precision, clear brand positioning, and conversion psychology. Every layout is engineered to build immediate credibility and guide visitors effortlessly toward action.",
    benefits: [
      "Distinctive visual identity that separates your business from generic competitors",
      "Conversion-focused information architecture and intentional user journeys",
      "Responsive precision across mobile, tablet, and ultra-wide displays",
      "Comprehensive Figma design system with reusable tokens and components"
    ],
    process: [
      { step: "Discovery & Brand Alignment", detail: "Auditing positioning, audience psychology, and business objectives." },
      { step: "Wireframing & Architecture", detail: "Structuring page hierarchies and conversion pathways before visual styling." },
      { step: "Editorial Visual Direction", detail: "Establishing typography, color harmony, motion language, and key layouts." },
      { step: "Design System Handoff", detail: "Delivering production-ready component libraries and interactive prototypes." }
    ],
    faqs: [
      { q: "Do you use pre-made templates?", a: "Never. Every interface is designed from the ground up specifically around your brand positioning and business goals." },
      { q: "What deliverables are included?", a: "Full responsive Figma design files, typography and color systems, interactive prototypes, and asset specifications." }
    ],
    baseEstimate: 2800
  },
  {
    id: "website-development",
    number: "02",
    title: "Website Development",
    shortDesc: "Modern, responsive, performance-focused websites engineered with clean architecture.",
    fullDesc: "We build fast, resilient, and scalable web applications using modern frameworks like Next.js, React, and TypeScript. Every line of code is written for Core Web Vitals performance, technical SEO, and long-term maintainability.",
    benefits: [
      "Sub-second page transitions and optimized Core Web Vitals performance",
      "Semantic HTML5, structured metadata, and search-engine-ready architecture",
      "Fluid, hardware-accelerated GSAP animations that respect reduced-motion preferences",
      "Headless CMS integration so your team can update content without touching code"
    ],
    process: [
      { step: "Technical Architecture", detail: "Selecting the optimal stack, CMS schema, and deployment pipeline." },
      { step: "Frontend Engineering", detail: "Translating designs into pixel-accurate, accessible React components." },
      { step: "Motion & Micro-interactions", detail: "Implementing purposeful scroll reveals and tactile interactive feedback." },
      { step: "QA, SEO & Launch", detail: "Cross-device testing, Lighthouse optimization, and zero-downtime deployment." }
    ],
    faqs: [
      { q: "Which technologies do you specialize in?", a: "Next.js, React, TypeScript, Tailwind CSS, GSAP, Three.js, and Supabase for full-stack functionality." },
      { q: "Will I be able to edit text and images myself?", a: "Yes. We integrate intuitive content management workflows tailored to your exact content structure." }
    ],
    baseEstimate: 3500
  },
  {
    id: "ecommerce-development",
    number: "03",
    title: "E-Commerce Development",
    shortDesc: "Online stores, product pages, shopping experiences, cart functionality, and checkout optimization.",
    fullDesc: "High-converting digital storefronts designed to showcase products with editorial clarity while removing friction from discovery to checkout. Built for speed, trust, and seamless inventory management.",
    benefits: [
      "Bespoke product storytelling pages that elevate perceived brand value",
      "Frictionless slide-over cart, streamlined checkout, and secure payment gateways",
      "Mobile-first shopping experience built for on-the-go buyers",
      "Scalable catalog filtering, variant management, and order tracking"
    ],
    process: [
      { step: "Catalog & Storefront Strategy", detail: "Mapping product taxonomy, collections, and merchandising priorities." },
      { step: "High-Converting UX Design", detail: "Designing product detail pages and friction-free cart interactions." },
      { step: "Storefront & Payment Integration", detail: "Connecting secure checkout, shipping rules, and inventory systems." },
      { step: "Checkout & Speed Optimization", detail: "End-to-end transaction testing and mobile performance tuning." }
    ],
    faqs: [
      { q: "Which payment providers can you integrate?", a: "We integrate Stripe, Shopify Storefront API, and regional payment gateways depending on your market." },
      { q: "Can you migrate our existing product catalog?", a: "Yes, we handle structured product, variant, and collection migrations carefully." }
    ],
    baseEstimate: 5200
  },
  {
    id: "ui-ux-design",
    number: "04",
    title: "UI/UX Design",
    shortDesc: "User research, wireframes, interaction design, prototypes, and interface systems.",
    fullDesc: "Human-centered product and interface design that transforms complex workflows into intuitive, effortless experiences. Ideal for SaaS platforms, client portals, and digital products.",
    benefits: [
      "Reduced user friction and higher task completion across key workflows",
      "Interactive clickable prototypes to validate concepts before engineering",
      "Scalable component systems ensuring visual consistency as your product grows",
      "WCAG-conscious contrast, legibility, and keyboard accessibility"
    ],
    process: [
      { step: "User Flow & Audit", detail: "Identifying friction points and mapping end-to-end user journeys." },
      { step: "Low-Fidelity Wireframing", detail: "Rapid structural exploration of layouts and interactive states." },
      { step: "High-Fidelity UI System", detail: "Applying refined typography, spacing tokens, and visual polish." },
      { step: "Interactive Prototyping", detail: "Delivering testable prototypes and developer-ready specifications." }
    ],
    faqs: [
      { q: "Can you work alongside our internal engineering team?", a: "Yes. We provide clean Figma specs, component states, and direct design-to-dev collaboration." },
      { q: "Do you redesign existing web applications?", a: "Yes, we regularly modernize SaaS dashboards and customer portals for clarity and usability." }
    ],
    baseEstimate: 3000
  },
  {
    id: "website-redesign",
    number: "05",
    title: "Website Redesign",
    shortDesc: "Transform outdated websites into modern, authoritative digital experiences.",
    fullDesc: "When your business has outgrown its current website, a strategic redesign realigns your digital presence with your true market caliber—preserving SEO equity while elevating design and conversion.",
    benefits: [
      "Immediate elevation of brand perception and visitor trust",
      "Modernized mobile experience and faster load speeds",
      "SEO-safe URL mapping and metadata preservation during transition",
      "Clearer messaging and stronger lead-capture pathways"
    ],
    process: [
      { step: "Diagnostic & SEO Audit", detail: "Reviewing current pages, bottlenecks, and search equity to protect." },
      { step: "Messaging & Structure Overhaul", detail: "Refining how your value proposition is presented to visitors." },
      { step: "Modern Design & Build", detail: "Designing and engineering a fast, contemporary replacement." },
      { step: "Safe Migration & Redirects", detail: "Deploying with 301 redirect maps and post-launch verification." }
    ],
    faqs: [
      { q: "Will a redesign hurt our existing Google search visibility?", a: "We implement strict URL preservation and 301 redirect mapping alongside improved semantic HTML and performance." },
      { q: "How long does a typical redesign take?", a: "Most studio redesigns span 3 to 6 weeks depending on page count and custom functionality." }
    ],
    baseEstimate: 3400
  },
  {
    id: "website-maintenance",
    number: "06",
    title: "Website Maintenance",
    shortDesc: "Ongoing updates, technical support, backups, performance monitoring, and improvements.",
    fullDesc: "A great website is a living business asset. Our proactive care plans keep your platform secure, fast, backed up, and continuously evolving alongside your business.",
    benefits: [
      "Proactive dependency, framework, and security updates",
      "Automated off-site backups and uptime monitoring",
      "Priority content updates, new landing sections, and technical support",
      "Continuous Core Web Vitals and performance health checks"
    ],
    process: [
      { step: "Onboarding & Baseline Audit", detail: "Full security, backup, and performance check of your codebase." },
      { step: "Automated Monitoring Setup", detail: "Configuring uptime alerts, scheduled backups, and error tracking." },
      { step: "Monthly Care Cycle", detail: "Applying updates, running health checks, and executing requested changes." },
      { step: "Quarterly Growth Review", detail: "Recommending UX and conversion refinements based on usage." }
    ],
    faqs: [
      { q: "Can you maintain a website built by another developer?", a: "Yes, after an initial code and infrastructure audit to ensure compatibility." },
      { q: "Are maintenance plans locked into long contracts?", a: "No. Plans are billed monthly and can be upgraded, downgraded, or paused with 14 days' notice." }
    ],
    baseEstimate: 450
  }
];

const INITIAL_PORTFOLIO = [
  {
    id: "dairy-pro",
    title: "DAIRY PRO",
    category: "Brand Experience & Web Platform",
    liveUrl: "https://dairy-pro-1.netlify.app/",
    year: "2025",
    projectNature: "Concept & Showcase Web Platform",
    summary: "A modern agricultural and dairy enterprise web experience combining clean product storytelling, supply-chain transparency, and responsive editorial layout.",
    overview: "Dairy Pro was crafted to demonstrate how modern agricultural and food-production brands can communicate purity, scale, and operational reliability through refined digital design.",
    requirements: "Present product lines clearly, highlight quality assurance standards, and provide an intuitive browsing experience across desktop and mobile devices.",
    designDirection: "Clean visual hierarchy with generous negative space, crisp typography, structured product showcases, and natural visual warmth.",
    developmentApproach: "Built with semantic responsive layouts, smooth scroll transitions, optimized asset delivery, and accessible navigation patterns.",
    implementation: "Delivered a fast, responsive multi-section showcase deployed on Netlify with clear product categorization and direct inquiry pathways.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Architecture", "Netlify"],
    palette: ["#1A241B", "#C6A77D", "#F5F3EF"],
    accentVisual: "dairy"
  },
  {
    id: "vivid",
    title: "VIVID",
    category: "Creative Digital Experience",
    liveUrl: "https://vivid-prev.netlify.app/",
    year: "2025",
    projectNature: "Interactive Visual Showcase",
    summary: "A bold, high-contrast digital showcase focused on expressive typography, fluid motion choreography, and immersive visual presentation.",
    overview: "Vivid explores modern interactive art direction—balancing oversized editorial statements with smooth visual pacing and responsive grid structures.",
    requirements: "Create an unforgettable first impression using dynamic visual composition while preserving fast load times and intuitive navigation.",
    designDirection: "Dark cinematic contrast paired with sharp typographic rhythm, asymmetric section pacing, and deliberate negative space.",
    developmentApproach: "Engineered with hardware-accelerated transitions, modular UI sections, and adaptive viewport scaling for seamless mobile and desktop rendering.",
    implementation: "Launched as an interactive preview build demonstrating expressive layout choreography and modern frontend polish.",
    technologies: ["Modern Frontend", "Motion Choreography", "Responsive Grid", "Netlify"],
    palette: ["#0D0D10", "#C6A77D", "#E5E2DC"],
    accentVisual: "vivid"
  },
  {
    id: "mm-book-palace",
    title: "MM BOOK PALACE",
    category: "E-Commerce & Online Bookstore",
    liveUrl: "https://mmbookpalace.com/",
    year: "2025",
    projectNature: "Live Commercial E-Commerce Platform",
    summary: "A dedicated online bookstore platform built to help readers discover, browse, and purchase titles across diverse categories with clarity and ease.",
    overview: "MM Book Palace required an organized, trustworthy online storefront capable of presenting a broad catalog of books in a clean, approachable shopping environment.",
    requirements: "Intuitive category discovery, clear book presentation, responsive mobile browsing, and a straightforward ordering flow for readers.",
    designDirection: "Structured catalog grids with clear cover visibility, legible pricing, and distraction-free navigation tailored for book buyers.",
    developmentApproach: "Focused on fast catalog browsing, structured product pages, mobile responsiveness, and reliable production hosting.",
    implementation: "Live production storefront serving book buyers online with structured category browsing and streamlined purchasing.",
    technologies: ["E-Commerce Architecture", "Catalog UX", "Responsive UI", "SEO Structure"],
    palette: ["#191614", "#C6A77D", "#F5F3EF"],
    accentVisual: "books"
  }
];

const INITIAL_PRICING_CONFIG = {
  currency: "$",
  businessMultipliers: {
    "Personal brand": 0.9,
    "Small business": 1.0,
    "Corporate business": 1.35,
    "Online store": 1.25,
    "Other": 1.0
  },
  projectBasePrices: {
    "New website": 2500,
    "Website redesign": 2800,
    "E-commerce website": 4200,
    "Landing page": 1400,
    "Custom web application": 5500
  },
  pageMultipliers: {
    "1–3": 1.0,
    "4–6": 1.25,
    "7–10": 1.55,
    "10+": 1.9
  },
  featurePrices: {
    "Contact forms": 150,
    "Booking integration": 300,
    "Payment integration": 650,
    "Product catalog": 750,
    "Customer accounts": 900,
    "Blog": 350,
    "Custom animations": 600,
    "CMS": 550,
    "Advanced functionality": 1200
  },
  rangeSpread: 0.18 // +/- 18% range
};

const INITIAL_MAINTENANCE_PACKAGES = [
  {
    id: "basic",
    name: "BASIC",
    subtitle: "Essential Care & Security",
    price: 290,
    billing: "/ month",
    description: "Reliable foundational care to keep your website secure, backed up, and online.",
    included: [
      "Weekly automated cloud backups",
      "Core dependency & security patches",
      "24/7 uptime & SSL monitoring",
      "Up to 1 hour of minor content edits/mo",
      "Monthly health & security summary"
    ],
    excluded: [
      "New page design or custom features",
      "E-commerce catalog management",
      "Priority same-day turnaround"
    ]
  },
  {
    id: "growth",
    name: "GROWTH",
    subtitle: "Continuous Optimization & Updates",
    price: 590,
    billing: "/ month",
    featured: true,
    description: "Designed for active businesses that regularly publish updates and refine conversions.",
    included: [
      "Daily automated cloud backups",
      "Proactive framework, plugin & security updates",
      "Core Web Vitals & speed monitoring",
      "Up to 4 hours of content & UI updates/mo",
      "Technical SEO health & broken link checks",
      "Priority email & WhatsApp support"
    ],
    excluded: [
      "Full website redesigns",
      "Custom backend application builds"
    ]
  },
  {
    id: "premium",
    name: "PREMIUM",
    subtitle: "Dedicated Technical & Design Partner",
    price: 1150,
    billing: "/ month",
    description: "Comprehensive technical stewardship, continuous CRO improvements, and priority execution.",
    included: [
      "Real-time backup & staging environment",
      "Up to 10 hours of design & dev improvements/mo",
      "Monthly conversion & UX optimization review",
      "E-commerce checkout & payment monitoring",
      "Same-business-day priority response",
      "Quarterly strategy & roadmap call"
    ],
    excluded: [
      "Third-party software license fees"
    ]
  }
];


// ============================================================================
// THREE.JS INTERACTIVE ARCHITECTURAL MONOLITH (HERO CENTERPIECE)
// ============================================================================
const HeroThreeCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let renderer, scene, camera, group, wireframeMesh, coreMesh, ringMesh, particles;
    let mouseX = 0, mouseY = 0;
    let targetX = 0, targetY = 0;

    const initThree = () => {
      const THREE = window.THREE;
      if (!THREE || !container) return;

      const width = container.clientWidth || 500;
      const height = container.clientHeight || 500;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.z = 6.2;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      group = new THREE.Group();
      scene.add(group);

      // Lighting - Warm Champagne Gold & Crisp Studio Rim Light
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
      scene.add(ambientLight);

      const goldLight = new THREE.PointLight(0xC6A77D, 2.4, 20);
      goldLight.position.set(4, 3, 4);
      scene.add(goldLight);

      const coolRim = new THREE.PointLight(0xF5F3EF, 1.1, 20);
      coolRim.position.set(-4, -3, 3);
      scene.add(coolRim);

      // Core Architectural Sculpted Icosahedron
      const coreGeo = new THREE.IcosahedronGeometry(1.45, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x141414,
        metalness: 0.85,
        roughness: 0.22,
        flatShading: true
      });
      coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);

      // Outer Precision Champagne Gold Wireframe Lattice
      const wireGeo = new THREE.IcosahedronGeometry(1.78, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xC6A77D,
        wireframe: true,
        transparent: true,
        opacity: 0.38
      });
      wireframeMesh = new THREE.Mesh(wireGeo, wireMat);
      group.add(wireframeMesh);

      // Orbital Precision Ring
      const ringGeo = new THREE.TorusGeometry(2.35, 0.012, 16, 120);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xC6A77D,
        transparent: true,
        opacity: 0.45
      });
      ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2.6;
      ringMesh.rotation.y = Math.PI / 6;
      group.add(ringMesh);

      // Subtle Dust Motes
      const particleCount = 65;
      const posArray = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 7.5;
      }
      const partGeo = new THREE.BufferGeometry();
      partGeo.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
      const partMat = new THREE.PointsMaterial({
        size: 0.028,
        color: 0xC6A77D,
        transparent: true,
        opacity: 0.55
      });
      particles = new THREE.Points(partGeo, partMat);
      scene.add(particles);

      const handleMouseMove = (e) => {
        const rect = container.getBoundingClientRect();
        mouseX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        mouseY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      };

      const handleResize = () => {
        if (!container || !renderer || !camera) return;
        const w = container.clientWidth;
        const h = container.clientHeight;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      };

      window.addEventListener('mousemove', handleMouseMove, { passive: true });
      window.addEventListener('resize', handleResize);

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if (!prefersReducedMotion) {
          coreMesh.rotation.y += 0.0025;
          coreMesh.rotation.x += 0.0012;
          wireframeMesh.rotation.y -= 0.0018;
          wireframeMesh.rotation.z += 0.001;
          ringMesh.rotation.z += 0.002;
          particles.rotation.y += 0.0006;

          targetX += (mouseX * 0.45 - targetX) * 0.05;
          targetY += (-mouseY * 0.45 - targetY) * 0.05;
          group.rotation.y = targetX;
          group.rotation.x = targetY;
        }
        renderer.render(scene, camera);
      };

      animate();

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        cancelAnimationFrame(animationFrameId);
        if (renderer) renderer.dispose();
      };
    };

    let cleanupFn;
    if (window.THREE) {
      cleanupFn = initThree();
    } else {
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
      script.async = true;
      script.onload = () => {
        cleanupFn = initThree();
      };
      document.head.appendChild(script);
    }

    return () => {
      if (cleanupFn) cleanupFn();
      if (animationFrameId) cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="w-full h-[340px] sm:h-[440px] lg:h-[540px] relative flex items-center justify-center select-none"
      aria-label="Interactive 3D architectural geometric sculpture"
    />
  );
};

// ============================================================================
// MAGNETIC BUTTON COMPONENT
// ============================================================================
const MagneticButton = ({ children, onClick, variant = "primary", className = "", type = "button", href, target, rel }) => {
  const btnRef = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = btnRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left - rect.width / 2) * 0.22;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
    setOffset({ x, y });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const baseStyles = "inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase transition-all duration-300 rounded-full cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A77D]";
  
  const variants = {
    primary: "bg-[#C6A77D] text-[#080808] hover:bg-[#d6ba93] font-semibold shadow-[0_0_30px_rgba(198,167,125,0.2)]",
    secondary: "bg-transparent text-[#F5F3EF] border border-white/20 hover:border-[#C6A77D] hover:text-[#C6A77D]",
    subtle: "bg-[#171717] text-[#F5F3EF] border border-white/10 hover:border-[#C6A77D]/60 hover:bg-[#1f1f1f]"
  };

  const style = {
    transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`
  };

  if (href) {
    return (
      <a
        ref={btnRef}
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      ref={btnRef}
      type={type}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={style}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

// ============================================================================
// CUSTOM ARCHITECTURAL PORTFOLIO ARTWORK (BESPOKE SVG & EDITORIAL MOCKUPS)
// ============================================================================
const ProjectVisualFrame = ({ project, compact = false }) => {
  return (
    <div className={`relative w-full ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'} bg-[#101010] border border-white/10 overflow-hidden group rounded-xl`}>
      {/* Subtle Architectural Grid Backdrop */}
      <div 
        className="absolute inset-0 opacity-20 transition-transform duration-700 group-hover:scale-105"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />

      {/* Simulated Browser Window Frame */}
      <div className="absolute inset-4 sm:inset-8 bg-[#080808] border border-white/15 rounded-lg shadow-2xl flex flex-col overflow-hidden transition-transform duration-700 ease-out group-hover:-translate-y-1">
        {/* Top Browser Bar */}
        <div className="h-8 sm:h-9 px-4 border-b border-white/10 flex items-center justify-between bg-[#121212]">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#C6A77D]/60" />
          </div>
          <div className="text-[10px] sm:text-xs font-mono text-[#A09D98] truncate max-w-[200px] sm:max-w-xs">
            {project.liveUrl.replace('https://', '')}
          </div>
          <span className="text-[10px] uppercase tracking-widest text-[#C6A77D] hidden sm:inline">
            {project.year}
          </span>
        </div>

        {/* Custom Art-Directed Preview Content per Project */}
        <div className="flex-1 p-5 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div 
            className="absolute -right-16 -bottom-16 w-64 h-64 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ backgroundColor: '#C6A77D' }}
          />
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#C6A77D] mb-2">
                {project.category}
              </span>
              <h4 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#F5F3EF] tracking-tight">
                {project.title}
              </h4>
            </div>
            <span className="px-2.5 py-1 text-[10px] uppercase tracking-wider border border-white/15 rounded-full text-[#A09D98] bg-[#141414]">
              {project.projectNature}
            </span>
          </div>

          {/* Architectural Wireframe Layout Elements */}
          <div className="grid grid-cols-12 gap-3 sm:gap-4 mt-6 items-end">
            <div className="col-span-7 space-y-2.5">
              <div className="h-2 w-24 bg-[#C6A77D]/60 rounded-full" />
              <div className="h-3 w-full bg-white/10 rounded" />
              <div className="h-3 w-4/5 bg-white/10 rounded" />
              <div className="pt-2 flex gap-2">
                {project.technologies.slice(0, 3).map((tech, idx) => (
                  <span key={idx} className="text-[10px] px-2 py-0.5 bg-white/5 border border-white/10 rounded text-[#A09D98]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="col-span-5 h-20 sm:h-28 rounded-md border border-white/10 bg-gradient-to-br from-[#171717] to-[#0c0c0c] p-3 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="w-6 h-1.5 bg-[#C6A77D] rounded-full" />
                <ArrowUpRight className="w-3.5 h-3.5 text-[#C6A77D]" />
              </div>
              <div className="text-[10px] font-mono text-[#A09D98] uppercase tracking-wider">
                Live Preview Available
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Navigation & Routing State
  const [route, setRoute] = useState({ page: 'home', param: null });
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  // Studio Dynamic Content State
  const services = INITIAL_SERVICES;
  const portfolio = INITIAL_PORTFOLIO;
  const pricingConfig = INITIAL_PRICING_CONFIG;
  const maintenancePackages = INITIAL_MAINTENANCE_PACKAGES;
  const testimonials = []; // Strictly empty by default: never fabricate testimonials

  // CRM / Inquiry state (used by contact & configurator forms)
  const [inquiries, setInquiries] = useState([
    {
      id: "INQ-1041",
      createdAt: "2026-12-02",
      fullName: "Tariq Al-Mansoor",
      email: "tariq@almansoorventures.example",
      businessName: "Al-Mansoor Logistics",
      projectType: "Corporate Website Redesign",
      estimatedBudget: "$4,200 – $5,800",
      timeline: "6–8 Weeks",
      description: "Looking to modernize our corporate web presence with clearer service architecture and client inquiry workflows.",
      status: "Meeting scheduled",
      notes: "Discovery call scheduled via Cal.com. Focus on performance and bilingual readiness.",
      source: "Project Configurator"
    }
  ]);


  // Toast Helper
  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  // Navigate Helper
  const navigateTo = (page, param = null) => {
    setRoute({ page, param });
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll Listener for Sticky Transparent-to-Solid Header
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Load Google Fonts & GSAP Dynamically + Run Entrance Animations
  useEffect(() => {
    // Inject Editorial Typography (Cormorant Garamond + Manrope + JetBrains Mono)
    if (!document.getElementById('bwn-fonts')) {
      const link = document.createElement('link');
      link.id = 'bwn-fonts';
      link.rel = 'stylesheet';
      link.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&family=Manrope:wght@300;400;500;600;700&display=swap';
      document.head.appendChild(link);
    }

    // Load GSAP & ScrollTrigger
    const runGsap = () => {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      if (!gsap) return;
      if (ScrollTrigger) gsap.registerPlugin(ScrollTrigger);

      const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReducedMotion) return;

      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.gsap-hero-stagger',
          { y: 28, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', clearProps: 'transform' }
        );

        gsap.utils.toArray('.gsap-reveal').forEach((el) => {
          gsap.fromTo(
            el,
            { y: 32, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.85,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: el,
                start: 'top 86%',
                once: true
              }
            }
          );
        });
      });

      return () => ctx.revert();
    };

    let cleanupGsap;
    if (window.gsap && window.ScrollTrigger) {
      cleanupGsap = runGsap();
    } else {
      const s1 = document.createElement('script');
      s1.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js';
      s1.onload = () => {
        const s2 = document.createElement('script');
        s2.src = 'https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js';
        s2.onload = () => {
          cleanupGsap = runGsap();
        };
        document.head.appendChild(s2);
      };
      document.head.appendChild(s1);
    }

    return () => {
      if (cleanupGsap) cleanupGsap();
    };
  }, [route.page, route.param]);

  // Keyboard Escape handler for Mobile Menu
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && mobileMenuOpen) {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  // Add new inquiry helper
  const recordInquiry = (newInq) => {
    const entry = {
      id: `INQ-${Math.floor(1050 + Math.random() * 8900)}`,
      createdAt: new Date().toISOString().split('T')[0],
      status: "New",
      notes: "",
      ...newInq
    };
    setInquiries(prev => [entry, ...prev]);
    return entry;
  };

  // ==========================================================================
  // NAVIGATION HEADER
  // ==========================================================================
  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'Services', page: 'services' },
    { label: 'Work', page: 'work' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' }
  ];

  const isNavActive = (page) => {
    if (page === 'services' && (route.page === 'services' || route.page === 'service-detail' || route.page === 'maintenance')) return true;
    if (page === 'work' && (route.page === 'work' || route.page === 'case-study')) return true;
    return route.page === page;
  };

  return (
    <div 
      className="min-h-screen bg-[#080808] text-[#F5F3EF] selection:bg-[#C6A77D] selection:text-[#080808] overflow-x-hidden flex flex-col"
      style={{ fontFamily: "'Manrope', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Inline Utility Styles for Editorial Display Font */}
      <style>{`
        .font-editorial { font-family: 'Cormorant Garamond', Georgia, serif; }
        .font-mono-code { font-family: 'JetBrains Mono', monospace; }
        html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: reduce) {
          html { scroll-behavior: auto; }
          *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; }
        }
      `}</style>

      {/* Toast Notification Banner */}
      {toast && (
        <div 
          role="status" 
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 max-w-md bg-[#171717] border border-[#C6A77D]/50 text-[#F5F3EF] px-5 py-4 rounded-xl shadow-2xl flex items-start gap-3 animate-fade-in"
        >
          {toast.type === 'error' ? (
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          ) : (
            <CheckCircle2 className="w-5 h-5 text-[#C6A77D] shrink-0 mt-0.5" />
          )}
          <div className="text-sm leading-relaxed">{toast.message}</div>
          <button onClick={() => setToast(null)} className="text-[#A09D98] hover:text-white ml-2" aria-label="Dismiss notification">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* ====================================================================
          HEADER & NAVIGATION
      ==================================================================== */}
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          isScrolled || route.page !== 'home'
            ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/10 py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A77D] rounded"
          >
            <span className="text-sm sm:text-base font-semibold tracking-[0.24em] uppercase text-[#F5F3EF] group-hover:text-[#C6A77D] transition-colors">
              BUILT WITH NOOR
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
            {navLinks.map((item) => (
              <button
                key={item.page}
                onClick={() => navigateTo(item.page)}
                className={`relative text-xs uppercase tracking-[0.16em] py-1 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A77D] rounded ${
                  isNavActive(item.page)
                    ? 'text-[#C6A77D] font-medium'
                    : 'text-[#A09D98] hover:text-[#F5F3EF]'
                }`}
              >
                {item.label}
                {isNavActive(item.page) && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C6A77D]" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTAs & Portal Access */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => navigateTo('configurator')}
              className="text-xs uppercase tracking-[0.14em] text-[#A09D98] hover:text-[#F5F3EF] px-3 py-2 transition-colors"
            >
              Start a Project
            </button>
            <MagneticButton 
              onClick={() => navigateTo('book-a-call')} 
              variant="primary"
              className="!px-5 !py-2.5 !text-xs"
            >
              BOOK A CALL
            </MagneticButton>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            aria-expanded={mobileMenuOpen}
            aria-label="Open navigation menu"
            className="lg:hidden p-2.5 text-[#F5F3EF] hover:text-[#C6A77D] border border-white/15 rounded-lg"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Full-Screen Accessible Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div 
          role="dialog" 
          aria-modal="true" 
          aria-label="Mobile Navigation"
          className="fixed inset-0 z-50 bg-[#080808] flex flex-col justify-between p-6 sm:p-10 overflow-y-auto"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-5">
            <span className="text-sm font-semibold tracking-[0.24em] uppercase text-[#F5F3EF]">
              BUILT WITH NOOR
            </span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close navigation menu"
              className="p-2.5 text-[#F5F3EF] hover:text-[#C6A77D] border border-white/15 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="my-auto py-8 flex flex-col gap-5">
            {navLinks.map((item, idx) => (
              <button
                key={item.page}
                onClick={() => navigateTo(item.page)}
                className="flex items-baseline gap-4 text-left group py-1"
              >
                <span className="text-xs font-mono-code text-[#C6A77D]">0{idx + 1}</span>
                <span className={`font-editorial text-4xl sm:text-5xl transition-colors ${
                  isNavActive(item.page) ? 'text-[#C6A77D]' : 'text-[#F5F3EF] group-hover:text-[#C6A77D]'
                }`}>
                  {item.label}
                </span>
              </button>
            ))}
            <div className="border-t border-white/10 pt-5 mt-2 flex flex-wrap gap-4 text-xs uppercase tracking-[0.15em] text-[#A09D98]">
              <button onClick={() => navigateTo('maintenance')} className="hover:text-[#C6A77D]">Maintenance Plans</button>
            </div>
          </nav>

          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
            <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary" className="w-full justify-center">
              BOOK A CALL
            </MagneticButton>
            <MagneticButton onClick={() => navigateTo('configurator')} variant="secondary" className="w-full justify-center">
              START A PROJECT
            </MagneticButton>
          </div>
        </div>
      )}

      {/* ====================================================================
          MAIN ROUTE VIEWPORT
      ==================================================================== */}
      <main className="flex-1">
        {route.page === 'home' && (
          <HomeView 
            navigateTo={navigateTo}
            services={services}
            portfolio={portfolio}
            pricingConfig={pricingConfig}
            testimonials={testimonials}
            recordInquiry={recordInquiry}
            showToast={showToast}
          />
        )}

        {route.page === 'services' && (
          <ServicesOverviewView 
            services={services} 
            navigateTo={navigateTo} 
          />
        )}

        {route.page === 'service-detail' && (
          <ServiceDetailView 
            service={services.find(s => s.id === route.param) || services[0]}
            allServices={services}
            portfolio={portfolio}
            navigateTo={navigateTo}
          />
        )}

        {route.page === 'maintenance' && (
          <MaintenanceView 
            packages={maintenancePackages}
            navigateTo={navigateTo}
          />
        )}

        {route.page === 'work' && (
          <WorkOverviewView 
            portfolio={portfolio}
            navigateTo={navigateTo}
          />
        )}

        {route.page === 'case-study' && (
          <CaseStudyDetailView 
            project={portfolio.find(p => p.id === route.param) || portfolio[0]}
            portfolio={portfolio}
            navigateTo={navigateTo}
          />
        )}

        {route.page === 'about' && (
          <AboutView navigateTo={navigateTo} />
        )}

        {route.page === 'book-a-call' && (
          <BookACallView navigateTo={navigateTo} />
        )}

        {route.page === 'configurator' && (
          <ProjectConfiguratorView 
            pricingConfig={pricingConfig}
            recordInquiry={recordInquiry}
            showToast={showToast}
            navigateTo={navigateTo}
          />
        )}

        {route.page === 'contact' && (
          <ContactView 
            recordInquiry={recordInquiry}
            showToast={showToast}
            navigateTo={navigateTo}
          />
        )}


        {(route.page === 'privacy' || route.page === 'terms') && (
          <LegalView type={route.page} navigateTo={navigateTo} />
        )}
      </main>

      {/* ====================================================================
          OVERSIZED ARCHITECTURAL FOOTER
      ==================================================================== */}
      <footer className="bg-[#080808] border-t border-white/12 pt-20 pb-12 mt-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          {/* Top Statement & Primary Action */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pb-16 border-b border-white/10 items-end">
            <div className="lg:col-span-8">
              <p className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] mb-4">
                BUILT WITH NOOR
              </p>
              <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight text-[#F5F3EF]">
                DESIGNED WITH PURPOSE.
                <br />
                <span className="text-[#A09D98]">BUILT TO PERFORM.</span>
              </h2>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end gap-4">
              <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary">
                BOOK A DISCOVERY CALL
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton onClick={() => navigateTo('configurator')} variant="secondary">
                START A PROJECT
              </MagneticButton>
            </div>
          </div>

          {/* Footer Directory Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-10 py-14 border-b border-white/10 text-sm">
            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#A09D98] mb-5">Navigation</h3>
              <ul className="space-y-3">
                {[
                  { label: 'Home', page: 'home' },
                  { label: 'Services', page: 'services' },
                  { label: 'Work', page: 'work' },
                  { label: 'About', page: 'about' },
                  { label: 'Contact', page: 'contact' },
                  { label: 'Book a Call', page: 'book-a-call' }
                ].map(link => (
                  <li key={link.page}>
                    <button 
                      onClick={() => navigateTo(link.page)}
                      className="text-[#F5F3EF]/85 hover:text-[#C6A77D] transition-colors"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#A09D98] mb-5">Capabilities</h3>
              <ul className="space-y-3">
                {services.map(srv => (
                  <li key={srv.id}>
                    <button 
                      onClick={() => navigateTo(srv.id === 'website-maintenance' ? 'maintenance' : 'service-detail', srv.id)}
                      className="text-[#F5F3EF]/85 hover:text-[#C6A77D] transition-colors text-left"
                    >
                      {srv.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#A09D98] mb-5">Platform</h3>
              <ul className="space-y-3">
                <li>
                  <button onClick={() => navigateTo('configurator')} className="text-[#F5F3EF]/85 hover:text-[#C6A77D] transition-colors">
                    Project Configurator
                  </button>
                </li>
                <li>
                  <button onClick={() => navigateTo('maintenance')} className="text-[#F5F3EF]/85 hover:text-[#C6A77D] transition-colors">
                    Maintenance Care Plans
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#A09D98] mb-5">Direct Contact</h3>
              <ul className="space-y-3 text-[#F5F3EF]/85">
                <li>
                  <a 
                    href={CONFIG.calBookingUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#C6A77D] hover:underline"
                  >
                    Cal.com Scheduling <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </li>
                <li>
                  <a href={`mailto:${CONFIG.contactEmail}`} className="hover:text-[#C6A77D] transition-colors break-all">
                    {CONFIG.contactEmail}
                  </a>
                </li>
                <li className="pt-2 flex gap-4 text-xs uppercase tracking-wider text-[#A09D98]">
                  <button onClick={() => navigateTo('privacy')} className="hover:text-[#F5F3EF]">Privacy Policy</button>
                  <button onClick={() => navigateTo('terms')} className="hover:text-[#F5F3EF]">Terms of Service</button>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Legal & Dynamic Year */}
          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A09D98]">
            <p>© {new Date().getFullYear()} BUILT WITH NOOR. All rights reserved.</p>
            <p className="tracking-wider uppercase">Independent Web Design & Development Studio</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ============================================================================
// HOMEPAGE VIEW
// ============================================================================
function HomeView({ navigateTo, services, portfolio, pricingConfig, testimonials, recordInquiry, showToast }) {
  return (
    <div>
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex flex-col justify-between border-b border-white/10 overflow-hidden">
        {/* Subtle Radial Ambient Depth */}
        <div 
          className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[780px] h-[420px] rounded-full blur-[150px] opacity-[0.09] pointer-events-none"
          style={{ backgroundColor: '#C6A77D' }}
        />

        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full my-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            {/* Editorial Copy Column */}
            <div className="lg:col-span-7 space-y-8">
              {/* Availability Pill */}
              <div className="gsap-hero-stagger inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#121212] border border-white/12">
                <span className="w-2 h-2 rounded-full bg-[#C6A77D] animate-pulse" />
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#A09D98]">
                  Accepting New Studio Projects
                </span>
              </div>

              {/* Hero Headline */}
              <h1 className="gsap-hero-stagger font-editorial text-5xl sm:text-6xl lg:text-[74px] xl:text-[82px] leading-[0.95] tracking-[-0.02em] text-[#F5F3EF]">
                WE BUILD DIGITAL EXPERIENCES THAT MOVE BUSINESSES FORWARD.
              </h1>

              {/* Supporting Text */}
              <p className="gsap-hero-stagger text-base sm:text-lg lg:text-xl text-[#A09D98] max-w-xl leading-relaxed font-light">
                Strategy, design and development for businesses ready to stand out.
              </p>

              {/* Hero CTAs */}
              <div className="gsap-hero-stagger flex flex-wrap items-center gap-4 pt-2">
                <MagneticButton onClick={() => navigateTo('configurator')} variant="primary">
                  START A PROJECT
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton onClick={() => navigateTo('work')} variant="secondary">
                  EXPLORE OUR WORK
                </MagneticButton>
                <button
                  onClick={() => navigateTo('book-a-call')}
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#C6A77D] hover:text-[#F5F3EF] transition-colors"
                >
                  <Calendar className="w-4 h-4" />
                  BOOK A DISCOVERY CALL
                </button>
              </div>
            </div>

            {/* Interactive 3D Visual Centerpiece */}
            <div className="lg:col-span-5">
              <HeroThreeCanvas />
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full pt-10 flex items-center justify-between text-xs text-[#A09D98] border-t border-white/10 mt-12">
          <span className="uppercase tracking-[0.2em]">Built With Noor — Digital Studio</span>
          <a href="#value-proposition" className="inline-flex items-center gap-2 uppercase tracking-[0.18em] hover:text-[#C6A77D] transition-colors">
            Scroll to Explore <span className="w-6 h-[1px] bg-[#C6A77D]" />
          </a>
        </div>
      </section>

      {/* 2. EDITORIAL VALUE PROPOSITION SECTION */}
      <section id="value-proposition" className="py-24 lg:py-36 border-b border-white/10 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 gsap-reveal">
              <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-4">
                Why Digital Craft Matters
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-[#F5F3EF]">
                GOOD DESIGN GETS ATTENTION.
                <br />
                <span className="text-[#C6A77D]">GREAT EXPERIENCES CREATE GROWTH.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-8 gsap-reveal">
              <p className="text-lg sm:text-xl text-[#F5F3EF]/90 leading-relaxed font-light">
                Your website is often the first decisive interaction a prospective client has with your business. An outdated, cluttered, or generic site creates hesitation—even when your work is exceptional.
              </p>
              <p className="text-base text-[#A09D98] leading-relaxed">
                We approach every engagement as a strategic business investment: uniting clear positioning, editorial design, and resilient engineering so your digital presence builds trust and turns qualified visitors into conversations.
              </p>

              {/* Six Authentic Business Value Pillars */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-white/10">
                {[
                  { title: "Building Customer Trust", desc: "Intentional typography, visual polish, and clarity signal competence before a single word is spoken." },
                  { title: "Improving User Experience", desc: "Intuitive navigation and fast, responsive pages remove friction across desktop and mobile devices." },
                  { title: "Communicating Brand Value", desc: "Structured storytelling articulates why your business is the right choice over lower-tier alternatives." },
                  { title: "Generating Qualified Inquiries", desc: "Purposeful calls-to-action and guided project flows convert passive visitors into serious leads." },
                  { title: "Supporting Business Growth", desc: "Modular technical architecture scales effortlessly as you launch new offerings or enter new markets." },
                  { title: "Creating Better Digital Experiences", desc: "Thoughtful motion, accessibility, and performance engineering create lasting brand recall." }
                ].map((pillar, i) => (
                  <div key={i} className="space-y-1.5">
                    <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-[#F5F3EF] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#C6A77D]" />
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#A09D98] leading-relaxed">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SERVICES SECTION */}
      <section className="py-24 lg:py-36 border-b border-white/10 bg-[#101010]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 gsap-reveal">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-3">
                Capabilities & Expertise
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#F5F3EF]">
                FOCUSED STUDIO SERVICES
              </h2>
            </div>
            <button
              onClick={() => navigateTo('services')}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C6A77D] hover:text-[#F5F3EF] transition-colors"
            >
              View All Services <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            {services.map((service) => (
              <div 
                key={service.id}
                onClick={() => navigateTo(service.id === 'website-maintenance' ? 'maintenance' : 'service-detail', service.id)}
                className="gsap-reveal group py-8 sm:py-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 cursor-pointer hover:bg-white/[0.02] px-3 sm:px-6 transition-colors"
              >
                <div className="flex items-baseline gap-6 sm:gap-10 lg:w-5/12">
                  <span className="font-mono-code text-xs text-[#C6A77D]">
                    SERVICE {service.number}
                  </span>
                  <h3 className="font-editorial text-3xl sm:text-4xl text-[#F5F3EF] group-hover:text-[#C6A77D] transition-colors">
                    {service.title}
                  </h3>
                </div>

                <p className="text-sm sm:text-base text-[#A09D98] lg:w-5/12 leading-relaxed">
                  {service.shortDesc}
                </p>

                <div className="lg:w-2/12 flex lg:justify-end items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.16em] text-[#F5F3EF] group-hover:text-[#C6A77D] transition-colors">
                    Explore
                  </span>
                  <span className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center group-hover:border-[#C6A77D] group-hover:bg-[#C6A77D] group-hover:text-[#080808] transition-all">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SELECTED WORK / PORTFOLIO SECTION */}
      <section className="py-24 lg:py-36 border-b border-white/10 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 gsap-reveal">
            <div>
              <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-3">
                Selected Work
              </span>
              <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#F5F3EF]">
                CRAFTED DIGITAL PLATFORMS
              </h2>
            </div>
            <MagneticButton onClick={() => navigateTo('work')} variant="secondary">
              VIEW ALL WORK
            </MagneticButton>
          </div>

          <div className="space-y-24">
            {portfolio.map((project, index) => (
              <article 
                key={project.id} 
                className="gsap-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                <div className={`lg:col-span-7 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div 
                    onClick={() => navigateTo('case-study', project.id)}
                    className="cursor-pointer"
                  >
                    <ProjectVisualFrame project={project} />
                  </div>
                </div>

                <div className={`lg:col-span-5 space-y-6 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-[#C6A77D]">
                    <span>0{index + 1}</span>
                    <span className="w-6 h-[1px] bg-[#C6A77D]/50" />
                    <span>{project.category}</span>
                  </div>

                  <h3 className="font-editorial text-4xl sm:text-5xl text-[#F5F3EF]">
                    {project.title}
                  </h3>

                  <p className="text-base text-[#A09D98] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <span key={idx} className="text-xs px-3 py-1 rounded-full bg-[#171717] border border-white/10 text-[#A09D98]">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <MagneticButton onClick={() => navigateTo('case-study', project.id)} variant="subtle">
                      READ CASE STUDY
                    </MagneticButton>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C6A77D] hover:text-[#F5F3EF] transition-colors py-2"
                    >
                      View Live Website <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. INTERACTIVE PROJECT PRICING ESTIMATOR */}
      <section id="estimator" className="py-24 lg:py-36 border-b border-white/10 bg-[#101010]">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <PricingEstimatorWidget 
            pricingConfig={pricingConfig}
            recordInquiry={recordInquiry}
            showToast={showToast}
            navigateTo={navigateTo}
          />
        </div>
      </section>

      {/* 6. STUDIO PHILOSOPHY PREVIEW */}
      <section className="py-24 lg:py-36 border-b border-white/10 bg-[#080808]">
        <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center space-y-8 gsap-reveal">
          <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D]">
            Studio Philosophy
          </span>
          <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl leading-[1.02] text-[#F5F3EF]">
            THOUGHTFUL DESIGN.
            <br />
            PURPOSEFUL DEVELOPMENT.
          </h2>
          <p className="text-lg sm:text-xl text-[#A09D98] leading-relaxed max-w-3xl mx-auto font-light">
            Built With Noor is an independent digital studio focused on creating thoughtful, high-quality digital experiences. We combine design, technology, and strategy to help businesses establish a stronger online presence.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-4">
            <MagneticButton onClick={() => navigateTo('about')} variant="secondary">
              ABOUT THE STUDIO
            </MagneticButton>
            <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary">
              BOOK A DISCOVERY CALL
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS SECTION (ONLY DISPLAYS REAL SUPPLIED TESTIMONIALS) */}
      {testimonials.length > 0 && (
        <section className="py-24 lg:py-32 border-b border-white/10 bg-[#101010]">
          <div className="max-w-7xl mx-auto px-6 lg:px-10">
            <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-3">
              Client Perspectives
            </span>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#F5F3EF] mb-12">
              VERIFIED CLIENT FEEDBACK
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {testimonials.map((item) => (
                <div key={item.id} className="p-8 bg-[#171717] border border-white/10 rounded-2xl space-y-6">
                  <p className="font-editorial text-2xl text-[#F5F3EF] leading-relaxed">
                    "{item.quote}"
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <div>
                      <div className="text-sm font-semibold text-[#F5F3EF]">{item.clientName}</div>
                      <div className="text-xs text-[#A09D98]">{item.company} {item.projectRef ? `• ${item.projectRef}` : ''}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

// ============================================================================
// INTERACTIVE PROJECT PRICING ESTIMATOR COMPONENT
// ============================================================================
function PricingEstimatorWidget({ pricingConfig, recordInquiry, showToast, navigateTo }) {
  const [businessType, setBusinessType] = useState("Small business");
  const [projectType, setProjectType] = useState("New website");
  const [pageCount, setPageCount] = useState("4–6");
  const [selectedFeatures, setSelectedFeatures] = useState(["Contact forms", "CMS"]);
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [leadForm, setLeadForm] = useState({ fullName: '', email: '', businessName: '', notes: '' });

  const toggleFeature = (feat) => {
    setSelectedFeatures(prev =>
      prev.includes(feat) ? prev.filter(f => f !== feat) : [...prev, feat]
    );
  };

  const estimate = useMemo(() => {
    const base = pricingConfig.projectBasePrices[projectType] || 2500;
    const bizMult = pricingConfig.businessMultipliers[businessType] || 1.0;
    const pageMult = pricingConfig.pageMultipliers[pageCount] || 1.0;
    const featuresTotal = selectedFeatures.reduce(
      (sum, feat) => sum + (pricingConfig.featurePrices[feat] || 0),
      0
    );

    const mid = Math.round(((base * pageMult) + featuresTotal) * bizMult);
    const low = Math.round((mid * (1 - pricingConfig.rangeSpread)) / 50) * 50;
    const high = Math.round((mid * (1 + pricingConfig.rangeSpread)) / 50) * 50;

    return { low, high };
  }, [businessType, projectType, pageCount, selectedFeatures, pricingConfig]);

  const handleSubmitEstimate = (e) => {
    e.preventDefault();
    if (!leadForm.fullName.trim() || !leadForm.email.trim()) {
      showToast("Please provide your name and email address.", "error");
      return;
    }
    recordInquiry({
      fullName: leadForm.fullName,
      email: leadForm.email,
      businessName: leadForm.businessName || businessType,
      projectType: `${projectType} (${pageCount} pages)`,
      estimatedBudget: `${pricingConfig.currency}${estimate.low.toLocaleString()} – ${pricingConfig.currency}${estimate.high.toLocaleString()} (Estimate)`,
      timeline: "To be confirmed",
      description: `Features selected: ${selectedFeatures.join(', ') || 'Core pages'}. ${leadForm.notes}`,
      source: "Pricing Estimator"
    });
    setSubmitModalOpen(false);
    setLeadForm({ fullName: '', email: '', businessName: '', notes: '' });
    showToast("Your project estimate inquiry has been recorded. You can now schedule a discovery call.");
  };

  return (
    <div className="gsap-reveal">
      <div className="max-w-3xl mb-14">
        <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-3">
          Interactive Scope & Investment Guide
        </span>
        <h2 className="font-editorial text-4xl sm:text-5xl lg:text-6xl text-[#F5F3EF] mb-4">
          PROJECT PRICING ESTIMATOR
        </h2>
        <p className="text-base text-[#A09D98] leading-relaxed">
          Configure your project parameters below to view a realistic planning estimate. Final quotations are tailored after a discovery call.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
        {/* Configuration Controls */}
        <div className="lg:col-span-8 bg-[#171717] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-8">
          {/* 1. Business Type */}
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#C6A77D] mb-3">
              01. Business Type
            </label>
            <div className="flex flex-wrap gap-2.5">
              {Object.keys(pricingConfig.businessMultipliers).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setBusinessType(type)}
                  className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm transition-all border ${
                    businessType === type
                      ? 'bg-[#C6A77D] text-[#080808] border-[#C6A77D] font-semibold'
                      : 'bg-[#101010] text-[#F5F3EF] border-white/10 hover:border-white/30'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Project Type */}
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#C6A77D] mb-3">
              02. Project Type
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {Object.keys(pricingConfig.projectBasePrices).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setProjectType(type)}
                  className={`px-4 py-3 rounded-lg text-xs sm:text-sm text-left transition-all border ${
                    projectType === type
                      ? 'bg-[#C6A77D] text-[#080808] border-[#C6A77D] font-semibold'
                      : 'bg-[#101010] text-[#F5F3EF] border-white/10 hover:border-white/30'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* 3. Number of Pages */}
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#C6A77D] mb-3">
              03. Estimated Number of Pages
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {Object.keys(pricingConfig.pageMultipliers).map((range) => (
                <button
                  key={range}
                  type="button"
                  onClick={() => setPageCount(range)}
                  className={`px-4 py-3 rounded-lg text-xs sm:text-sm text-center transition-all border ${
                    pageCount === range
                      ? 'bg-[#C6A77D] text-[#080808] border-[#C6A77D] font-semibold'
                      : 'bg-[#101010] text-[#F5F3EF] border-white/10 hover:border-white/30'
                  }`}
                >
                  {range} Pages
                </button>
              ))}
            </div>
          </div>

          {/* 4. Features */}
          <div>
            <label className="block text-xs uppercase tracking-[0.18em] text-[#C6A77D] mb-3">
              04. Desired Capabilities & Features
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {Object.keys(pricingConfig.featurePrices).map((feat) => {
                const active = selectedFeatures.includes(feat);
                return (
                  <button
                    key={feat}
                    type="button"
                    onClick={() => toggleFeature(feat)}
                    className={`px-4 py-3 rounded-lg text-xs sm:text-sm flex items-center justify-between transition-all border ${
                      active
                        ? 'bg-[#C6A77D]/15 text-[#F5F3EF] border-[#C6A77D]'
                        : 'bg-[#101010] text-[#A09D98] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <span>{feat}</span>
                    <span className={`w-4 h-4 rounded flex items-center justify-center ${active ? 'bg-[#C6A77D] text-[#080808]' : 'border border-white/20'}`}>
                      {active && <Check className="w-3 h-3" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Sticky Output Summary Card */}
        <div className="lg:col-span-4 bg-[#080808] border border-[#C6A77D]/40 rounded-2xl p-6 sm:p-8 lg:sticky lg:top-28 space-y-6">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#C6A77D]">
              Estimated Investment Range
            </span>
            <div className="font-editorial text-4xl sm:text-5xl text-[#F5F3EF] mt-2">
              {pricingConfig.currency}{estimate.low.toLocaleString()} – {pricingConfig.currency}{estimate.high.toLocaleString()}
            </div>
            <p className="text-xs text-[#A09D98] mt-2 leading-relaxed">
              *Non-binding planning estimate based on your selected scope. Final pricing is confirmed following a discovery call.
            </p>
          </div>

          <div className="border-t border-white/10 pt-4 space-y-2.5 text-xs">
            <div className="flex justify-between">
              <span className="text-[#A09D98]">Business Profile</span>
              <span className="text-[#F5F3EF] font-medium">{businessType}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A09D98]">Scope</span>
              <span className="text-[#F5F3EF] font-medium">{projectType} ({pageCount} pages)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A09D98]">Selected Modules</span>
              <span className="text-[#F5F3EF] font-medium">{selectedFeatures.length} selected</span>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <MagneticButton 
              onClick={() => setSubmitModalOpen(true)} 
              variant="primary" 
              className="w-full justify-center"
            >
              SUBMIT AS PROJECT INQUIRY
            </MagneticButton>
            <MagneticButton 
              onClick={() => navigateTo('book-a-call')} 
              variant="secondary" 
              className="w-full justify-center"
            >
              BOOK A DISCOVERY CALL
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Inquiry Submission Modal */}
      {submitModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#171717] border border-white/15 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="font-editorial text-3xl text-[#F5F3EF]">Submit Estimate Inquiry</h3>
              <button onClick={() => setSubmitModalOpen(false)} className="text-[#A09D98] hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-[#A09D98]">
              Your selected configuration ({projectType}, {pageCount} pages, estimated {pricingConfig.currency}{estimate.low.toLocaleString()}–{pricingConfig.currency}{estimate.high.toLocaleString()}) will be attached automatically.
            </p>
            <form onSubmit={handleSubmitEstimate} className="space-y-4">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-1.5">Full Name *</label>
                <input
                  type="text"
                  required
                  value={leadForm.fullName}
                  onChange={(e) => setLeadForm({ ...leadForm, fullName: e.target.value })}
                  className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-1.5">Email Address *</label>
                <input
                  type="email"
                  required
                  value={leadForm.email}
                  onChange={(e) => setLeadForm({ ...leadForm, email: e.target.value })}
                  className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  placeholder="you@company.com"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-1.5">Business Name</label>
                <input
                  type="text"
                  value={leadForm.businessName}
                  onChange={(e) => setLeadForm({ ...leadForm, businessName: e.target.value })}
                  className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  placeholder="Company or brand name"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-1.5">Additional Context</label>
                <textarea
                  rows={3}
                  value={leadForm.notes}
                  onChange={(e) => setLeadForm({ ...leadForm, notes: e.target.value })}
                  className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  placeholder="Share goals, target launch window, or existing URL..."
                />
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSubmitModalOpen(false)}
                  className="px-5 py-2.5 text-xs uppercase tracking-wider text-[#A09D98] hover:text-white"
                >
                  Cancel
                </button>
                <MagneticButton type="submit" variant="primary">
                  SEND INQUIRY
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MULTI-STEP PROJECT CONFIGURATOR VIEW (8 STEPS)
// ============================================================================
function ProjectConfiguratorView({ pricingConfig, recordInquiry, showToast, navigateTo }) {
  const STEPS = [
    "Project Type",
    "Desired Features",
    "Business Details",
    "Approximate Budget",
    "Project Timeline",
    "Contact Details",
    "Review Summary",
    "Confirmation"
  ];

  const [step, setStep] = useState(0);
  const [submittedRecord, setSubmittedRecord] = useState(null);
  const [formData, setFormData] = useState({
    projectType: "New website",
    features: ["Contact forms", "CMS"],
    businessName: "",
    businessIndustry: "",
    currentWebsite: "",
    projectGoals: "",
    budgetRange: "$3,000 – $5,000",
    timeline: "4–6 Weeks",
    fullName: "",
    email: "",
    phone: ""
  });

  const toggleFeature = (feat) => {
    setFormData(prev => ({
      ...prev,
      features: prev.features.includes(feat)
        ? prev.features.filter(f => f !== feat)
        : [...prev.features, feat]
    }));
  };

  const validateCurrentStep = () => {
    if (step === 2 && !formData.businessName.trim()) {
      showToast("Please enter your business or brand name.", "error");
      return false;
    }
    if (step === 5) {
      if (!formData.fullName.trim() || !formData.email.trim() || !formData.email.includes('@')) {
        showToast("Please enter a valid full name and email address.", "error");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    if (step === 6) {
      // Submit Inquiry
      const rec = recordInquiry({
        fullName: formData.fullName,
        email: formData.email,
        businessName: formData.businessName,
        projectType: formData.projectType,
        estimatedBudget: formData.budgetRange,
        timeline: formData.timeline,
        description: `Industry: ${formData.businessIndustry || 'N/A'} | Current URL: ${formData.currentWebsite || 'None'} | Features: ${formData.features.join(', ')} | Goals: ${formData.projectGoals}`,
        source: "8-Step Project Configurator"
      });
      setSubmittedRecord(rec);
      setStep(7);
      showToast("Project brief submitted successfully.");
    } else {
      setStep(s => Math.min(s + 1, 7));
    }
  };

  const handleBack = () => {
    setStep(s => Math.max(s - 1, 0));
  };

  return (
    <div className="pt-32 pb-24 max-w-4xl mx-auto px-6 lg:px-10">
      <div className="mb-10">
        <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-3">
          Guided Studio Onboarding
        </span>
        <h1 className="font-editorial text-4xl sm:text-6xl text-[#F5F3EF]">
          START A PROJECT
        </h1>
      </div>

      {/* Progress Bar */}
      <div className="mb-10">
        <div className="flex justify-between text-xs uppercase tracking-wider text-[#A09D98] mb-2.5">
          <span>Step {step + 1} of {STEPS.length}: <strong className="text-[#F5F3EF]">{STEPS[step]}</strong></span>
          <span>{Math.round(((step + 1) / STEPS.length) * 100)}%</span>
        </div>
        <div className="h-1.5 w-full bg-[#171717] rounded-full overflow-hidden">
          <div 
            className="h-full bg-[#C6A77D] transition-all duration-500"
            style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Step Card */}
      <div className="bg-[#101010] border border-white/12 rounded-2xl p-6 sm:p-10 min-h-[360px] flex flex-col justify-between">
        <div>
          {/* STEP 1: Project Type */}
          {step === 0 && (
            <div className="space-y-6">
              <h2 className="font-editorial text-3xl text-[#F5F3EF]">What are we building together?</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {Object.keys(pricingConfig.projectBasePrices).concat(["Website Maintenance Plan"]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData({ ...formData, projectType: type })}
                    className={`p-5 rounded-xl border text-left transition-all ${
                      formData.projectType === type
                        ? 'bg-[#C6A77D]/15 border-[#C6A77D] text-[#F5F3EF]'
                        : 'bg-[#171717] border-white/10 text-[#A09D98] hover:border-white/30'
                    }`}
                  >
                    <div className="font-medium text-base text-[#F5F3EF]">{type}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 2: Desired Features */}
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="font-editorial text-3xl text-[#F5F3EF]">Select desired capabilities</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                {Object.keys(pricingConfig.featurePrices).map((feat) => {
                  const active = formData.features.includes(feat);
                  return (
                    <button
                      key={feat}
                      type="button"
                      onClick={() => toggleFeature(feat)}
                      className={`p-4 rounded-xl border text-left flex items-center justify-between transition-all ${
                        active
                          ? 'bg-[#C6A77D]/15 border-[#C6A77D] text-[#F5F3EF]'
                          : 'bg-[#171717] border-white/10 text-[#A09D98] hover:border-white/25'
                      }`}
                    >
                      <span className="text-sm">{feat}</span>
                      {active && <Check className="w-4 h-4 text-[#C6A77D]" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: Business Details */}
          {step === 2 && (
            <div className="space-y-5">
              <h2 className="font-editorial text-3xl text-[#F5F3EF]">Tell us about your business</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Business / Brand Name *</label>
                  <input
                    type="text"
                    value={formData.businessName}
                    onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                    className="w-full bg-[#171717] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                    placeholder="e.g., Horizon Architecture"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Industry / Sector</label>
                  <input
                    type="text"
                    value={formData.businessIndustry}
                    onChange={(e) => setFormData({ ...formData, businessIndustry: e.target.value })}
                    className="w-full bg-[#171717] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                    placeholder="e.g., Retail, Real Estate, Consulting"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Current Website URL (if applicable)</label>
                <input
                  type="url"
                  value={formData.currentWebsite}
                  onChange={(e) => setFormData({ ...formData, currentWebsite: e.target.value })}
                  className="w-full bg-[#171717] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  placeholder="https://"
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Primary Objectives</label>
                <textarea
                  rows={3}
                  value={formData.projectGoals}
                  onChange={(e) => setFormData({ ...formData, projectGoals: e.target.value })}
                  className="w-full bg-[#171717] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  placeholder="What does success look like for this project?"
                />
              </div>
            </div>
          )}

          {/* STEP 4: Approximate Budget */}
          {step === 3 && (
            <div className="space-y-6">
              <h2 className="font-editorial text-3xl text-[#F5F3EF]">Approximate investment range</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "$1,500 – $3,000",
                  "$3,000 – $5,000",
                  "$5,000 – $8,500",
                  "$8,500+",
                  "Monthly Maintenance Plan"
                ].map((range) => (
                  <button
                    key={range}
                    type="button"
                    onClick={() => setFormData({ ...formData, budgetRange: range })}
                    className={`p-5 rounded-xl border text-left transition-all ${
                      formData.budgetRange === range
                        ? 'bg-[#C6A77D]/15 border-[#C6A77D] text-[#F5F3EF]'
                        : 'bg-[#171717] border-white/10 text-[#A09D98] hover:border-white/30'
                    }`}
                  >
                    <div className="font-medium text-base text-[#F5F3EF]">{range}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 5: Project Timeline */}
          {step === 4 && (
            <div className="space-y-6">
              <h2 className="font-editorial text-3xl text-[#F5F3EF]">Preferred launch timeline</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {[
                  "2–4 Weeks (Focused Launch)",
                  "4–6 Weeks (Standard Studio Build)",
                  "6–10 Weeks (E-Commerce / Custom Platform)",
                  "Flexible / Exploring Options"
                ].map((time) => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setFormData({ ...formData, timeline: time })}
                    className={`p-5 rounded-xl border text-left transition-all ${
                      formData.timeline === time
                        ? 'bg-[#C6A77D]/15 border-[#C6A77D] text-[#F5F3EF]'
                        : 'bg-[#171717] border-white/10 text-[#A09D98] hover:border-white/30'
                    }`}
                  >
                    <div className="font-medium text-base text-[#F5F3EF]">{time}</div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 6: Contact Details */}
          {step === 5 && (
            <div className="space-y-5">
              <h2 className="font-editorial text-3xl text-[#F5F3EF]">Where should we send your project summary?</h2>
              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full bg-[#171717] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  placeholder="Full name"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Work Email *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-[#171717] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                    placeholder="name@company.com"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Phone / WhatsApp (Optional)</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#171717] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                    placeholder="+1 ..."
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 7: Review Summary */}
          {step === 6 && (
            <div className="space-y-6">
              <h2 className="font-editorial text-3xl text-[#F5F3EF]">Review your project brief</h2>
              <div className="bg-[#171717] border border-white/10 rounded-xl p-6 space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs uppercase text-[#A09D98] block">Project Type</span>
                    <span className="text-[#F5F3EF] font-medium">{formData.projectType}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase text-[#A09D98] block">Business</span>
                    <span className="text-[#F5F3EF] font-medium">{formData.businessName}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase text-[#A09D98] block">Estimated Budget</span>
                    <span className="text-[#C6A77D] font-medium">{formData.budgetRange}</span>
                  </div>
                  <div>
                    <span className="text-xs uppercase text-[#A09D98] block">Target Timeline</span>
                    <span className="text-[#F5F3EF] font-medium">{formData.timeline}</span>
                  </div>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <span className="text-xs uppercase text-[#A09D98] block mb-1.5">Selected Features</span>
                  <div className="flex flex-wrap gap-2">
                    {formData.features.map(f => (
                      <span key={f} className="px-2.5 py-1 bg-[#080808] border border-white/10 rounded text-xs text-[#F5F3EF]">{f}</span>
                    ))}
                  </div>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <span className="text-xs uppercase text-[#A09D98] block">Contact</span>
                  <span className="text-[#F5F3EF]">{formData.fullName} ({formData.email})</span>
                </div>
              </div>
            </div>
          )}

          {/* STEP 8: Confirmation & Cal.com Discovery Call Offer */}
          {step === 7 && (
            <div className="text-center py-6 space-y-6">
              <div className="w-14 h-14 rounded-full bg-[#C6A77D]/15 border border-[#C6A77D] flex items-center justify-center mx-auto text-[#C6A77D]">
                <Check className="w-7 h-7" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-mono-code uppercase tracking-widest text-[#C6A77D]">
                  Reference {submittedRecord?.id}
                </span>
                <h2 className="font-editorial text-4xl text-[#F5F3EF]">Project Brief Received</h2>
                <p className="text-base text-[#A09D98] max-w-lg mx-auto">
                  Thank you, {formData.fullName}. Your project summary has been logged in our studio system. Would you like to schedule your discovery call now?
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary">
                  BOOK A DISCOVERY CALL
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton onClick={() => navigateTo('home')} variant="secondary">
                  RETURN HOME
                </MagneticButton>
              </div>
            </div>
          )}
        </div>

        {/* Step Controls */}
        {step < 7 && (
          <div className="flex items-center justify-between pt-8 mt-8 border-t border-white/10">
            <button
              type="button"
              onClick={handleBack}
              disabled={step === 0}
              className={`inline-flex items-center gap-2 text-xs uppercase tracking-wider px-4 py-2.5 rounded-lg ${
                step === 0 ? 'opacity-30 cursor-not-allowed text-[#A09D98]' : 'text-[#F5F3EF] hover:text-[#C6A77D]'
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <MagneticButton onClick={handleNext} variant="primary">
              {step === 6 ? 'SUBMIT INQUIRY' : 'CONTINUE'}
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// DEDICATED CAL.COM BOOKING PAGE (/book-a-call)
// ============================================================================
function BookACallView({ navigateTo }) {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
      {/* Header */}
      <div className="max-w-3xl mb-14 gsap-hero-stagger">
        <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-4">
          Discovery Consultation
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#F5F3EF] mb-6">
          LET&apos;S TALK ABOUT YOUR NEXT PROJECT.
        </h1>
        <p className="text-lg sm:text-xl text-[#A09D98] font-light leading-relaxed">
          Book a discovery call and let&apos;s explore how we can bring your ideas to life.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Preparation & Context Column */}
        <div className="lg:col-span-5 space-y-8">
          <div className="bg-[#101010] border border-white/10 rounded-2xl p-6 sm:p-8 space-y-6">
            <h2 className="font-editorial text-3xl text-[#F5F3EF]">What is a Discovery Call?</h2>
            <p className="text-sm text-[#A09D98] leading-relaxed">
              A focused, no-pressure 30-minute conversation directly with Built With Noor. We discuss your business goals, evaluate your current digital presence, clarify technical scope, and outline recommended next steps.
            </p>

            <div className="border-t border-white/10 pt-6 space-y-4">
              <h3 className="text-xs uppercase tracking-[0.18em] text-[#C6A77D]">
                How to Prepare
              </h3>
              <ul className="space-y-3 text-sm text-[#F5F3EF]/90">
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C6A77D] shrink-0 mt-1" />
                  <span>Your current website URL (if you have an existing site)</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C6A77D] shrink-0 mt-1" />
                  <span>Primary business goals you want your website to achieve</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C6A77D] shrink-0 mt-1" />
                  <span>Any reference websites or visual styles you admire</span>
                </li>
                <li className="flex items-start gap-3">
                  <Check className="w-4 h-4 text-[#C6A77D] shrink-0 mt-1" />
                  <span>Your ideal launch timeframe and rough budget range</span>
                </li>
              </ul>
            </div>

            <div className="border-t border-white/10 pt-6">
              <p className="text-xs text-[#A09D98] mb-4">
                Prefer opening the scheduler in a dedicated browser tab?
              </p>
              <MagneticButton 
                href={CONFIG.calBookingUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                variant="secondary"
                className="w-full justify-center"
              >
                OPEN CAL.COM DIRECTLY
                <ExternalLink className="w-4 h-4" />
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Right Official Cal.com Embed Frame */}
        <div className="lg:col-span-7 bg-[#101010] border border-white/12 rounded-2xl overflow-hidden shadow-2xl">
          <div className="px-6 py-4 border-b border-white/10 flex items-center justify-between bg-[#141414]">
            <div className="flex items-center gap-2.5">
              <Calendar className="w-4 h-4 text-[#C6A77D]" />
              <span className="text-xs uppercase tracking-[0.16em] text-[#F5F3EF]">
                Official Cal.com Scheduler
              </span>
            </div>
            <a 
              href={CONFIG.calBookingUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs text-[#C6A77D] hover:underline flex items-center gap-1"
            >
              cal.com/buildwithnoor <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <div className="w-full h-[660px] bg-[#080808] relative">
            <iframe
              src={`${CONFIG.calBookingUrl}?embed=true&theme=dark`}
              title="Book a Discovery Call with Built With Noor"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// SERVICES OVERVIEW & INDIVIDUAL SERVICE DETAIL PAGES
// ============================================================================
function ServicesOverviewView({ services, navigateTo }) {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
      <div className="max-w-3xl mb-20">
        <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-4">
          Studio Capabilities
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#F5F3EF] mb-6">
          DESIGN & ENGINEERING SERVICES
        </h1>
        <p className="text-lg text-[#A09D98] leading-relaxed">
          From initial brand direction and UI/UX architecture to full-stack Next.js and e-commerce builds, every engagement is engineered for clarity, speed, and conversion.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((srv) => (
          <div 
            key={srv.id} 
            className="bg-[#101010] border border-white/10 hover:border-[#C6A77D]/50 rounded-2xl p-8 flex flex-col justify-between transition-all group"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-xs text-[#C6A77D]">SERVICE {srv.number}</span>
                <button
                  onClick={() => navigateTo(srv.id === 'website-maintenance' ? 'maintenance' : 'service-detail', srv.id)}
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center group-hover:bg-[#C6A77D] group-hover:text-[#080808] group-hover:border-[#C6A77D] transition-all"
                  aria-label={`View ${srv.title}`}
                >
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
              <h2 className="font-editorial text-3xl sm:text-4xl text-[#F5F3EF]">
                {srv.title}
              </h2>
              <p className="text-sm sm:text-base text-[#A09D98] leading-relaxed">
                {srv.fullDesc}
              </p>
              <ul className="space-y-2 pt-3 border-t border-white/10">
                {srv.benefits.slice(0, 3).map((b, i) => (
                  <li key={i} className="text-xs sm:text-sm text-[#F5F3EF]/85 flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C6A77D] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-8 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => navigateTo(srv.id === 'website-maintenance' ? 'maintenance' : 'service-detail', srv.id)}
                className="text-xs uppercase tracking-[0.16em] text-[#C6A77D] hover:text-[#F5F3EF] transition-colors"
              >
                Explore Service Details →
              </button>
              <button
                onClick={() => navigateTo('book-a-call')}
                className="text-xs uppercase tracking-[0.16em] text-[#A09D98] hover:text-[#F5F3EF]"
              >
                Book a Call
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ServiceDetailView({ service, allServices, portfolio, navigateTo }) {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
      {/* Service Navigation Pills */}
      <div className="flex flex-wrap gap-2 pb-8 mb-12 border-b border-white/10">
        {allServices.map((s) => (
          <button
            key={s.id}
            onClick={() => navigateTo(s.id === 'website-maintenance' ? 'maintenance' : 'service-detail', s.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs uppercase tracking-wider transition-all ${
              s.id === service.id
                ? 'bg-[#C6A77D] text-[#080808] font-semibold'
                : 'bg-[#171717] text-[#A09D98] hover:text-[#F5F3EF]'
            }`}
          >
            {s.number}. {s.title}
          </button>
        ))}
      </div>

      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-20">
        <div className="lg:col-span-7 space-y-6">
          <span className="font-mono-code text-xs uppercase tracking-[0.2em] text-[#C6A77D]">
            SERVICE {service.number}
          </span>
          <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#F5F3EF]">
            {service.title}
          </h1>
          <p className="text-lg sm:text-xl text-[#A09D98] leading-relaxed font-light">
            {service.fullDesc}
          </p>
          <div className="flex flex-wrap gap-4 pt-3">
            <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary">
              BOOK A DISCOVERY CALL
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>
            <MagneticButton onClick={() => navigateTo('configurator')} variant="secondary">
              CONFIGURE THIS PROJECT
            </MagneticButton>
          </div>
        </div>

        {/* Pricing Guidance Box */}
        <div className="lg:col-span-5 bg-[#101010] border border-white/12 rounded-2xl p-8 space-y-5">
          <span className="text-xs uppercase tracking-[0.18em] text-[#C6A77D]">
            Engagement Guidance
          </span>
          <div className="font-editorial text-4xl text-[#F5F3EF]">
            Starting from ${service.baseEstimate.toLocaleString()}
          </div>
          <p className="text-xs text-[#A09D98] leading-relaxed">
            Every project is scoped transparently around page complexity, integrations, and custom design requirements. Use our interactive estimator or book a discovery call for a tailored proposal.
          </p>
          <div className="pt-2">
            <a 
              href={CONFIG.calBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C6A77D] hover:underline"
            >
              Schedule directly on Cal.com <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Business Benefits & Process */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 py-16 border-t border-b border-white/10 mb-20">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#F5F3EF]">Business Benefits</h2>
          <ul className="space-y-4">
            {service.benefits.map((benefit, idx) => (
              <li key={idx} className="p-4 bg-[#101010] border border-white/10 rounded-xl flex items-start gap-3.5">
                <CheckCircle2 className="w-5 h-5 text-[#C6A77D] shrink-0 mt-0.5" />
                <span className="text-sm sm:text-base text-[#F5F3EF]/90">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#F5F3EF]">Execution Process</h2>
          <div className="space-y-4">
            {service.process.map((step, idx) => (
              <div key={idx} className="p-5 bg-[#101010] border border-white/10 rounded-xl">
                <div className="flex items-center gap-3 mb-1.5">
                  <span className="font-mono-code text-xs text-[#C6A77D]">0{idx + 1}</span>
                  <h3 className="text-base font-semibold text-[#F5F3EF]">{step.step}</h3>
                </div>
                <p className="text-sm text-[#A09D98] pl-7">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* FAQs */}
      <div className="max-w-3xl mb-20 space-y-6">
        <h2 className="font-editorial text-3xl sm:text-4xl text-[#F5F3EF]">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {service.faqs.map((faq, idx) => (
            <div key={idx} className="p-6 bg-[#101010] border border-white/10 rounded-xl space-y-2">
              <h3 className="text-base font-semibold text-[#F5F3EF]">{faq.q}</h3>
              <p className="text-sm text-[#A09D98] leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Related Work */}
      <div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#F5F3EF]">Related Studio Work</h2>
          <button onClick={() => navigateTo('work')} className="text-xs uppercase tracking-wider text-[#C6A77D]">
            All Projects →
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolio.slice(0, 2).map(proj => (
            <div key={proj.id} onClick={() => navigateTo('case-study', proj.id)} className="cursor-pointer space-y-3">
              <ProjectVisualFrame project={proj} compact />
              <div className="flex items-center justify-between pt-1">
                <h3 className="font-editorial text-2xl text-[#F5F3EF]">{proj.title}</h3>
                <span className="text-xs text-[#C6A77D] uppercase tracking-wider">View Case Study →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// DEDICATED WEBSITE MAINTENANCE PAGE (/services/website-maintenance)
// ============================================================================
function MaintenanceView({ packages, navigateTo }) {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
      <div className="max-w-3xl mb-16">
        <span className="font-mono-code text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-4">
          SERVICE 06 — ONGOING WEBSITE CARE
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#F5F3EF] mb-6">
          WEBSITE MAINTENANCE & TECHNICAL STEWARDSHIP
        </h1>
        <p className="text-lg text-[#A09D98] leading-relaxed">
          Protect your investment after launch. We handle software updates, automated backups, security checks, performance monitoring, and ongoing refinements so your website stays fast and reliable.
        </p>
      </div>

      {/* Core Care Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
        {[
          { title: "Software & Dependency Updates", desc: "Regular framework, library, and security patching to prevent vulnerabilities." },
          { title: "Automated Cloud Backups", desc: "Scheduled off-site backups ensuring rapid recovery whenever needed." },
          { title: "Performance Monitoring", desc: "Continuous Core Web Vitals, uptime, and SSL health tracking." },
          { title: "Content & UI Improvements", desc: "Dedicated monthly hours for text updates, new sections, and refinements." }
        ].map((item, i) => (
          <div key={i} className="p-6 bg-[#101010] border border-white/10 rounded-xl space-y-2">
            <span className="font-mono-code text-xs text-[#C6A77D]">0{i + 1}</span>
            <h3 className="text-base font-semibold text-[#F5F3EF]">{item.title}</h3>
            <p className="text-sm text-[#A09D98] leading-relaxed">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Configurable Packages: BASIC / GROWTH / PREMIUM */}
      <div className="mb-16">
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#F5F3EF] mb-10">
          Monthly Care Packages
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div 
              key={pkg.id} 
              className={`rounded-2xl p-8 flex flex-col justify-between border ${
                pkg.featured 
                  ? 'bg-[#171717] border-[#C6A77D] shadow-[0_0_40px_rgba(198,167,125,0.12)]' 
                  : 'bg-[#101010] border-white/10'
              }`}
            >
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A77D]">
                      {pkg.name}
                    </span>
                    {pkg.featured && (
                      <span className="px-2.5 py-0.5 text-[10px] uppercase tracking-wider bg-[#C6A77D] text-[#080808] font-semibold rounded-full">
                        Most Selected
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#A09D98] mt-1">{pkg.subtitle}</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="font-editorial text-5xl text-[#F5F3EF]">${pkg.price}</span>
                    <span className="text-xs text-[#A09D98]">{pkg.billing}</span>
                  </div>
                  <p className="text-sm text-[#A09D98] mt-3 leading-relaxed">{pkg.description}</p>
                </div>

                <div className="border-t border-white/10 pt-5 space-y-3">
                  <span className="text-[11px] uppercase tracking-wider text-[#F5F3EF] block">Included</span>
                  {pkg.included.map((inc, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-sm text-[#F5F3EF]/90">
                      <Check className="w-4 h-4 text-[#C6A77D] shrink-0 mt-0.5" />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>

                {pkg.excluded && pkg.excluded.length > 0 && (
                  <div className="border-t border-white/10 pt-4 space-y-2">
                    <span className="text-[11px] uppercase tracking-wider text-[#A09D98] block">Not Included</span>
                    {pkg.excluded.map((exc, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs text-[#A09D98]">
                        <X className="w-3.5 h-3.5 text-white/30 shrink-0 mt-0.5" />
                        <span>{exc}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-8 mt-8 border-t border-white/10">
                <MagneticButton 
                  onClick={() => navigateTo('book-a-call')} 
                  variant={pkg.featured ? 'primary' : 'secondary'}
                  className="w-full justify-center"
                >
                  SCHEDULE CONSULTATION
                </MagneticButton>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// WORK / PORTFOLIO & CASE STUDY VIEWS
// ============================================================================
function WorkOverviewView({ portfolio, navigateTo }) {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
      <div className="max-w-3xl mb-16">
        <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-4">
          Selected Projects
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#F5F3EF] mb-6">
          PORTFOLIO & CASE STUDIES
        </h1>
        <p className="text-lg text-[#A09D98] leading-relaxed">
          Explore live websites and digital showcases crafted by Built With Noor. Every project reflects deliberate visual hierarchy, responsive engineering, and clear user journeys.
        </p>
      </div>

      <div className="space-y-24">
        {portfolio.map((project, idx) => (
          <div key={project.id} className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-white/10">
            <div className="lg:col-span-7 cursor-pointer" onClick={() => navigateTo('case-study', project.id)}>
              <ProjectVisualFrame project={project} />
            </div>
            <div className="lg:col-span-5 space-y-5">
              <span className="font-mono-code text-xs text-[#C6A77D]">0{idx + 1} • {project.category}</span>
              <h2 className="font-editorial text-4xl sm:text-5xl text-[#F5F3EF]">{project.title}</h2>
              <p className="text-base text-[#A09D98] leading-relaxed">{project.summary}</p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((t, i) => (
                  <span key={i} className="text-xs px-3 py-1 rounded-full bg-[#171717] border border-white/10 text-[#A09D98]">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-3">
                <MagneticButton onClick={() => navigateTo('case-study', project.id)} variant="primary">
                  VIEW CASE STUDY
                </MagneticButton>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#C6A77D] hover:text-[#F5F3EF]"
                >
                  Live Website <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CaseStudyDetailView({ project, portfolio, navigateTo }) {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
      <button 
        onClick={() => navigateTo('work')}
        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#A09D98] hover:text-[#C6A77D] mb-8"
      >
        <ArrowLeft className="w-4 h-4" /> Back to All Work
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-12">
        <div className="lg:col-span-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-[#C6A77D] block">
            {project.category} • {project.projectNature}
          </span>
          <h1 className="font-editorial text-5xl sm:text-7xl text-[#F5F3EF]">
            {project.title}
          </h1>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end">
          <MagneticButton href={project.liveUrl} target="_blank" rel="noopener noreferrer" variant="primary">
            VISIT LIVE WEBSITE
            <ExternalLink className="w-4 h-4" />
          </MagneticButton>
        </div>
      </div>

      {/* Large Hero Preview */}
      <div className="mb-16">
        <ProjectVisualFrame project={project} />
      </div>

      {/* Structured Case Study Narrative */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-20 border-b border-white/10">
        <div className="lg:col-span-4 space-y-6">
          <div className="p-6 bg-[#101010] border border-white/10 rounded-2xl space-y-4">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#A09D98] block">Project Classification</span>
              <span className="text-sm text-[#F5F3EF] font-medium">{project.projectNature}</span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#A09D98] block">Live URL</span>
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-[#C6A77D] hover:underline break-all">
                {project.liveUrl}
              </a>
            </div>
            <div>
              <span className="text-xs uppercase tracking-wider text-[#A09D98] block mb-2">Verified Stack & Focus</span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-[#171717] border border-white/10 rounded text-xs text-[#F5F3EF]">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 bg-[#171717] border border-[#C6A77D]/30 rounded-2xl space-y-4">
            <h3 className="font-editorial text-2xl text-[#F5F3EF]">Want a similar level of craft for your business?</h3>
            <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary" className="w-full justify-center">
              BOOK A DISCOVERY CALL
            </MagneticButton>
          </div>
        </div>

        <div className="lg:col-span-8 space-y-10">
          <div>
            <h2 className="font-editorial text-3xl text-[#F5F3EF] mb-3">01. Project Overview</h2>
            <p className="text-base text-[#A09D98] leading-relaxed">{project.overview}</p>
          </div>
          <div>
            <h2 className="font-editorial text-3xl text-[#F5F3EF] mb-3">02. Core Requirements</h2>
            <p className="text-base text-[#A09D98] leading-relaxed">{project.requirements}</p>
          </div>
          <div>
            <h2 className="font-editorial text-3xl text-[#F5F3EF] mb-3">03. Design Direction</h2>
            <p className="text-base text-[#A09D98] leading-relaxed">{project.designDirection}</p>
          </div>
          <div>
            <h2 className="font-editorial text-3xl text-[#F5F3EF] mb-3">04. Development Approach</h2>
            <p className="text-base text-[#A09D98] leading-relaxed">{project.developmentApproach}</p>
          </div>
          <div>
            <h2 className="font-editorial text-3xl text-[#F5F3EF] mb-3">05. Final Implementation</h2>
            <p className="text-base text-[#A09D98] leading-relaxed">{project.implementation}</p>
          </div>
        </div>
      </div>

      {/* Other Projects */}
      <div className="pt-16">
        <h3 className="font-editorial text-3xl text-[#F5F3EF] mb-8">More Selected Projects</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {portfolio.filter(p => p.id !== project.id).map(other => (
            <div key={other.id} onClick={() => navigateTo('case-study', other.id)} className="cursor-pointer space-y-3">
              <ProjectVisualFrame project={other} compact />
              <div className="flex justify-between items-center">
                <h4 className="font-editorial text-2xl text-[#F5F3EF]">{other.title}</h4>
                <span className="text-xs uppercase tracking-wider text-[#C6A77D]">Read Case Study →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// ABOUT STUDIO VIEW (/about)
// ============================================================================
function AboutView({ navigateTo }) {
  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
      <div className="max-w-4xl mb-20">
        <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-4">
          About Built With Noor
        </span>
        <h1 className="font-editorial text-5xl sm:text-6xl lg:text-7xl leading-[0.98] text-[#F5F3EF] mb-8">
          THOUGHTFUL DESIGN.
          <br />
          PURPOSEFUL DEVELOPMENT.
        </h1>
        <p className="text-xl sm:text-2xl text-[#F5F3EF]/90 leading-relaxed font-light">
          Built With Noor is an independent digital studio focused on creating thoughtful, high-quality digital experiences. We combine design, technology, and strategy to help businesses establish a stronger online presence.
        </p>
      </div>

      {/* Philosophy, Design & Engineering Pillars */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pb-20 border-b border-white/10">
        <div className="p-8 bg-[#101010] border border-white/10 rounded-2xl space-y-4">
          <span className="font-mono-code text-xs text-[#C6A77D]">01 / PHILOSOPHY</span>
          <h2 className="font-editorial text-3xl text-[#F5F3EF]">Clarity Over Noise</h2>
          <p className="text-sm text-[#A09D98] leading-relaxed">
            Great digital products do not rely on visual clutter. We strip away unnecessary distractions so your message, craftsmanship, and value proposition command immediate attention.
          </p>
        </div>

        <div className="p-8 bg-[#101010] border border-white/10 rounded-2xl space-y-4">
          <span className="font-mono-code text-xs text-[#C6A77D]">02 / DESIGN APPROACH</span>
          <h2 className="font-editorial text-3xl text-[#F5F3EF]">Editorial Precision</h2>
          <p className="text-sm text-[#A09D98] leading-relaxed">
            Every interface is built on balanced typographic scale, deliberate negative space, and intuitive user journeys tailored specifically to your customers.
          </p>
        </div>

        <div className="p-8 bg-[#101010] border border-white/10 rounded-2xl space-y-4">
          <span className="font-mono-code text-xs text-[#C6A77D]">03 / DEVELOPMENT</span>
          <h2 className="font-editorial text-3xl text-[#F5F3EF]">Modern Engineering</h2>
          <p className="text-sm text-[#A09D98] leading-relaxed">
            We build with modern web standards—prioritizing fast load times, responsive adaptability across all screen sizes, clean SEO structure, and reliable security.
          </p>
        </div>
      </div>

      {/* Working Process */}
      <div className="py-20 border-b border-white/10">
        <h2 className="font-editorial text-4xl sm:text-5xl text-[#F5F3EF] mb-12">How We Work With Clients</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { num: "01", title: "Discovery & Strategy", desc: "Understanding your business model, audience expectations, and project requirements." },
            { num: "02", title: "Architecture & Design", desc: "Crafting wireframes, visual direction, and responsive interface layouts for review." },
            { num: "03", title: "Engineering & Motion", desc: "Building clean, fast production code with purposeful interactive details." },
            { num: "04", title: "Launch & Ongoing Care", desc: "Rigorous cross-device testing, smooth deployment, and optional monthly maintenance." }
          ].map((step) => (
            <div key={step.num} className="p-6 bg-[#171717] border border-white/10 rounded-xl space-y-3">
              <span className="font-mono-code text-xs text-[#C6A77D]">{step.num}</span>
              <h3 className="text-lg font-semibold text-[#F5F3EF]">{step.title}</h3>
              <p className="text-sm text-[#A09D98] leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="pt-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div>
          <h2 className="font-editorial text-3xl sm:text-4xl text-[#F5F3EF]">Ready to discuss your website?</h2>
          <p className="text-sm text-[#A09D98] mt-1">Schedule a discovery call or send us your project brief.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary">
            BOOK A DISCOVERY CALL
          </MagneticButton>
          <MagneticButton onClick={() => navigateTo('contact')} variant="secondary">
            CONTACT STUDIO
          </MagneticButton>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// CONTACT VIEW (/contact)
// ============================================================================
function ContactView({ recordInquiry, showToast, navigateTo }) {
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    businessName: '',
    projectType: 'Website Design & Development',
    estimatedBudget: '$3,000 – $5,000',
    timeline: '4–6 Weeks',
    description: '',
    honeypot: '' // Spam protection field
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (form.honeypot) return; // Silently drop bot submissions
    if (!form.fullName.trim() || !form.email.trim() || !form.description.trim()) {
      showToast("Please complete all required fields.", "error");
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      recordInquiry({
        fullName: form.fullName,
        email: form.email,
        businessName: form.businessName || "Not specified",
        projectType: form.projectType,
        estimatedBudget: form.estimatedBudget,
        timeline: form.timeline,
        description: form.description,
        source: "Contact Page Form"
      });
      setSubmitting(false);
      setSubmitted(true);
      showToast("Your inquiry has been received. We will respond within one business day.");
    }, 450);
  };

  return (
    <div className="pt-32 pb-24 max-w-7xl mx-auto px-6 lg:px-10">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Info Column */}
        <div className="lg:col-span-5 space-y-8">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#C6A77D] block mb-4">
              Initiate a Conversation
            </span>
            <h1 className="font-editorial text-5xl sm:text-6xl leading-[0.98] text-[#F5F3EF] mb-6">
              LET&apos;S BUILD SOMETHING REMARKABLE.
            </h1>
            <p className="text-base text-[#A09D98] leading-relaxed">
              Share your project details using the form, or book a discovery call directly on Cal.com to discuss your goals live.
            </p>
          </div>

          <div className="p-6 bg-[#101010] border border-white/10 rounded-2xl space-y-5">
            <div>
              <span className="text-xs uppercase tracking-wider text-[#C6A77D] block mb-2">Direct Scheduling</span>
              <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary" className="w-full justify-center">
                BOOK A DISCOVERY CALL
                <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-3 text-sm">
              <div className="flex items-center gap-3 text-[#F5F3EF]">
                <Mail className="w-4 h-4 text-[#C6A77D]" />
                <a href={`mailto:${CONFIG.contactEmail}`} className="hover:text-[#C6A77D]">
                  {CONFIG.contactEmail}
                </a>
              </div>
              <div className="flex items-center gap-3 text-[#F5F3EF]">
                <Calendar className="w-4 h-4 text-[#C6A77D]" />
                <a href={CONFIG.calBookingUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#C6A77D]">
                  cal.com/buildwithnoor/book-a-meeting
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column */}
        <div className="lg:col-span-7 bg-[#101010] border border-white/12 rounded-2xl p-6 sm:p-10">
          {submitted ? (
            <div className="py-12 text-center space-y-6">
              <CheckCircle2 className="w-12 h-12 text-[#C6A77D] mx-auto" />
              <h2 className="font-editorial text-4xl text-[#F5F3EF]">Inquiry Submitted</h2>
              <p className="text-base text-[#A09D98] max-w-md mx-auto">
                Thank you for reaching out to Built With Noor. Your inquiry is saved in our studio dashboard, and you can also lock in a time on Cal.com below.
              </p>
              <div className="flex flex-wrap justify-center gap-4 pt-2">
                <MagneticButton onClick={() => navigateTo('book-a-call')} variant="primary">
                  BOOK A DISCOVERY CALL
                </MagneticButton>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setForm({ ...form, description: '' });
                  }}
                  className="text-xs uppercase tracking-wider text-[#A09D98] hover:text-white px-4 py-2"
                >
                  Send Another Message
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Honeypot anti-spam */}
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={form.honeypot}
                onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                    placeholder="you@company.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Business Name</label>
                  <input
                    type="text"
                    value={form.businessName}
                    onChange={(e) => setForm({ ...form, businessName: e.target.value })}
                    className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                    placeholder="Company or brand"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Project Type</label>
                  <select
                    value={form.projectType}
                    onChange={(e) => setForm({ ...form, projectType: e.target.value })}
                    className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  >
                    <option>Website Design & Development</option>
                    <option>E-Commerce Development</option>
                    <option>Website Redesign</option>
                    <option>UI/UX Design</option>
                    <option>Website Maintenance</option>
                    <option>Custom Web Application</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Estimated Budget</label>
                  <select
                    value={form.estimatedBudget}
                    onChange={(e) => setForm({ ...form, estimatedBudget: e.target.value })}
                    className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  >
                    <option>$1,500 – $3,000</option>
                    <option>$3,000 – $5,000</option>
                    <option>$5,000 – $8,500</option>
                    <option>$8,500+</option>
                    <option>Monthly Maintenance Plan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Preferred Timeline</label>
                  <select
                    value={form.timeline}
                    onChange={(e) => setForm({ ...form, timeline: e.target.value })}
                    className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  >
                    <option>2–4 Weeks</option>
                    <option>4–6 Weeks</option>
                    <option>6–10 Weeks</option>
                    <option>Flexible</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">Project Description *</label>
                <textarea
                  rows={4}
                  required
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-[#080808] border border-white/15 rounded-lg px-4 py-3 text-sm text-[#F5F3EF] focus:border-[#C6A77D] focus:outline-none"
                  placeholder="Tell us about your project goals, target audience, and key requirements..."
                />
              </div>

              <MagneticButton type="submit" variant="primary" className="w-full justify-center">
                {submitting ? 'SENDING INQUIRY...' : 'SUBMIT PROJECT INQUIRY'}
                <Send className="w-4 h-4" />
              </MagneticButton>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// LEGAL VIEWS (PRIVACY POLICY & TERMS OF SERVICE)
// ============================================================================
function LegalView({ type, navigateTo }) {
  const isPrivacy = type === 'privacy';
  return (
    <div className="pt-32 pb-24 max-w-3xl mx-auto px-6 lg:px-10 space-y-8">
      <button onClick={() => navigateTo('home')} className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#C6A77D]">
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </button>
      <h1 className="font-editorial text-5xl text-[#F5F3EF]">
        {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
      </h1>
      <div className="space-y-4 text-sm text-[#A09D98] leading-relaxed">
        {isPrivacy ? (
          <>
            <p>Built With Noor respects your privacy and collects only the contact and project details you voluntarily submit through our inquiry forms, project configurator, or discovery booking links.</p>
            <p>Submitted inquiry records are used solely to evaluate project requirements, prepare proposals, and communicate regarding requested digital design and development services.</p>
            <p>Discovery call scheduling is powered by Cal.com. Please refer to Cal.com&apos;s privacy documentation when booking a time slot directly through their interface.</p>
          </>
        ) : (
          <>
            <p>All project estimates generated by our online Pricing Estimator are non-binding planning figures. Final project scope, deliverables, timelines, and fees are governed by a mutually signed project proposal.</p>
            <p>Monthly website maintenance packages renew monthly and cover technical updates, backups, monitoring, and agreed support hours as outlined in your selected tier.</p>
          </>
        )}
      </div>
    </div>
  );
}