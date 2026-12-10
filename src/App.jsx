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
  contactEndpoint: "/api/contact",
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

// Helper to send inquiry payloads to the serverless Resend endpoint
async function sendInquiryToResend(payload) {
  const res = await fetch(CONFIG.contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

// ============================================================================
// INITIAL CONTENT & CONFIGURABLE PRICING RULES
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
