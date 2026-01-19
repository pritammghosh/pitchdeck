import React from 'react';
import { SlideContent, SlideType } from './types';
import { 
  WifiOff, 
  Languages, 
  Smartphone, 
  GraduationCap, 
  Gem, 
  Store, 
  Landmark, 
  Database, 
  Rocket, 
  IndianRupee, 
  Users,
  Target,
  ShieldCheck,
  TrendingUp,
  MapPin,
  Cpu
} from 'lucide-react';

export const SLIDES: SlideContent[] = [
  {
    id: '01-opening',
    type: SlideType.TITLE,
    title: "DEVARTHA STUDIO",
    subtitle: "The Digital Execution Partner for Assam's MSMEs",
    description: "Building the digital operating system for the 6.62 Lakh underserved businesses in the region.",
    image: "" // Handled by AbstractVisual
  },
  {
    id: '02-problem',
    type: SlideType.BULLET_LEFT_IMG_RIGHT,
    title: "The Digital Vacuum",
    subtitle: "Why Generic SaaS Fails Here",
    description: "70-80% of Assam's MSMEs remain offline. Global tools are too complex; local agencies build static 'zombie' websites.",
    bullets: [
      "Infrastructure: Erratic internet disrupts cloud-only apps.",
      "Trust Gap: 'Tech Fear' & data theft fears halt adoption.",
      "Chaos: Coaching centers lose fees; Jewellers manage on paper.",
      "Language: 38% of entrepreneurs prefer vernacular UI."
    ]
  },
  {
    id: '03-solution',
    type: SlideType.GRID_CARDS,
    title: "Problem-Specific Systems",
    subtitle: "Built for the Reality of Tier-2 Towns",
    cards: [
      { title: "Offline-First", content: "Works fully without internet. Syncs to cloud only when connectivity is restored.", icon: <WifiOff size={24} /> },
      { title: "Vernacular UI", content: "Interfaces in Assamese & Bengali to bridge the digital literacy gap.", icon: <Languages size={24} /> },
      { title: "Mobile-Admin", content: "Full control via smartphone, matching the 73% mobile penetration rate.", icon: <Smartphone size={24} /> },
      { title: "Data Security", content: "Local encryption to address the 'fear of theft' in traditional families.", icon: <ShieldCheck size={24} /> }
    ]
  },
  {
    id: '04-segments',
    type: SlideType.GRID_CARDS,
    title: "Target Segments",
    subtitle: "Phased Go-To-Market Strategy",
    cards: [
      { title: "1. Coaching", content: "The 'Low Hanging Fruit'. Solving fee tracking & student attendance.", icon: <GraduationCap size={24} /> },
      { title: "2. Jewellery", content: "High Value. Custom karat/wastage fields that generic billing lacks.", icon: <Gem size={24} /> },
      { title: "3. Retail", content: "Volume Game. Scan-to-bill & UPI reconciliation for Kirana/Apparel.", icon: <Store size={24} /> },
      { title: "Govt Alignment", content: "Using ONDC integration as a hook for wider market access.", icon: <Landmark size={24} /> }
    ]
  },
  {
    id: '05-market',
    type: SlideType.BIG_NUMBER,
    title: "The Opportunity",
    subtitle: "Assam Ecosystem 2025",
    stat: { value: "6.62 L", label: "MSMEs in Assam" },
    description: "Supported by the ₹397 Cr Assam Startup Policy. We are perfectly positioned to leverage the MASI Grant and Sarothi Scheme."
  },
  {
    id: '06-roadmap',
    type: SlideType.TIMELINE,
    title: "Execution Roadmap",
    subtitle: "Strategic Milestones",
    milestones: [
      { month: "Months 1-3", title: "Capital & Legitimacy", desc: "Secure MASI Grant (₹5L) & Sarothi Loan (₹10L). Partner with 'The Nest' incubator." },
      { month: "Months 3-6", title: "Hyper-Local GTM", desc: "Feet-on-street in Jorhat/Silchar. 10 Pilot Clients. Live Demos to build trust." },
      { month: "Months 6-12", title: "Scale & Sustain", desc: "Reach 100 paying clients. Introduce SaaS recurring model. 99.9% Sync Success." }
    ]
  },
  {
    id: '07-tech',
    type: SlideType.GRID_CARDS,
    title: "Technical Stack",
    subtitle: "Lightweight & Resilient",
    cards: [
      { title: "Frontend", content: "React & Flutter for high-performance cross-platform mobile usage.", icon: <Smartphone size={24} /> },
      { title: "Offline DB", content: "SQLite/PouchDB for robust local data storage without internet.", icon: <Database size={24} /> },
      { title: "Cloud Sync", content: "AWS/Firebase background synchronization when online.", icon: <TrendingUp size={24} /> },
      { title: "Hardware", content: "Optimized for low-spec Android tablets & legacy Windows PCs.", icon: <Cpu size={24} /> }
    ]
  },
  {
    id: '08-funds',
    type: SlideType.CHART_PIE,
    title: "The Ask",
    subtitle: "Seed Funding: ₹15 Lakhs",
    description: "Capital to fuel our core execution team and operational runway for the first 12 months.",
    chartData: [
      { name: "Development", value: 40, color: "#8b5cf6" }, // Violet
      { name: "Sales/Ops", value: 30, color: "#f97316" }, // Orange
      { name: "Marketing", value: 20, color: "#a3e635" }, // Lime
      { name: "Infrastructure", value: 10, color: "#0ea5e9" }  // Blue
    ]
  },
  {
    id: '09-impact',
    type: SlideType.BULLET_RIGHT_IMG_LEFT,
    title: "Impact Vision",
    subtitle: "Beyond Revenue",
    bullets: [
      "Digital Inclusion: Bringing 'last mile' businesses online.",
      "Local Jobs: Creating high-value tech employment in Assam.",
      "Policy Alignment: Supporting Digital India & Startup Assam.",
      "Ecosystem: Reducing dependency on metro-city vendors."
    ]
  },
  {
    id: '10-closing',
    type: SlideType.TITLE,
    title: "EXECUTION READY",
    subtitle: "Devartha Studio",
    description: "We have the product. We know the market. We are ready to scale.",
    image: ""
  },
  {
    id: '11-qa',
    type: SlideType.QA,
    title: "Strategic Q&A",
    subtitle: "Addressing Key Concerns",
    qa: [
      { question: "Why not use Zoho or Tally?", answer: "Too complex and expensive. Our clients need vernacular, simple, offline-first tools." },
      { question: "How do you handle 'Tech Fear'?", answer: "We provide 'Train the Trainer' services. We don't leave until they are comfortable." },
      { question: "Is the market big enough?", answer: "6.62 Lakh MSMEs. Converting just 0.1% creates a sustainable business." },
      { question: "Revenue model?", answer: "Hybrid: One-time Setup Fee (Cash flow) + Monthly Maintenance (Recurring Stability)." }
    ]
  }
];