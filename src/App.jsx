import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Check,
  Calendar,
  Menu,
  X,
  ExternalLink,
  CheckCircle2,
  AlertCircle,
  Send,
  Mail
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
  contactEndpoint: "/.netlify/functions/contact"
};

// ============================================================================
// INITIAL CONTENT & CONFIGURABLE PRICING RULES
// ============================================================================
const INITIAL_SERVICES = [
  {
    id: "website-design",
    number: "01",
    title: "Website Design",
    shortDesc: "Premium interface design, user experience, responsive layouts, and visual direction.",
    fullDesc:
      "We craft bespoke digital flagships rooted in editorial precision, clear brand positioning, and conversion psychology. Every layout is engineered to build immediate credibility and guide visitors effortlessly toward action.",
    benefits: [
      "Distinctive visual identity that separates your business from generic competitors",
      "Conversion-focused information architecture and intentional user journeys",
      "Responsive precision across mobile, tablet, and ultra-wide displays",
      "Comprehensive design system with reusable tokens and components"
    ],
    process: [
      { step: "Discovery & Brand Alignment", detail: "Auditing positioning, audience psychology, and business objectives." },
      { step: "Wireframing & Architecture", detail: "Structuring page hierarchies and conversion pathways before visual styling." },
      { step: "Editorial Visual Direction", detail: "Establishing typography, color harmony, motion language, and key layouts." },
      { step: "Design System Handoff", detail: "Delivering production-ready component libraries and interactive prototypes." }
    ],
    baseEstimate: 2800
  },
  {
    id: "website-development",
    number: "02",
    title: "Website Development",
    shortDesc: "Modern, responsive, performance-focused websites engineered with clean architecture.",
    fullDesc:
      "We build fast, resilient, and scalable web applications using modern frameworks like React, Vite, Next.js, and Tailwind CSS. Every line of code is written for performance, responsiveness, and long-term maintainability.",
    benefits: [
      "Fast load times and smooth interactions across modern devices",
      "Semantic structure, clean state management, and maintainable components",
      "Purposeful motion and interactive polish that respects reduced-motion preferences",
      "Easy-to-extend architecture ready for future integrations"
    ],
    process: [
      { step: "Technical Architecture", detail: "Selecting the right structure, state flow, and deployment setup." },
      { step: "Frontend Engineering", detail: "Translating layouts into clean, responsive React components." },
      { step: "Motion & Micro-interactions", detail: "Adding subtle hover, transition, and navigation feedback." },
      { step: "QA & Launch", detail: "Testing across screen sizes and deploying to production." }
    ],
    baseEstimate: 3500
  },
  {
    id: "ecommerce-development",
    number: "03",
    title: "E-Commerce Development",
    shortDesc: "Online stores, product pages, shopping experiences, cart functionality, and checkout flows.",
    fullDesc:
      "Digital storefronts designed to present products clearly while keeping browsing and inquiry/checkout flows straightforward on desktop and mobile.",
    benefits: [
      "Structured product and collection layouts that highlight key details",
      "Mobile-first shopping flows with clear calls to action",
      "Scalable catalog organization and variant presentation",
      "Smooth handoff to payment and order workflows"
    ],
    process: [
      { step: "Catalog & Storefront Strategy", detail: "Structuring collections, product cards, and buyer journeys." },
      { step: "UX & Layout Design", detail: "Crafting clear product views and low-friction actions." },
      { step: "Storefront Integration", detail: "Connecting storefront features, links, and inquiry channels." },
      { step: "Testing & Launch", detail: "Verifying mobile and desktop behavior before going live." }
    ],
    baseEstimate: 5200
  },
  {
    id: "ui-ux-design",
    number: "04",
    title: "UI/UX Design",
    shortDesc: "User research, wireframes, interaction design, prototypes, and interface systems.",
    fullDesc:
      "Clear interface design that turns complex offerings into structured, easy-to-scan digital experiences for businesses and founders.",
    benefits: [
      "Clear visual hierarchy that helps visitors find what they need quickly",
      "Consistent typography, spacing, and surface contrast",
      "Interactive flows tailored to real user tasks",
      "Accessible contrast and readable proportions"
    ],
    process: [
      { step: "Audit & User Flow", detail: "Mapping out key pages, actions, and visitor questions." },
      { step: "Layout Structure", detail: "Organizing sections, cards, and navigation pathways." },
      { step: "Visual System", detail: "Refining palette, typography, and component states." },
      { step: "Refinement & Handoff", detail: "Polishing responsive details for production." }
    ],
    baseEstimate: 3000
  },
  {
    id: "website-redesign",
    number: "05",
    title: "Website Redesign",
    shortDesc: "Transform outdated websites into modern, authoritative digital experiences.",
    fullDesc:
      "When your current site no longer matches the quality of your work, a focused redesign sharpens positioning, improves readability, and makes it easier for visitors to reach out.",
    benefits: [
      "Stronger first impression and clearer brand positioning",
      "Cleaner mobile layout and modern visual rhythm",
      "Better-organized service and project information",
      "Direct inquiry and booking actions"
    ],
    process: [
      { step: "Current Site Review", detail: "Identifying layout bottlenecks and unclear messaging." },
      { step: "Content & Structure Reset", detail: "Grouping services, work, and contact options cleanly." },
      { step: "Design & Build", detail: "Implementing the updated interface and components." },
      { step: "Launch & Verification", detail: "Checking links, forms, and responsiveness after deploy." }
    ],
    baseEstimate: 3400
  },
  {
    id: "website-maintenance",
    number: "06",
    title: "Website Maintenance",
    shortDesc: "Ongoing updates, technical support, content edits, and steady improvements.",
    fullDesc:
      "Keep your site current as your services, portfolio, and goals evolve—without having to troubleshoot updates on your own.",
    benefits: [
      "Timely text, project, and pricing updates",
      "Ongoing UI and layout polish",
      "Form and link health checks",
      "Direct support channel for quick changes"
    ],
    process: [
      { step: "Baseline Check", detail: "Reviewing current pages, forms, and live links." },
      { step: "Requested Updates", detail: "Applying content, section, and visual refinements." },
      { step: "Quality Check", detail: "Verifying desktop and mobile views after changes." },
      { step: "Ongoing Iteration", detail: "Supporting steady improvements month to month." }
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
    summary:
      "A modern agricultural and dairy enterprise web experience combining clean product storytelling, supply-chain transparency, and responsive editorial layout.",
    overview:
      "Dairy Pro demonstrates how food and production brands can present product information and operational credibility through a clean, structured web layout.",
    requirements:
      "Present offerings clearly, highlight quality details, and provide an intuitive browsing experience across desktop and mobile.",
    designDirection:
      "Structured grid hierarchy, clear typography, generous spacing, and focused visual cards.",
    developmentApproach:
      "Built with semantic responsive components, smooth transitions, and clear navigation.",
    implementation:
      "Deployed as a responsive showcase site with direct access to the live preview.",
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive UI"],
    palette: ["#1A241B", "#C6A77D", "#F5F3EF"]
  },
  {
    id: "vivid",
    title: "VIVID",
    category: "Creative Digital Experience",
    liveUrl: "https://vivid-prev.netlify.app/",
    year: "2025",
    projectNature: "Interactive Visual Showcase",
    summary:
      "A bold, high-contrast digital showcase focused on expressive typography, visual pacing, and interactive layout presentation.",
    overview:
      "Vivid pairs dark editorial surfaces with champagne-gold accents and structured section pacing.",
    requirements:
      "Create a strong visual presence while keeping navigation clear and responsive across viewports.",
    designDirection:
      "High-contrast dark surfaces, sharp display headings, and deliberate whitespace.",
    developmentApproach:
      "Modular React sections with smooth interactive states and responsive scaling.",
    implementation:
      "Published as a live interactive preview build.",
    technologies: ["React", "Tailwind CSS", "Responsive Grid"],
    palette: ["#0D0D10", "#C6A77D", "#E5E2DC"]
  },
  {
    id: "mm-book-palace",
    title: "MM BOOK PALACE",
    category: "E-Commerce & Online Bookstore",
    liveUrl: "https://mmbookpalace.com/",
    year: "2025",
    projectNature: "Commercial E-Commerce Platform",
    summary:
      "An online bookstore experience built to help readers browse titles and categories cleanly across devices.",
    overview:
      "Focused on clear catalog presentation, readable typography, and straightforward navigation for shoppers.",
    requirements:
      "Organize titles cleanly, support mobile shoppers, and keep browsing simple.",
    designDirection:
      "Clean catalog cards, clear hierarchy, and distraction-free navigation.",
    developmentApproach:
      "Responsive storefront layout designed for fast browsing and clear calls to action.",
    implementation:
      "Live online storefront serving visitors.",
    technologies: ["E-Commerce UX", "Catalog Layout", "Responsive UI"],
    palette: ["#191614", "#C6A77D", "#F5F3EF"]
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
  rangeSpread: 0.18
};

const INITIAL_MAINTENANCE_PACKAGES = [
  {
    id: "basic",
    name: "BASIC",
    subtitle: "Essential Updates & Care",
    price: 290,
    billing: "/ month",
    description: "Steady monthly support for routine text, image, and section updates.",
    included: [
      "Up to 1 hour of content & layout edits/mo",
      "Link, form, and mobile responsiveness checks",
      "Monthly progress summary",
      "Email & WhatsApp support"
    ],
    excluded: [
      "Full multi-page redesigns",
      "New custom web applications"
    ]
  },
  {
    id: "growth",
    name: "GROWTH",
    subtitle: "Active Improvements & Support",
    price: 590,
    billing: "/ month",
    featured: true,
    description: "Ideal for businesses publishing regular updates and refining landing pages.",
    included: [
      "Up to 4 hours of design & frontend updates/mo",
      "New landing sections & portfolio additions",
      "Form & contact flow verification",
      "Priority response"
    ],
    excluded: [
      "Complete ground-up rebuilds"
    ]
  },
  {
    id: "premium",
    name: "PREMIUM",
    subtitle: "Ongoing Design & Build Partner",
    price: 1150,
    billing: "/ month",
    description: "Higher monthly capacity for continuous site improvements and new feature sections.",
    included: [
      "Up to 10 hours of design & dev updates/mo",
      "Conversion & layout refinements",
      "Priority turnaround on requests",
      "Regular check-ins"
    ],
    excluded: [
      "Third-party domain or hosting billing"
    ]
  }
];

// ============================================================================
// THREE.JS HERO ACCENT
// ============================================================================
const HeroThreeCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let animationFrameId;
    let renderer, scene, camera, group, wireframeMesh, coreMesh, ringMesh;
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const initThree = () => {
      const THREE = window.THREE;
      if (!THREE || !container) return;

      const width = container.clientWidth || 440;
      const height = container.clientHeight || 440;

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.z = 6;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.innerHTML = '';
      container.appendChild(renderer.domElement);

      group = new THREE.Group();
      scene.add(group);

      const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
      scene.add(ambientLight);

      const goldLight = new THREE.PointLight(0xC6A77D, 2.2, 20);
      goldLight.position.set(4, 3, 4);
      scene.add(goldLight);

      const coreGeo = new THREE.IcosahedronGeometry(1.4, 1);
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0x161616,
        metalness: 0.8,
        roughness: 0.25,
        flatShading: true
      });
      coreMesh = new THREE.Mesh(coreGeo, coreMat);
      group.add(coreMesh);

      const wireGeo = new THREE.IcosahedronGeometry(1.72, 1);
      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xC6A77D,
        wireframe: true,
        transparent: true,
        opacity: 0.35
      });
      wireframeMesh = new THREE.Mesh(wireGeo, wireMat);
      group.add(wireframeMesh);

      const ringGeo = new THREE.TorusGeometry(2.25, 0.012, 16, 100);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0xC6A77D,
        transparent: true,
        opacity: 0.45
      });
      ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.rotation.x = Math.PI / 2.6;
      group.add(ringMesh);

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
          ringMesh.rotation.z += 0.002;
          targetX += (mouseX * 0.4 - targetX) * 0.05;
          targetY += (-mouseY * 0.4 - targetY) * 0.05;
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
      className="w-full h-[320px] sm:h-[420px] lg:h-[480px] flex items-center justify-center select-none"
      aria-label="3D geometric emblem"
    />
  );
};

// ============================================================================
// REUSABLE BUTTON & PROJECT CARD FRAME
// ============================================================================
const ActionButton = ({ children, onClick, variant = "primary", className = "", type = "button", href, target, rel, disabled = false }) => {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs sm:text-sm font-medium tracking-[0.12em] uppercase transition-colors duration-200 rounded-full cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary: "bg-[#C6A77D] text-[#080808] hover:bg-[#d6ba93] font-semibold",
    secondary: "bg-transparent text-[#F5F3EF] border border-white/20 hover:border-[#C6A77D] hover:text-[#C6A77D]",
    subtle: "bg-[#171717] text-[#F5F3EF] border border-white/10 hover:border-[#C6A77D]/60"
  };

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        onClick={onClick}
        className={`${baseStyles} ${variants[variant]} ${className}`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const ProjectVisualFrame = ({ project, compact = false }) => (
  <div className={`relative w-full ${compact ? 'aspect-[16/10]' : 'aspect-[16/9]'} bg-[#101010] border border-white/10 overflow-hidden rounded-xl`}>
    <div className="absolute inset-4 sm:inset-7 bg-[#080808] border border-white/15 rounded-lg flex flex-col overflow-hidden">
      <div className="h-8 px-4 border-b border-white/10 flex items-center justify-between bg-[#121212]">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-white/20" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#C6A77D]/60" />
        </div>
        <span className="text-[11px] font-mono text-[#A09D98] truncate max-w-[200px]">
          {project.liveUrl.replace('https://', '')}
        </span>
        <span className="text-[10px] uppercase tracking-widest text-[#C6A77D] hidden sm:inline">
          {project.year}
        </span>
      </div>

      <div className="flex-1 p-5 sm:p-7 flex flex-col justify-between">
        <div>
          <span className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#C6A77D] mb-2">
            {project.category}
          </span>
          <h4 className="font-serif text-2xl sm:text-4xl text-[#F5F3EF]">
            {project.title}
          </h4>
        </div>

        <div className="flex flex-wrap gap-2 pt-4">
          {project.technologies.slice(0, 3).map((tech, idx) => (
            <span
              key={idx}
              className="text-[11px] px-2.5 py-1 bg-white/5 border border-white/10 rounded text-[#A09D98]"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [route, setRoute] = useState({ page: 'home', param: null });
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const services = INITIAL_SERVICES;
  const portfolio = INITIAL_PORTFOLIO;
  const pricingConfig = INITIAL_PRICING_CONFIG;
  const maintenancePackages = INITIAL_MAINTENANCE_PACKAGES;

  // Contact / Query Form State (wired to Resend via Netlify Function)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    businessName: '',
    projectType: 'New website',
    message: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // { type: 'success' | 'error', text: string }

  // Configurator State
  const [calcState, setCalcState] = useState({
    businessType: "Small business",
    projectType: "New website",
    pages: "4–6",
    features: ["Contact forms"],
    timeline: "4–6 Weeks"
  });

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4500);
  };

  const navigateTo = (page, param = null) => {
    setRoute({ page, param });
    setMobileMenuOpen(false);
    setSubmitStatus(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const estimatedRange = useMemo(() => {
    const base = pricingConfig.projectBasePrices[calcState.projectType] || 2500;
    const bizMult = pricingConfig.businessMultipliers[calcState.businessType] || 1;
    const pageMult = pricingConfig.pageMultipliers[calcState.pages] || 1;
    const featuresTotal = calcState.features.reduce(
      (sum, feat) => sum + (pricingConfig.featurePrices[feat] || 0),
      0
    );
    const raw = (base + featuresTotal) * bizMult * pageMult;
    const low = Math.round((raw * (1 - pricingConfig.rangeSpread)) / 50) * 50;
    const high = Math.round((raw * (1 + pricingConfig.rangeSpread)) / 50) * 50;
    return { low, high, formatted: `${pricingConfig.currency}${low.toLocaleString()} – ${pricingConfig.currency}${high.toLocaleString()}` };
  }, [calcState, pricingConfig]);

  const toggleFeature = (feature) => {
    setCalcState((prev) => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter((f) => f !== feature)
        : [...prev.features, feature]
    }));
  };

  // Sends query to Netlify Function -> Resend
  const handleSendQuery = async (e) => {
    e.preventDefault();
    setSubmitStatus(null);

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus({
        type: 'error',
        text: 'Please fill in your name, email address, and project message.'
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(CONFIG.contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          businessName: formData.businessName.trim(),
          projectType: formData.projectType,
          message: formData.message.trim()
        })
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || `Request failed (${response.status})`);
      }

      setSubmitStatus({
        type: 'success',
        text: 'Your query was sent. I will reply to your email soon.'
      });
      setFormData({
        name: '',
        email: '',
        businessName: '',
        projectType: 'New website',
        message: ''
      });
      showToast('Query sent successfully.');
    } catch (err) {
      const msg =
        err.message && err.message.includes('404')
          ? 'Form endpoint (/.netlify/functions/contact) was not found. Make sure the Netlify function is deployed.'
          : err.message || 'Could not send your message. Please try again.';
      setSubmitStatus({ type: 'error', text: msg });
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const navItems = [
    { label: 'Work', page: 'work' },
    { label: 'Services', page: 'services' },
    { label: 'Pricing', page: 'pricing' },
    { label: 'About', page: 'about' },
    { label: 'Contact', page: 'contact' }
  ];

  const renderContactForm = () => (
    <form onSubmit={handleSendQuery} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">
            Your Name *
          </label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="Jane Doe"
            className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder:text-white/30 focus:outline-none focus:border-[#C6A77D]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">
            Your Email *
          </label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="jane@company.com"
            className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder:text-white/30 focus:outline-none focus:border-[#C6A77D]"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">
            Business / Brand Name
          </label>
          <input
            type="text"
            value={formData.businessName}
            onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            placeholder="Optional"
            className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder:text-white/30 focus:outline-none focus:border-[#C6A77D]"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">
            Project Type
          </label>
          <select
            value={formData.projectType}
            onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
            className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-[#F5F3EF] focus:outline-none focus:border-[#C6A77D]"
          >
            {Object.keys(pricingConfig.projectBasePrices).map((type) => (
              <option key={type} value={type} className="bg-[#101010]">
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2">
          Project Details / Message *
        </label>
        <textarea
          rows={4}
          required
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell me about what you're building, your goals, and your timeline..."
          className="w-full px-4 py-3 rounded-lg bg-[#080808] border border-white/15 text-[#F5F3EF] placeholder:text-white/30 focus:outline-none focus:border-[#C6A77D]"
        />
      </div>

      {submitStatus && (
        <div
          className={`p-3.5 rounded-lg text-sm flex items-start gap-2.5 border ${
            submitStatus.type === 'success'
              ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-200'
              : 'bg-red-950/50 border-red-500/40 text-red-200'
          }`}
        >
          {submitStatus.type === 'success' ? (
            <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-emerald-400" />
          ) : (
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-400" />
          )}
          <span>{submitStatus.text}</span>
        </div>
      )}

      <ActionButton type="submit" disabled={submitting} className="w-full sm:w-auto">
        <Send className="w-4 h-4" />
        {submitting ? 'Sending...' : 'Send Query'}
      </ActionButton>
    </form>
  );

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F3EF] selection:bg-[#C6A77D] selection:text-[#080808]">
      {/* Toast Notification */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 px-4 py-3 rounded-xl bg-[#171717] border border-[#C6A77D]/40 text-sm text-[#F5F3EF] shadow-xl flex items-center gap-2">
          {toast.type === 'error' ? (
            <AlertCircle className="w-4 h-4 text-red-400" />
          ) : (
            <CheckCircle2 className="w-4 h-4 text-[#C6A77D]" />
          )}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Navigation */}
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-[#080808]/90 backdrop-blur-md border-b border-white/10 py-3.5' : 'py-5'
        }`}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <button
            onClick={() => navigateTo('home')}
            className="text-left font-serif text-lg sm:text-xl tracking-wider text-[#F5F3EF] hover:text-[#C6A77D] transition-colors cursor-pointer"
          >
            {CONFIG.brandName}
          </button>

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => navigateTo(item.page)}
                className={`text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  route.page === item.page ? 'text-[#C6A77D]' : 'text-[#A09D98] hover:text-[#F5F3EF]'
                }`}
              >
                {item.label}
              </button>
            ))}
            <ActionButton
              variant="secondary"
              href={CONFIG.calBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="!px-4 !py-2 !text-[11px]"
            >
              <Calendar className="w-3.5 h-3.5" />
              Book Call
            </ActionButton>
          </nav>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#F5F3EF]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#101010] border-b border-white/10 px-5 py-6 space-y-4">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => navigateTo(item.page)}
                className="block w-full text-left text-sm uppercase tracking-[0.16em] text-[#F5F3EF] py-1"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <ActionButton
                href={CONFIG.calBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full"
              >
                <Calendar className="w-4 h-4" />
                Book a Call
              </ActionButton>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="pt-24">
        {route.page === 'home' && (
          <>
            {/* Hero Section */}
            <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-xs uppercase tracking-[0.22em] text-[#C6A77D]">
                  {CONFIG.tagline}
                </p>
                <h1 className="font-serif text-4xl sm:text-6xl lg:text-[64px] leading-[1.06] tracking-tight text-[#F5F3EF]">
                  Websites &amp; interfaces built for clarity and growth.
                </h1>
                <p className="text-base sm:text-lg text-[#A09D98] max-w-xl leading-relaxed">
                  Independent web design and frontend engineering for founders, brands, and businesses that want a fast, modern digital presence.
                </p>
                <div className="flex flex-wrap gap-3.5 pt-2">
                  <ActionButton onClick={() => navigateTo('contact')}>
                    Start a Project
                    <ArrowRight className="w-4 h-4" />
                  </ActionButton>
                  <ActionButton variant="secondary" onClick={() => navigateTo('work')}>
                    View Work
                  </ActionButton>
                </div>
              </div>

              <div className="lg:col-span-5">
                <HeroThreeCanvas />
              </div>
            </section>

            {/* Selected Work Preview */}
            <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 border-t border-white/10">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#C6A77D] mb-2">Selected Work</p>
                  <h2 className="font-serif text-3xl sm:text-4xl">Recent Builds</h2>
                </div>
                <button
                  onClick={() => navigateTo('work')}
                  className="text-xs uppercase tracking-[0.16em] text-[#C6A77D] hover:underline inline-flex items-center gap-1 cursor-pointer"
                >
                  All Projects <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {portfolio.map((project) => (
                  <div
                    key={project.id}
                    className="bg-[#101010] border border-white/10 rounded-2xl p-4 flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-3">
                      <ProjectVisualFrame project={project} compact />
                      <h3 className="font-serif text-xl">{project.title}</h3>
                      <p className="text-sm text-[#A09D98] leading-relaxed">{project.summary}</p>
                    </div>
                    <div className="flex items-center justify-between pt-2 border-t border-white/10">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs uppercase tracking-wider text-[#C6A77D] inline-flex items-center gap-1 hover:underline"
                      >
                        Live Site <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                      <button
                        onClick={() => navigateTo('project', project.id)}
                        className="text-xs uppercase tracking-wider text-[#F5F3EF] hover:text-[#C6A77D] cursor-pointer"
                      >
                        Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Contact Section on Home */}
            <section className="max-w-4xl mx-auto px-5 sm:px-8 py-16 border-t border-white/10">
              <div className="bg-[#101010] border border-white/10 rounded-2xl p-6 sm:p-10">
                <p className="text-xs uppercase tracking-[0.2em] text-[#C6A77D] mb-2">Direct Inquiry</p>
                <h2 className="font-serif text-3xl sm:text-4xl mb-3">Send a Query</h2>
                <p className="text-sm sm:text-base text-[#A09D98] mb-8">
                  Have a website idea, redesign, or question? Send it directly here.
                </p>
                {renderContactForm()}
              </div>
            </section>
          </>
        )}

        {route.page === 'work' && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A77D] mb-2">Portfolio</p>
              <h1 className="font-serif text-4xl sm:text-5xl">Selected Projects</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {portfolio.map((project) => (
                <div key={project.id} className="bg-[#101010] border border-white/10 rounded-2xl p-5 space-y-4">
                  <ProjectVisualFrame project={project} />
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="text-xs uppercase tracking-wider text-[#C6A77D]">{project.category}</span>
                      <h2 className="font-serif text-2xl mt-1">{project.title}</h2>
                    </div>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs uppercase tracking-wider text-[#C6A77D] inline-flex items-center gap-1 hover:underline"
                    >
                      Visit <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                  <p className="text-sm text-[#A09D98] leading-relaxed">{project.summary}</p>
                  <button
                    onClick={() => navigateTo('project', project.id)}
                    className="text-xs uppercase tracking-wider text-[#F5F3EF] hover:text-[#C6A77D] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    Read Case Study <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {route.page === 'project' && (() => {
          const project = portfolio.find((p) => p.id === route.param) || portfolio[0];
          return (
            <section className="max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-8">
              <button
                onClick={() => navigateTo('work')}
                className="text-xs uppercase tracking-wider text-[#A09D98] hover:text-[#F5F3EF] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Back to Work
              </button>
              <div>
                <span className="text-xs uppercase tracking-[0.2em] text-[#C6A77D]">{project.category}</span>
                <h1 className="font-serif text-4xl sm:text-5xl mt-2">{project.title}</h1>
              </div>
              <ProjectVisualFrame project={project} />
              <div className="space-y-5 text-[#A09D98] leading-relaxed">
                <p className="text-[#F5F3EF] text-lg">{project.summary}</p>
                <p><strong className="text-[#F5F3EF]">Overview:</strong> {project.overview}</p>
                <p><strong className="text-[#F5F3EF]">Design Direction:</strong> {project.designDirection}</p>
                <p><strong className="text-[#F5F3EF]">Development Approach:</strong> {project.developmentApproach}</p>
              </div>
              <div className="flex flex-wrap gap-4 pt-2">
                <ActionButton href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Open Live Site <ExternalLink className="w-4 h-4" />
                </ActionButton>
                <ActionButton variant="secondary" onClick={() => navigateTo('contact')}>
                  Request Similar Build
                </ActionButton>
              </div>
            </section>
          );
        })()}

        {route.page === 'services' && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A77D] mb-2">Capabilities</p>
              <h1 className="font-serif text-4xl sm:text-5xl">Services</h1>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((srv) => (
                <div key={srv.id} className="bg-[#101010] border border-white/10 rounded-2xl p-6 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <span className="text-xs font-mono text-[#C6A77D]">{srv.number}</span>
                    <h2 className="font-serif text-2xl">{srv.title}</h2>
                    <p className="text-sm text-[#A09D98] leading-relaxed">{srv.shortDesc}</p>
                    <ul className="space-y-2 pt-2 text-xs text-[#A09D98]">
                      {srv.benefits.slice(0, 3).map((b, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#C6A77D] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ActionButton variant="secondary" onClick={() => navigateTo('contact')} className="w-full">
                    Inquire About {srv.title}
                  </ActionButton>
                </div>
              ))}
            </div>
          </section>
        )}

        {route.page === 'pricing' && (
          <section className="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-16">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#C6A77D] mb-2">Estimates &amp; Care</p>
              <h1 className="font-serif text-4xl sm:text-5xl">Project Estimator &amp; Maintenance</h1>
            </div>

            {/* Interactive Estimator */}
            <div className="bg-[#101010] border border-white/10 rounded-2xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2.5">Project Type</label>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(pricingConfig.projectBasePrices).map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setCalcState({ ...calcState, projectType: type })}
                        className={`px-3.5 py-2 rounded-full text-xs border cursor-pointer ${
                          calcState.projectType === type
                            ? 'bg-[#C6A77D] text-[#080808] border-[#C6A77D] font-semibold'
                            : 'bg-[#171717] text-[#F5F3EF] border-white/10'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2.5">Estimated Pages</label>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(pricingConfig.pageMultipliers).map((pg) => (
                      <button
                        key={pg}
                        type="button"
                        onClick={() => setCalcState({ ...calcState, pages: pg })}
                        className={`px-3.5 py-2 rounded-full text-xs border cursor-pointer ${
                          calcState.pages === pg
                            ? 'bg-[#C6A77D] text-[#080808] border-[#C6A77D] font-semibold'
                            : 'bg-[#171717] text-[#F5F3EF] border-white/10'
                        }`}
                      >
                        {pg} pages
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#A09D98] mb-2.5">Features</label>
                  <div className="flex flex-wrap gap-2">
                    {Object.keys(pricingConfig.featurePrices).map((feat) => {
                      const active = calcState.features.includes(feat);
                      return (
                        <button
                          key={feat}
                          type="button"
                          onClick={() => toggleFeature(feat)}
                          className={`px-3.5 py-2 rounded-full text-xs border cursor-pointer ${
                            active
                              ? 'bg-[#C6A77D]/20 text-[#C6A77D] border-[#C6A77D]'
                              : 'bg-[#171717] text-[#A09D98] border-white/10'
                          }`}
                        >
                          {feat}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#080808] border border-white/10 rounded-xl p-6 flex flex-col justify-between gap-6">
                <div className="space-y-2">
                  <span className="text-xs uppercase tracking-widest text-[#C6A77D]">Estimated Range</span>
                  <p className="font-serif text-3xl sm:text-4xl text-[#F5F3EF]">{estimatedRange.formatted}</p>
                  <p className="text-xs text-[#A09D98]">
                    Ballpark estimate for {calcState.projectType} ({calcState.pages} pages). Final scope is confirmed after a quick call.
                  </p>
                </div>
                <ActionButton
                  onClick={() => {
                    setFormData((prev) => ({
                      ...prev,
                      projectType: calcState.projectType,
                      message: `Interested in ${calcState.projectType} (${calcState.pages} pages). Features: ${calcState.features.join(', ') || 'None'}. Estimated range: ${estimatedRange.formatted}.`
                    }));
                    navigateTo('contact');
                  }}
                  className="w-full"
                >
                  Send This Estimate as a Query
                </ActionButton>
              </div>
            </div>

            {/* Maintenance Packages */}
            <div className="space-y-6">
              <h2 className="font-serif text-3xl">Monthly Care Plans</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {maintenancePackages.map((pkg) => (
                  <div
                    key={pkg.id}
                    className={`rounded-2xl p-6 border flex flex-col justify-between gap-6 ${
                      pkg.featured ? 'bg-[#141414] border-[#C6A77D]' : 'bg-[#101010] border-white/10'
                    }`}
                  >
                    <div className="space-y-3">
                      <span className="text-xs uppercase tracking-widest text-[#C6A77D]">{pkg.name}</span>
                      <p className="font-serif text-3xl">
                        ${pkg.price} <span className="text-sm font-sans text-[#A09D98]">{pkg.billing}</span>
                      </p>
                      <p className="text-sm text-[#A09D98]">{pkg.description}</p>
                      <ul className="space-y-2 pt-2 text-xs text-[#F5F3EF]">
                        {pkg.included.map((item, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <Check className="w-3.5 h-3.5 text-[#C6A77D] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ActionButton variant="secondary" onClick={() => navigateTo('contact')} className="w-full">
                      Choose {pkg.name}
                    </ActionButton>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {route.page === 'about' && (
          <section className="max-w-4xl mx-auto px-5 sm:px-8 py-12 space-y-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#C6A77D]">About</p>
            <h1 className="font-serif text-4xl sm:text-5xl">{CONFIG.brandName}</h1>
            <p className="text-base sm:text-lg text-[#A09D98] leading-relaxed">
              Built With Noor is an independent web design and development studio focused on clean interfaces, responsive layouts, and reliable execution for businesses and creators.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <ActionButton onClick={() => navigateTo('contact')}>Get in Touch</ActionButton>
              <ActionButton variant="secondary" href={CONFIG.calBookingUrl} target="_blank" rel="noopener noreferrer">
                <Calendar className="w-4 h-4" /> Book a Meeting
              </ActionButton>
            </div>
          </section>
        )}

        {route.page === 'contact' && (
          <section className="max-w-5xl mx-auto px-5 sm:px-8 py-12 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-[#C6A77D] mb-2">Contact</p>
                <h1 className="font-serif text-4xl">Let&apos;s Work Together</h1>
                <p className="text-sm text-[#A09D98] mt-3 leading-relaxed">
                  Send your project query through the form or book a call directly.
                </p>
              </div>
              <div className="bg-[#101010] border border-white/10 rounded-2xl p-5 space-y-4 text-sm">
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#C6A77D]" />
                  <a href={`mailto:${CONFIG.contactEmail}`} className="text-[#F5F3EF] hover:text-[#C6A77D]">
                    {CONFIG.contactEmail}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#C6A77D]" />
                  <a
                    href={CONFIG.calBookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F5F3EF] hover:text-[#C6A77D]"
                  >
                    Schedule a Call on Cal.com
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#101010] border border-white/10 rounded-2xl p-6 sm:p-8">
              {renderContactForm()}
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 mt-20 py-10">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A09D98]">
          <p>{CONFIG.brandName} — {CONFIG.tagline}</p>
          <div className="flex items-center gap-6">
            <button onClick={() => navigateTo('work')} className="hover:text-[#F5F3EF] cursor-pointer">Work</button>
            <button onClick={() => navigateTo('services')} className="hover:text-[#F5F3EF] cursor-pointer">Services</button>
            <button onClick={() => navigateTo('contact')} className="hover:text-[#F5F3EF] cursor-pointer">Contact</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
