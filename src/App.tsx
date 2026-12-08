/// <reference types="vite/client" />
import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Analytics } from '@vercel/analytics/react';
import {
  Mail,
  Phone,
  Github,
  Linkedin,
  MapPin,
  Briefcase,
  GraduationCap,
  ChevronDown,
  Database,
  BarChart,
  TerminalSquare,
  Sun,
  Moon,
  X,
  ArrowUpRight,
  Terminal,
  Server,
  FileSpreadsheet,
  Calculator,
  LineChart,
  Download,
  Workflow,
  Menu,
  Sparkles,
  Brain,
  Code2,
  Globe,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Layers,
  ShieldCheck,
  Smartphone,
  Zap,
  CheckCircle2,
  Rocket,
  Store,
  Bot,
  ExternalLink,
  Gamepad2,
  ArrowRight,
  Play,
  Maximize2,
  Image as ImageIcon
} from 'lucide-react';

const techSkillsData = [
  { name: "UE5 & Blender 5.2", icon: <Gamepad2 className="w-6 h-6" /> },
  { name: "Next.js 14/16 & React", icon: <Globe className="w-6 h-6" /> },
  { name: "TypeScript", icon: <Code2 className="w-6 h-6" /> },
  { name: "MCP & 3D Automation", icon: <Workflow className="w-6 h-6" /> },
  { name: "Tailwind v4 & MUI 6", icon: <Sparkles className="w-6 h-6" /> },
  { name: "Supabase & Postgres", icon: <Database className="w-6 h-6" /> },
  { name: "Node.js & FastAPI", icon: <Server className="w-6 h-6" /> },
  { name: "Claude, Gemini & NVIDIA", icon: <Brain className="w-6 h-6" /> },
  { name: "GLM & Open-Weights", icon: <Bot className="w-6 h-6" /> },
  { name: "ESP32 & MQTT (EMQX)", icon: <Cpu className="w-6 h-6" /> },
  { name: "AWS, Docker & RDS", icon: <Layers className="w-6 h-6" /> },
  { name: "Capacitor & Razorpay", icon: <Smartphone className="w-6 h-6" /> }
];

export interface ProjectMetric {
  label: string;
  value: string;
}

export interface ProjectPreview {
  src: string;
  alt: string;
  caption: string;
}

export type ProjectCategory = 'AI & Agents' | 'Full-Stack SaaS' | 'IoT & 3D';
export type ProjectFilter = 'All' | ProjectCategory;
export type PortfolioView = 'home' | 'projects' | 'experience' | 'services' | 'contact';

const VIEW_TO_HASH: Record<PortfolioView, string> = {
  home: '#home',
  projects: '#projects',
  experience: '#experience',
  services: '#capabilities',
  contact: '#contact'
};

function parseViewFromHash(hash: string): PortfolioView {
  const normalized = hash.replace(/^#\/?/, '').trim().toLowerCase();
  switch (normalized) {
    case 'projects':
      return 'projects';
    case 'experience':
      return 'experience';
    case 'capabilities':
    case 'services':
      return 'services';
    case 'contact':
      return 'contact';
    case 'home':
    case '':
    default:
      return 'home';
  }
}

export interface ProjectItem {
  id: number;
  title: string;
  domain: string;
  role?: string;
  categories: ('AI & Agents' | 'Full-Stack SaaS' | 'IoT & 3D')[];
  tags: string[];
  summary: string[];
  liveLink?: string;
  githubLink?: string;
  videoLink?: string;
  videoLabel?: string;
  previews?: { src: string; alt: string; caption: string }[];
  featuredBadge?: string;
  metrics?: ProjectMetric[];
  deepDiveProblem?: {
    issue: string;
    rootCause: string;
    solution: string;
  };
}

const verifiedProofMetrics = [
  { label: "Google Smart Home", value: "71 / 75 Certified" },
  { label: "LearnTube.ai", value: "10/10 • Top 1%" },
  { label: "StackPharmacy WAN", value: "3,300 Rows / 1.834s" },
  { label: "Test Coverage", value: "200+ Automated" }
];

const projectsData: ProjectItem[] = [
  {
    id: 101,
    title: "Codtrex AI — Boutique AI Engineering Studio",
    domain: "Startup & AI Engineering",
    role: "Founder & Lead AI Engineer",
    categories: ['AI & Agents', 'Full-Stack SaaS'],
    featuredBadge: "Flagship Startup",
    metrics: [
      { label: "Primary Latency", value: "400ms (Groq 70B)" },
      { label: "Failover Gateway", value: "Claude → Gemini → NVIDIA → GLM" },
      { label: "Delivery Velocity", value: "14 - 20 Days MVP" },
      { label: "Protocol Standard", value: "Model Context Protocol (MCP)" }
    ],
    tags: ["Claude", "Gemini", "NVIDIA NIM", "GLM", "React 19", "Tailwind CSS v4", "Supabase", "MCP"],
    liveLink: "https://codtrex.vercel.app",
    previews: [
      {
        src: "/previews/codtrex-live.png",
        alt: "Codtrex AI boutique engineering studio live website screenshot",
        caption: "Codtrex AI Studio — Live Landing & Productized Tiers (codtrex.vercel.app)"
      }
    ],
    summary: [
      "Founded and launched a boutique AI engineering studio delivering production-grade AI MVPs, autonomous agents, and full-stack software in 14-20 days without $15k agency markups.",
      "Engineered multi-provider AI failover gateway (Claude, Gemini, NVIDIA NIM, GLM & Groq Llama 3.3 @ 400ms) with graceful degradation and dynamic Roman Hinglish / English chat assistant.",
      "Architected custom Model Context Protocol (MCP) server pipelines connecting LLMs to live databases and external systems via standardized JSON-RPC 2.0 tool-calling.",
      "Built asynchronous event-driven webhook pipeline: Contact Form → Supabase Database INSERT → Edge Webhook → Telegram instant push (@codtrexbot) + WhatsApp Gateway + Resend glassmorphic transactional emails.",
      "Productized 5 locked service tiers (₹29k AI MVP to ₹80k/mo Dedicated Tech Partner) with an integrated 15% partner commission referral system."
    ],
    deepDiveProblem: {
      issue: "Single-provider LLM dependencies caused intermittent 429 rate-limit drops and high latency variance during peak client production traffic.",
      rootCause: "Commercial frontier LLM endpoints experience latency spikes and strict token-per-minute (TPM) quotas during sudden traffic surges.",
      solution: "Engineered a tiered multi-provider gateway routing requests first to ultra-fast Groq Llama 3.3 (400ms) with automated failover to NVIDIA NIM and OpenAI fallback, delivering 99.9% uptime and sub-second response times."
    }
  },
  {
    id: 104,
    title: "4Layers — Google-Certified Commercial IoT Ecosystem",
    domain: "Commercial IoT & Cloud Infrastructure",
    role: "Lead IoT & Cloud Systems Architect",
    categories: ['IoT & 3D', 'Full-Stack SaaS'],
    featuredBadge: "Official Google Certified",
    metrics: [
      { label: "Google Certification", value: "71 / 75 Tests Passed" },
      { label: "State Synchronization", value: "Zero Divergence" },
      { label: "Channel Sync Engine", value: "Idempotent Sync" },
      { label: "Fleet Rollback", value: "Dual-Bank Range-Resume" }
    ],
    tags: ["ESP32 (C++/FreeRTOS)", "AWS IoT Core (mTLS 8883)", "FastAPI", "Google HomeGraph API", "PostgreSQL (RDS)", "AWS App Runner", "Docker & ECR", "OTA 2.0 Range-Resume"],
    previews: [
      {
        src: "/previews/4layers-architecture.png",
        alt: "4Layers 3-Source Sync IoT & Google HomeGraph architecture diagram",
        caption: "3-Source State Sync Architecture — ESP32, AWS IoT Shadows & Google HomeGraph (71/75 Certified)"
      }
    ],
    summary: [
      "Architected a production-grade IoT smart home platform connecting custom ESP32 hardware nodes (relay boards + triac fan speed controller) to AWS Cloud and Google Assistant ecosystem.",
      "Achieved Official Google Smart Home Certification: Passed 71/75 automated test cases in the official Google Test Suite with full RFC 6749 OAuth 2.0, SYNC/QUERY/EXECUTE fulfillment, and real-time HomeGraph reportStateAndNotification.",
      "Three-Source Real-Time State Sync: Engineered cross-source state reconciliation across Mobile App (React Native Expo), 433MHz RF Remote, and physical wall switches using AWS IoT Device Shadows (mTLS 8883) with zero state divergence.",
      "Authoritative Channel Sync Engine (channel_sync.py): Resolved Model B 8-channel hardware desync across PostgreSQL rows and firmware hooks with 8/8 unit tests passing and zero-downtime deployment on AWS App Runner.",
      "Production-Grade OTA 2.0 & Rollback: Engineered HTTP Range-Resume (Range: bytes={offset}-) flashing with dual-partition (ota_0/ota_1) NVS boot confirmation and automated rollback safety on network interruption.",
      "Invented QA Hold Mode Engine: Solved asynchronous heartbeat race conditions during cloud certification testing via a custom hold-mode engine with 10-minute TTL auto-expiry and fail-open design, suppressing false-positive telemetry restoration."
    ],
    deepDiveProblem: {
      issue: "Model B 8-channel ESP32 boards displayed only 6 switch tiles in mobile app, leaving the 7th relay uncontrollable and Channel 5 locked as a fan.",
      rootCause: "When devices provisioned or toggled hardware models, PostgreSQL device rows were never dynamically regenerated to match the 8-channel Model B layout.",
      solution: "Implemented an authoritative, idempotent Channel Synchronization Engine (channel_sync.py) integrated into all lifecycle hooks (Model Switch API, MQTT Telemetry, Provisioning/Claim, Admin UI), achieving zero state divergence."
    }
  },
  {
    id: 102,
    title: "StackPharmacy — Cloud Pharmacy SaaS, GST POS & Founder CRM",
    domain: "B2B SaaS, GST POS & Multi-Tenant CRM",
    role: "Founder, Product Architect & Full-Stack Engineer",
    categories: ['Full-Stack SaaS', 'AI & Agents'],
    featuredBadge: "Live B2B SaaS",
    metrics: [
      { label: "WAN Import Benchmark", value: "3,300 Rows / 1.834s" },
      { label: "Race Prevention", value: "SELECT ... FOR UPDATE" },
      { label: "Native Android Shell", value: "3.60 MB APK" },
      { label: "Test Coverage", value: "200+ Backend & SSR Tests" }
    ],
    tags: ["React 18", "Material UI 6", "Capacitor 8.5", "Node.js (Express)", "PostgreSQL (Supabase/AWS RDS)", "Upstash Redis", "NVIDIA NIM (Nemotron Parse)", "WASM Tesseract.js", "Next.js 14 (Founder CRM)", "Razorpay", "Docker"],
    liveLink: "https://www.stackpharmacy.in",
    githubLink: "https://github.com/MD-NAVED/StackPharmacy",
    videoLink: "https://www.loom.com/share/963cae256dac49c88f2f950e4625c8b9",
    videoLabel: "5-Min Architecture Demo",
    previews: [
      {
        src: "/previews/stackpharmacy-live.png",
        alt: "StackPharmacy cloud pharmacy SaaS and GST POS live landing screenshot",
        caption: "StackPharmacy SaaS — Interactive Bill-Scan Hero & GST POS (stackpharmacy.in)"
      },
      {
        src: "/previews/founder-crm-login.png",
        alt: "StackPharmacy Founder Superadmin CRM login screen screenshot",
        caption: "StackPharmacy Founder CRM — Next.js 14 Superadmin Portal (medistock-admin.vercel.app)"
      },
      {
        src: "/previews/stackpharmacy-banner.png",
        alt: "StackPharmacy platform architecture and brand overview banner",
        caption: "StackPharmacy Brand & Multi-Tenant Cloud Architecture Banner"
      },
      {
        src: "/previews/blender-metrics-card.png",
        alt: "StackPharmacy Blender 5.2 3D marketing metrics card texture",
        caption: "Blender 5.2 + MCP Automated 3D Marketing Ad Asset"
      }
    ],
    summary: [
      "Scaled StackPharmacy (www.stackpharmacy.in) — a multi-device cloud pharmacy SaaS & GST POS replacing legacy single-PC software, featuring an interactive 3-step Bill-Scan Hero simulator, Savings Calculator, Ctrl+K Command Palette, Alerts Popover, and F2/F8 POS keyboard shortcuts.",
      "FEFO Auto-Allocation & WAN Scale: Engineered nearest-expiry batch selection with atomic row-level SELECT ... FOR UPDATE locks on PostgreSQL, Marg ERP/TradeEasy Excel/CSV auto-detection via UNNEST 500-row chunking (3,300 rows in 1.834s over WAN with idempotent ON CONFLICT replace), a 3.60 MB Capacitor 8.5 Android APK, and 200+ automated backend & SSR tests.",
      "Pure NVIDIA NIM Vision Invoice Scanner: Replaced Gemini invoice scanner delays with pure NVIDIA NIM Vision (nvidia/nemotron-parse + minimaxai/minimax-m3.1-flash) plus quality-gated on-device WASM Tesseract.js & Mozilla PDF.js fallback.",
      "Full Indian GST & Retail POS Engine: MRP tax-inclusive/exclusive billing, CGST/SGST split, HSN codes, GSTR-1 export, Cash/UPI/Card/Khata (Udhaar) payment modes, HMAC-signed WhatsApp digital bills, Upstash Redis sliding-window rate limiting, and production Dockerfiles for AWS migration.",
      "Built companion StackPharmacy Founder CRM (https://medistock-admin.vercel.app) using Next.js 14, TypeScript, NextAuth, TanStack Query & GPay-style 4-digit PIN lock — featuring a 3-tab command center (Overview, Stores slide-over drawer, Money Hub), Razorpay payment links, WhatsApp renewal alerts, per-store GST/HSN insights, and remote impersonation.",
      "Automated 3D Marketing Ads Pipeline (marketing_ads/): Built Blender 5.2 (EEVEE/Cycles) + Python + MCP 30fps 3D product & Reels video ad pipelines."
    ],
    deepDiveProblem: {
      issue: "Concurrent counter billing caused inventory race conditions where multiple chemists selling the same batch drove stock into negative quantities, while legacy Gemini invoice scanning introduced delays and multi-tenant stores needed full Indian GST/GSTR-1 billing and centralized founder oversight.",
      rootCause: "Standard non-locking SELECT queries read stale quantity snapshots before issuing UPDATE statements during parallel checkout transactions, while single-provider Gemini OCR calls created latency bottlenecks on dense wholesale invoices.",
      solution: "Enforced row-level PostgreSQL locking via SELECT ... FOR UPDATE on FEFO batch deductions (verified by 200+ automated backend & SSR tests and 3,300-row/1.834s UNNEST WAN imports), switched to pure NVIDIA NIM Vision (nvidia/nemotron-parse + minimaxai/minimax-m3.1-flash) with quality-gated WASM Tesseract.js & PDF.js fallback, added full CGST/SGST/HSN/GSTR-1 billing with Dockerized AWS readiness, and shipped the Next.js 14 Founder CRM (https://medistock-admin.vercel.app) with 4-digit PIN lock, Razorpay payment links, WhatsApp renewals, and remote store impersonation."
    }
  },
  {
    id: 103,
    title: "UsedTech Market — Verified PC Hardware Marketplace",
    domain: "Verified Marketplace & E-Commerce",
    role: "Product Architect & Full-Stack Engineer",
    categories: ['Full-Stack SaaS'],
    featuredBadge: "Verified E-Commerce",
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS 4", "Prisma", "SQLite", "TanStack Query", "Zustand"],
    summary: [
      "Engineered a curated marketplace for verified used computer hardware in India, eliminating fraud through a strict physical technician inspection pipeline across 18 hardware categories.",
      "Built an algorithmic Fair-Price Engine that calculates dynamic market valuation (Good Deal to High Price) considering market depreciation, warranty, and mining/repair risk discounts.",
      "Architected 4 distinct role-based dashboards (Buyer, Seller, Technician, Admin) with a 6-step sell wizard, category-specific stress test checklists, and WhatsApp-first buyer-seller routing.",
      "Designed a data-driven category registry with non-destructive JSON metadata scaling on Prisma models and a mobile-first single-route SPA architecture."
    ]
  },
  {
    id: 107,
    title: "AI-Assisted 3D, Blender 5.2 Automation & Gameplay Systems (UE5 & MCP)",
    domain: "3D Automation, Game Dev & Interactive Systems",
    role: "Systems, 3D Pipeline & Gameplay Developer",
    categories: ['IoT & 3D', 'AI & Agents'],
    featuredBadge: "3D Automation & UE5",
    tags: ["Unreal Engine 5", "Blender 5.2 (EEVEE/Cycles)", "Model Context Protocol (MCP)", "Python", "C++", "Physics & Blueprints"],
    githubLink: "https://github.com/MD-NAVED/AstraTower",
    previews: [
      {
        src: "/previews/blender-metrics-card.png",
        alt: "Blender 5.2 automated 3D marketing render metrics asset",
        caption: "Blender 5.2 (EEVEE/Cycles) + Python + MCP Automated 3D Render Asset"
      }
    ],
    summary: [
      "Built automated Blender 5.2 (EEVEE/Cycles) + Python + MCP 30fps 3D product & Reels video ad pipelines (marketing_ads/) driven by deterministic scene, lighting, and camera scripting.",
      "Engineered real-time 3D interactive mechanics, character locomotion physics, and environment blockouts in Unreal Engine 5 using custom Blender 3D assets.",
      "Integrated Model Context Protocol (MCP) server plugins into Blender and Unreal Engine, enabling bidirectional agentic communication between LLMs, 3D scene graphs, and real-time world states.",
      "Architected modular Blueprint and C++ gameplay components, autonomous NPC behavior pipelines, and procedural 3D tooling via structured AI tool-calling."
    ]
  },
  {
    id: 105,
    title: "AutoApply AI — Automated Job Application System",
    domain: "AI Automation",
    categories: ['AI & Agents'],
    tags: ["Python", "JavaScript", "Gemini AI", "Automation"],
    liveLink: "https://autoapply-ai-alpha.vercel.app/",
    githubLink: "https://github.com/MD-NAVED/autoapply-ai",
    previews: [
      {
        src: "/previews/autoapply-live.png",
        alt: "AutoApply AI automated job application system live screenshot",
        caption: "AutoApply AI — Prompt-Chained Resume & Cover Letter Generator"
      }
    ],
    summary: [
      "Designed a multi-step prompt chain that reads a job description, extracts requirements, and generates a tailored resume and cover letter through structured LLM calls.",
      "Engineered system prompts to keep Gemini's output format, tone, and length consistent across hundreds of varying job postings.",
      "Built fallback and retry prompt logic to handle malformed or incomplete model outputs in production use."
    ]
  },
  {
    id: 106,
    title: "Analyst.AI — AI-Powered Data Analytics Suite",
    domain: "Frontend Architecture & BI",
    categories: ['AI & Agents', 'Full-Stack SaaS'],
    tags: ["React", "TypeScript", "Recharts", "Gemini AI", "Analytics"],
    liveLink: "https://analystdotai.vercel.app/",
    previews: [
      {
        src: "/previews/analyst-live.png",
        alt: "Analyst.AI natural-language-to-SQL data analytics suite live screenshot",
        caption: "Analyst.AI — Natural-Language-to-SQL & Recharts BI Suite (analystdotai.vercel.app)"
      }
    ],
    summary: [
      "Built an AI Auto-Analyst interface that converts natural-language questions into SQL queries via prompt-driven query generation across CSV and Excel datasets.",
      "Engineered automated data cleaning, outlier detection, and prompt templates for instant statistical insights and executive audits.",
      "Directed end-to-end product development — frontend, ETL pipeline, and SQL engine — using AI-assisted, prompt-first development."
    ]
  }
];


interface PromptTerminalProps {
  currentView: PortfolioView;
  setCurrentView: (view: PortfolioView) => void;
  isDarkMode: boolean;
  setIsDarkMode: (dark: boolean) => void;
  sendEmail: (name: string, email: string, message: string) => Promise<boolean>;
}

function PromptTerminal({ currentView, setCurrentView, isDarkMode, setIsDarkMode, sendEmail }: PromptTerminalProps) {
  const [messages, setMessages] = useState<{
    id: string;
    sender: 'user' | 'agent';
    text: string;
    toolLog?: string;
  }[]>([
    {
      id: 'welcome',
      sender: 'agent',
      text: "Hello! I am Naved's AI assistant. Ask me anything about his projects, skills, or request to download his CV! I can also interact with this website for you."
    }
  ]);
  
  const [customInput, setCustomInput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'model', text: string}[]>([]);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isRunning]);

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customInput.trim() || isRunning) return;

    const queryText = customInput.trim();
    setCustomInput('');
    setIsRunning(true);
    
    // Add user message to chat list
    const userMsgId = Math.random().toString();
    setMessages(prev => [...prev, { id: userMsgId, sender: 'user', text: queryText }]);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: queryText,
          history: chatHistory,
          currentView: currentView
        })
      });

      if (!response.ok) {
        throw new Error('API Error');
      }

      const data = await response.json();
      let finalResponseText = data.text;
      let toolLog = '';

      if (data.toolCall) {
        const { name, args } = data.toolCall;
        
        if (name === 'download_resume') {
          toolLog = "📄 Downloading Naved's Resume...";
          const link = document.createElement('a');
          link.href = '/Mohammad_Naved_Resume.pdf';
          link.download = 'Mohammad_Naved_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          finalResponseText = "I have initiated the CV download in your browser window. Let me know if you need help with anything else!";
        } 
        else if (name === 'toggle_theme') {
          const mode = args.mode || (isDarkMode ? 'light' : 'dark');
          toolLog = `🎨 Switching website theme to ${mode} mode...`;
          setIsDarkMode(mode === 'dark');
          finalResponseText = `Switched theme to ${mode} mode successfully.`;
        } 
        else if (name === 'navigate_site') {
          const rawSection = String(args?.section || 'home');
          const targetView = parseViewFromHash(rawSection);
          const displaySection = targetView === 'services' ? 'CAPABILITIES' : targetView.toUpperCase();
          toolLog = `🌐 Navigating view to ${displaySection}...`;
          setCurrentView(targetView);
          finalResponseText = `Navigating you directly to my ${targetView === 'services' ? 'capabilities' : targetView} page.`;
        } 
        else if (name === 'send_email') {
          toolLog = "✉️ Sending email handshake...";
          const success = await sendEmail(args.name, args.email, args.message);
          if (success) {
            finalResponseText = `Thanks ${args.name}! I have securely transmitted your message directly to Naved's inbox. He will reply back to your email: ${args.email}.`;
          } else {
            finalResponseText = "I encountered an error trying to deliver the email message. You can reach Naved directly at andyk4548@gmail.com.";
          }
        }
      }

      // Add to conversation history
      setChatHistory(prev => [
        ...prev,
        { role: 'user', text: queryText },
        { role: 'model', text: finalResponseText }
      ]);

      // Split the response by double newlines or paragraph blocks to send separately
      const paragraphs = finalResponseText.split(/\n\n+/).map(p => p.trim()).filter(p => p.length > 0);

      // Sequentially print paragraphs with delay to simulate real chatting
      for (let i = 0; i < paragraphs.length; i++) {
        // Show typing indicator
        setIsRunning(true);
        
        // Calculate typing delay based on paragraph length (min 600ms, max 1800ms)
        const delay = Math.max(600, Math.min(1800, paragraphs[i].length * 12));
        await new Promise(resolve => setTimeout(resolve, delay));
        
        const agentMsgId = Math.random().toString();
        setMessages(prev => [
          ...prev,
          { 
            id: agentMsgId, 
            sender: 'agent', 
            text: paragraphs[i], 
            // Include toolLog only on the first bubble of the response
            toolLog: i === 0 ? toolLog : undefined 
          }
        ]);
      }

    } catch (error) {
      console.error(error);
      const agentMsgId = Math.random().toString();
      setMessages(prev => [
        ...prev, 
        { 
          id: agentMsgId, 
          sender: 'agent', 
          text: "I encountered a connection error. Please make sure your serverless functions are configured correctly or try again later." 
        }
      ]);
    } finally {
      setIsRunning(false);
    }
  };

  const parseMarkdown = (text: string): React.ReactNode[] => {
    const linkClass =
      'underline underline-offset-2 font-semibold hover:opacity-80';

    const renderBoldOnly = (segment: string, keyPrefix: string): React.ReactNode[] => {
      const parts = segment.split(/\*\*([^*]+)\*\*/g);
      return parts.map((part, index) =>
        index % 2 === 1 ? (
          <strong key={`${keyPrefix}-b-${index}`} className="font-extrabold text-neutral-950 dark:text-white">
            {part}
          </strong>
        ) : (
          part
        )
      );
    };

    const renderTokens = (segment: string, keyPrefix: string, allowBold: boolean): React.ReactNode[] => {
      const tokenRegex = allowBold
        ? /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|(https:\/\/[^\s<>]+)/g
        : /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|(https:\/\/[^\s<>]+)/g;

      const nodes: React.ReactNode[] = [];
      let lastIndex = 0;
      let match: RegExpExecArray | null;
      let tokenIdx = 0;

      while ((match = tokenRegex.exec(segment)) !== null) {
        if (match.index > lastIndex) {
          nodes.push(segment.slice(lastIndex, match.index));
        }

        if (match[1] && match[2]) {
          const label = match[1];
          const url = match[2];
          nodes.push(
            <a
              key={`${keyPrefix}-md-${tokenIdx}`}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
            >
              {allowBold ? renderBoldOnly(label, `${keyPrefix}-mdl-${tokenIdx}`) : label}
            </a>
          );
        } else if (allowBold && match[3]) {
          nodes.push(
            <strong key={`${keyPrefix}-b-${tokenIdx}`} className="font-extrabold text-neutral-950 dark:text-white">
              {renderTokens(match[3], `${keyPrefix}-bi-${tokenIdx}`, false)}
            </strong>
          );
        } else {
          const rawUrl = allowBold ? match[4] : match[3];
          if (rawUrl) {
            const cleanUrl = rawUrl.replace(/[.,)]+$/, '');
            const trailing = rawUrl.slice(cleanUrl.length);
            if (cleanUrl.length > 'https://'.length) {
              nodes.push(
                <a
                  key={`${keyPrefix}-url-${tokenIdx}`}
                  href={cleanUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  {cleanUrl}
                </a>
              );
              if (trailing) {
                nodes.push(trailing);
              }
            } else {
              nodes.push(rawUrl);
            }
          }
        }

        lastIndex = tokenRegex.lastIndex;
        tokenIdx++;
      }

      if (lastIndex < segment.length) {
        nodes.push(segment.slice(lastIndex));
      }

      return nodes;
    };

    return renderTokens(text, 'md', true);
  };

  const handleQuickAction = (text: string) => {
    if (isRunning) return;
    setCustomInput(text);
    // Submit programmatically in next microtask
    setTimeout(() => {
      const form = document.getElementById('chat-form');
      if (form) {
        form.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
      }
    }, 50);
  };

  return (
    <div className="relative w-full max-w-lg group">
      {/* Dynamic ambient glow behind the chat container */}
      <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-600 opacity-20 blur-md group-hover:opacity-30 transition duration-500"></div>
      
      <div className="relative w-full bg-white/95 dark:bg-[#0a0a0a]/95 backdrop-blur-xl rounded-3xl border border-neutral-200/80 dark:border-neutral-800/80 text-neutral-800 dark:text-neutral-300 font-sans overflow-hidden shadow-2xl flex flex-col h-[500px] max-h-[82vh] text-left">
        {/* Window Titlebar */}
        <div className="bg-neutral-50 dark:bg-[#121212]/90 backdrop-blur-md px-5 py-4 flex items-center justify-between border-b border-neutral-200/60 dark:border-neutral-900/60 select-none">
          <div className="flex items-center space-x-2">
            <div className="w-3.5 h-3.5 rounded-full bg-[#ff5f56] shadow-[0_0_8px_rgba(255,95,86,0.2)]"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-[#ffbd2e] shadow-[0_0_8px_rgba(255,189,46,0.2)]"></div>
            <div className="w-3.5 h-3.5 rounded-full bg-[#27c93f] shadow-[0_0_8px_rgba(39,201,63,0.2)]"></div>
          </div>
          <div className="text-[10px] uppercase font-bold tracking-widest text-neutral-500 dark:text-neutral-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#27c93f] animate-pulse"></span>
            Naved's AI Agent
          </div>
          <div className="w-12"></div>
        </div>

        {/* Chat Message Window */}
        <div className="flex-grow p-5 overflow-y-auto space-y-4 bg-transparent custom-scrollbar flex flex-col">
          {messages.map((msg) => (
            <div key={msg.id} className="flex flex-col">
              {/* Tool Execution Logs */}
              {msg.toolLog && (
                <div className="flex justify-center my-2">
                  <span className="bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-750 text-neutral-700 dark:text-neutral-300 text-[10px] font-mono font-bold py-1 px-3 rounded-full flex items-center gap-1.5 shadow-xs">
                    {msg.toolLog}
                  </span>
                </div>
              )}
              
              <div className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} items-start gap-2.5`}>
                {msg.sender === 'agent' && (
                  <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
                    <Brain className="w-4 h-4 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-[13px] leading-relaxed shadow-sm [overflow-wrap:anywhere] ${
                    msg.sender === 'user'
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 rounded-tr-none font-medium'
                      : 'bg-neutral-100 dark:bg-[#161616] text-neutral-800 dark:text-neutral-200 rounded-tl-none border border-neutral-200/30 dark:border-neutral-800/30'
                  }`}
                >
                  {parseMarkdown(msg.text)}
                </div>
              </div>
            </div>
          ))}

          {/* Thinking bubble */}
          {isRunning && (
            <div className="flex justify-start items-start gap-2.5">
              <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-600 flex items-center justify-center text-white shadow-md flex-shrink-0">
                <Brain className="w-4 h-4 text-white" />
              </div>
              <div className="bg-neutral-100 dark:bg-[#161616] rounded-2xl rounded-tl-none px-4 py-3 text-[13px] border border-neutral-200/30 dark:border-neutral-800/30 flex items-center space-x-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Footer Area */}
        <div className="p-4 bg-neutral-50/50 dark:bg-[#0c0c0c]/80 backdrop-blur-md border-t border-neutral-200/60 dark:border-neutral-900/60 flex flex-col gap-3">
          {/* Quick Actions */}
          <div className="flex flex-wrap gap-1.5 select-none">
            {[
              { label: 'Projects', icon: '📂', prompt: 'Show me your projects' },
              { label: 'StackPharmacy', icon: '💊', prompt: 'Tell me about StackPharmacy and Founder CRM' },
              { label: 'Skills', icon: '🛠️', prompt: 'List your top skills' },
              { label: '3D & MCP', icon: '🎮', prompt: 'Tell me about your UE5, Blender 5.2, and MCP 3D automation experience' },
              { label: 'Resume', icon: '📄', prompt: 'Download your CV' },
              { label: 'Contact', icon: '✉️', prompt: 'How can I contact you?' }
            ].map((chip) => (
              <button
                key={chip.label}
                type="button"
                disabled={isRunning}
                onClick={() => handleQuickAction(chip.prompt)}
                className="px-2.5 py-1 rounded-full bg-white dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 text-[10px] font-bold text-neutral-600 dark:text-neutral-400 hover:text-neutral-950 dark:hover:text-white hover:border-neutral-400 dark:hover:border-neutral-600 disabled:opacity-50 transition-colors shadow-xs inline-flex items-center gap-1 cursor-pointer whitespace-nowrap"
              >
                <span aria-hidden="true">{chip.icon}</span>
                <span>{chip.label}</span>
              </button>
            ))}
          </div>

          {/* Form Input */}
          <form id="chat-form" onSubmit={handleCustomSubmit} className="flex gap-2 items-center">
            <input
              type="text"
              value={customInput}
              onChange={(e) => setCustomInput(e.target.value)}
              disabled={isRunning}
              placeholder="Ask the AI Agent..."
              className="flex-grow bg-white dark:bg-[#161616] border border-neutral-200 dark:border-neutral-800 rounded-2xl px-4 py-3 text-[12px] placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-500 dark:text-white transition-colors"
            />
            <button
              type="submit"
              disabled={isRunning || !customInput.trim()}
              className="p-3 bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 rounded-2xl hover:scale-105 active:scale-95 disabled:opacity-50 disabled:scale-100 transition-all flex items-center justify-center cursor-pointer shadow-md"
            >
              <ArrowUpRight className="w-4 h-4 rotate-45" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

interface ProjectExternalAction {
  key: 'live' | 'github' | 'video';
  href: string;
  cardLabel: string;
  modalLabel: string;
  variant: 'primary' | 'secondary' | 'accent';
  cardIcon: React.ReactNode;
  modalIcon: React.ReactNode;
}

const modalActionClasses: Record<ProjectExternalAction['variant'], string> = {
  primary: 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 hover:opacity-90 shadow-md',
  secondary: 'border border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-[#1a1a1a] text-neutral-900 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800',
  accent: 'border border-indigo-500/30 bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-500/20'
};

function getProjectExternalLinks(project: ProjectItem): ProjectExternalAction[] {
  const actions: ProjectExternalAction[] = [];
  if (project.liveLink) {
    actions.push({
      key: 'live',
      href: project.liveLink,
      cardLabel: 'Live Platform',
      modalLabel: 'Open Live Platform',
      variant: 'primary',
      cardIcon: <ArrowUpRight className="w-3.5 h-3.5" />,
      modalIcon: <ExternalLink className="w-3.5 h-3.5" />
    });
  }
  if (project.githubLink) {
    actions.push({
      key: 'github',
      href: project.githubLink,
      cardLabel: 'Source Code',
      modalLabel: 'GitHub Repo',
      variant: 'secondary',
      cardIcon: <Github className="w-3.5 h-3.5" />,
      modalIcon: <Github className="w-3.5 h-3.5" />
    });
  }
  if (project.videoLink) {
    actions.push({
      key: 'video',
      href: project.videoLink,
      cardLabel: 'Demo Video',
      modalLabel: project.videoLabel ? `Watch ${project.videoLabel}` : 'Watch Architecture Demo',
      variant: 'accent',
      cardIcon: <Play className="w-3.5 h-3.5" />,
      modalIcon: <Play className="w-3.5 h-3.5" />
    });
  }
  return actions;
}

function PreviewCard({
  preview,
  onZoom
}: {
  preview: ProjectPreview;
  onZoom: (preview: ProjectPreview) => void;
}) {
  const [hasError, setHasError] = useState(false);

  return (
    <div className="h-full rounded-2xl overflow-hidden border border-neutral-200/80 dark:border-neutral-800/80 bg-neutral-50 dark:bg-[#161616] flex flex-col">
      {hasError ? (
        <div className="aspect-[16/10] w-full flex flex-col items-center justify-center gap-2 px-4 text-center bg-neutral-100 dark:bg-neutral-900 text-neutral-400 dark:text-neutral-500">
          <ImageIcon className="w-6 h-6 opacity-60" />
          <span className="text-xs font-medium">{preview.alt}</span>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onZoom(preview)}
          className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-950 group cursor-zoom-in text-left focus:outline-none"
          aria-label={`Zoom preview: ${preview.caption}`}
        >
          <img
            src={preview.src}
            alt={preview.alt}
            loading="lazy"
            onError={() => setHasError(true)}
            className="w-full h-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <span className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm">
            <Maximize2 className="w-3.5 h-3.5" />
          </span>
        </button>
      )}
      <div className="px-4 py-3 flex items-center justify-between gap-3 border-t border-neutral-200/60 dark:border-neutral-800/60">
        <p className="text-xs text-neutral-600 dark:text-neutral-300 font-medium leading-snug">
          {preview.caption}
        </p>
        <a
          href={preview.src}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white inline-flex items-center gap-1 shrink-0 transition-colors"
          title="Open image in new tab"
        >
          <span>Full</span>
          <ArrowUpRight className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
}

function PreviewLightbox({
  preview,
  onClose
}: {
  preview: ProjectPreview;
  onClose: () => void;
}) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [preview.src]);

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 sm:p-6 md:p-10">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/85 backdrop-blur-md"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ type: "spring", damping: 25, stiffness: 320 }}
        className="relative z-10 w-full max-w-5xl rounded-3xl overflow-hidden bg-white dark:bg-[#111111] border border-neutral-200/40 dark:border-neutral-800 shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-neutral-200/80 dark:border-neutral-800">
          <p className="text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200 truncate">
            {preview.caption}
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={preview.src}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
            >
              <span>Open Full</span>
              <ExternalLink className="w-3 h-3" />
            </a>
            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors cursor-pointer"
              aria-label="Close lightbox"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="bg-neutral-950 flex items-center justify-center p-2 sm:p-4 max-h-[82vh]">
          {hasError ? (
            <div className="py-20 flex flex-col items-center gap-3 text-neutral-400">
              <ImageIcon className="w-8 h-8 opacity-60" />
              <p className="text-sm">{preview.alt}</p>
            </div>
          ) : (
            <img
              src={preview.src}
              alt={preview.alt}
              onError={() => setHasError(true)}
              className="max-h-[76vh] w-auto max-w-full object-contain rounded-xl"
            />
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default function App() {
  const [currentView, setCurrentViewState] = useState<PortfolioView>(() =>
    typeof window !== 'undefined' ? parseViewFromHash(window.location.hash) : 'home'
  );
  const [projectFilter, setProjectFilter] = useState<ProjectFilter>('All');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [lightboxPreview, setLightboxPreview] = useState<ProjectPreview | null>(null);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const viewsList: PortfolioView[] = ['home', 'projects', 'experience', 'services', 'contact'];

  const navigateToView = useCallback((nextView: PortfolioView) => {
    setCurrentViewState(nextView);
    if (typeof window !== 'undefined') {
      const targetHash = VIEW_TO_HASH[nextView];
      if (window.location.hash !== targetHash) {
        window.location.hash = targetHash;
      }
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const nextView = parseViewFromHash(window.location.hash);
      setCurrentViewState((prev) => (prev === nextView ? prev : nextView));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (lightboxPreview) {
        setLightboxPreview(null);
      } else if (selectedProject) {
        setSelectedProject(null);
      } else if (isTerminalOpen) {
        setIsTerminalOpen(false);
      } else if (isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxPreview, selectedProject, isTerminalOpen, isMobileMenuOpen]);

  // Load Microsoft Clarity dynamically if VITE_CLARITY_PROJECT_ID is present
  useEffect(() => {
    const clarityId = import.meta.env.VITE_CLARITY_PROJECT_ID;
    if (clarityId) {
      (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);
        t.async=1;
        t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];
        if (y && y.parentNode) {
          y.parentNode.insertBefore(t,y);
        }
      })(window, document, "clarity", "script", clarityId);
    }
  }, []);

  // Swipe navigation for touch devices
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  useEffect(() => {
    const onTouchStart = (e: TouchEvent) => {
      if (isTerminalOpen || selectedProject || lightboxPreview || isMobileMenuOpen) return;
      setTouchEnd(null);
      setTouchStart(e.targetTouches[0].clientX);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (isTerminalOpen || selectedProject || lightboxPreview || isMobileMenuOpen) return;
      setTouchEnd(e.targetTouches[0].clientX);
    };

    const onTouchEnd = () => {
      if (!touchStart || !touchEnd) return;
      const distance = touchStart - touchEnd;
      const isLeftSwipe = distance > minSwipeDistance;
      const isRightSwipe = distance < -minSwipeDistance;

      const currentIndex = viewsList.indexOf(currentView);

      if (isLeftSwipe && currentIndex < viewsList.length - 1) {
        navigateToView(viewsList[currentIndex + 1]);
      } else if (isRightSwipe && currentIndex > 0) {
        navigateToView(viewsList[currentIndex - 1]);
      }
    };

    window.addEventListener('touchstart', onTouchStart);
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('touchend', onTouchEnd);
    return () => {
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
    };
  }, [touchStart, touchEnd, currentView, navigateToView, isTerminalOpen, selectedProject, lightboxPreview, isMobileMenuOpen]);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');

    // Honeypot spam check
    const formData = new FormData(e.currentTarget);
    const botcheck = formData.get('botcheck');
    if (botcheck) {
      // Silently succeed to fool spam bots without calling Web3Forms API
      setFormStatus('success');
      setContactName('');
      setContactEmail('');
      setContactMessage('');
      setTimeout(() => setFormStatus('idle'), 4000);
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";

    const payload = {
      access_key: accessKey,
      name: contactName,
      email: contactEmail,
      message: contactMessage,
      subject: `New Portfolio Message from ${contactName}`
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.success) {
        setFormStatus('success');
        setContactName('');
        setContactEmail('');
        setContactMessage('');
        setTimeout(() => setFormStatus('idle'), 4000);
      } else {
        console.error("Web3Forms error:", result);
        setFormStatus('error');
        setTimeout(() => setFormStatus('idle'), 4000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 4000);
    }
  };

  const sendEmailDirectly = async (name: string, email: string, message: string) => {
    setFormStatus('submitting');
    setContactName(name);
    setContactEmail(email);
    setContactMessage(message);

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE";
    const payload = {
      access_key: accessKey,
      name,
      email,
      message,
      subject: `AI Agent Handshake from ${name}`
    };

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      const result = await response.json();
      if (result.success) {
        setFormStatus('success');
        setContactName('');
        setContactEmail('');
        setContactMessage('');
        setTimeout(() => setFormStatus('idle'), 4000);
        return true;
      }
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 4000);
      return false;
    } catch (e) {
      console.error(e);
      setFormStatus('error');
      setTimeout(() => setFormStatus('idle'), 4000);
      return false;
    }
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  useEffect(() => {
    if (selectedProject || lightboxPreview || isMobileMenuOpen || isTerminalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; }
  }, [selectedProject, lightboxPreview, isMobileMenuOpen, isTerminalOpen]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
    setSelectedProject(null);
    setLightboxPreview(null);
  }, [currentView]);

  const pageVariants = {
    initial: { opacity: 0, y: 15 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
    exit: { opacity: 0, y: -15, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }
  };

  const navLinks: { id: PortfolioView; label: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'services', label: 'Capabilities' },
    { id: 'contact', label: 'Contact' }
  ];

  const projectFilterCategories: ProjectFilter[] = [
    'All',
    'AI & Agents',
    'Full-Stack SaaS',
    'IoT & 3D'
  ];

  const projectCategoryCounts: Record<ProjectFilter, number> = {
    All: projectsData.length,
    'AI & Agents': projectsData.filter((p) => p.categories.includes('AI & Agents')).length,
    'Full-Stack SaaS': projectsData.filter((p) => p.categories.includes('Full-Stack SaaS')).length,
    'IoT & 3D': projectsData.filter((p) => p.categories.includes('IoT & 3D')).length
  };

  const filteredProjects =
    projectFilter === 'All'
      ? projectsData
      : projectsData.filter((project) => project.categories.includes(projectFilter));

  return (
    <div className={isDarkMode ? 'dark bg-[#0a0a0a]' : 'bg-[#FAFAFA]'}>
      {/* Background Ambience Elements */}
      <div className="fixed inset-0 z-0 pointer-events-none bg-grid-pattern [mask-image:linear-gradient(to_bottom,white,transparent)] opacity-60"></div>
      <div className="fixed inset-0 z-0 pointer-events-none bg-noise opacity-[0.035] dark:opacity-[0.05] mix-blend-overlay"></div>

      {/* Dynamic Background Glow Blobs */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
        {/* Blob 1: Top Left / Center */}
        <motion.div
          animate={{
            x: [0, 40, -20, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] rounded-full bg-indigo-500/10 dark:bg-indigo-500/5 blur-[120px]"
        />
        {/* Blob 2: Middle Right */}
        <motion.div
          animate={{
            x: [0, -50, 30, 0],
            y: [0, 40, -30, 0],
            scale: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute top-[30%] -right-[10%] w-[45vw] h-[45vw] max-w-[500px] max-h-[500px] rounded-full bg-blue-500/10 dark:bg-blue-500/5 blur-[120px]"
        />
        {/* Blob 3: Bottom Left */}
        <motion.div
          animate={{
            x: [0, 30, -30, 0],
            y: [0, 20, 40, 0],
            scale: [1, 1.05, 0.9, 1],
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -bottom-[10%] -left-[5%] w-[40vw] h-[40vw] max-w-[450px] max-h-[450px] rounded-full bg-violet-500/10 dark:bg-violet-500/5 blur-[100px]"
        />
      </div>

      <div className="min-h-screen flex flex-col transition-colors duration-500 bg-transparent text-neutral-900 dark:text-neutral-100 font-sans selection:bg-neutral-200 dark:selection:bg-neutral-800 relative z-10 w-full overflow-x-hidden pt-20">
        
        {/* Fixed Head Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-40 bg-[#FAFAFA]/70 dark:bg-[#0a0a0a]/70 backdrop-blur-xl border-b border-neutral-200/50 dark:border-neutral-800/50 transition-colors">
          <div className="w-full mx-auto px-6 sm:px-8 md:px-12 lg:px-20 h-20 flex justify-between items-center">
            
            {/* Nav Links Desktop */}
            <div className="hidden md:flex gap-8 text-xs font-bold tracking-widest uppercase items-center flex-1">
              {navLinks.map((link) => (
                <motion.button
                  key={link.id}
                  onClick={() => navigateToView(link.id)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`transition-all duration-300 relative py-2 cursor-pointer ${currentView === link.id ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-400 dark:text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'}`}
                >
                  {link.label}
                  {currentView === link.id && (
                    <motion.div layoutId="navIndicator" className="absolute bottom-0 left-0 right-0 h-px bg-neutral-900 dark:bg-neutral-100" />
                  )}
                </motion.button>
              ))}
            </div>

            {/* Nav Link Mobile Hamburger */}
            <div className="md:hidden flex items-center pr-4 border-r border-neutral-200 dark:border-neutral-800">
               <motion.button 
                 onClick={() => setIsMobileMenuOpen(true)}
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 className="p-2 -ml-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                 aria-label="Open Menu"
               >
                 <Menu className="w-6 h-6 text-neutral-900 dark:text-neutral-100" />
               </motion.button>
            </div>

            <div className="flex items-center space-x-4 md:space-x-6 text-sm text-neutral-400 dark:text-neutral-500 transition-colors">
              <motion.a 
                href="/Mohammad_Naved_Resume.pdf" 
                download="Mohammad_Naved_Resume.pdf"
                whileHover={{ scale: 1.05, y: -1 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="items-center gap-2 px-4 md:px-5 py-2.5 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-900 dark:text-neutral-100 hover:bg-neutral-900 hover:text-white dark:hover:bg-neutral-100 dark:hover:text-neutral-900 transition-all font-medium text-xs tracking-widest uppercase flex cursor-pointer"
              >
                <span className="hidden sm:inline">Download CV</span>
                <span className="sm:hidden">CV</span>
                <Download className="w-4 h-4" />
              </motion.a>
              <motion.button 
                onClick={toggleDarkMode}
                whileHover={{ scale: 1.1, rotate: 15 }}
                whileTap={{ scale: 0.9 }}
                className="p-2 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors focus:outline-none flex-shrink-0 cursor-pointer"
                aria-label="Toggle Dark Mode"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={isDarkMode ? 'dark' : 'light'}
                    initial={{ opacity: 0, rotate: -90, scale: 0.8 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 90, scale: 0.8 }}
                    transition={{ duration: 0.2 }}
                  >
                    {isDarkMode ? 
                      <Sun className="w-5 h-5 text-neutral-400 hover:text-neutral-100 transition-colors" /> : 
                      <Moon className="w-5 h-5 text-neutral-500 hover:text-neutral-900 transition-colors" />
                    }
                  </motion.div>
                </AnimatePresence>
              </motion.button>
            </div>
          </div>
        </nav>

        {/* Mobile Full Screen Menu overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-[#FAFAFA]/95 dark:bg-[#0a0a0a]/95 backdrop-blur-xl flex flex-col pt-6 px-6 sm:px-8"
            >
              <div className="flex justify-between items-center mb-16">
                 <div className="text-sm font-semibold tracking-widest uppercase text-neutral-900 dark:text-neutral-100">Naved | Portfolio</div>
                 <motion.button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="p-3 -mr-3 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
                  >
                    <X className="w-6 h-6 text-neutral-900 dark:text-neutral-100" />
                  </motion.button>
              </div>
              
              <div className="flex flex-col gap-8 items-center justify-center flex-1 pb-20">
                {navLinks.map((link, idx) => (
                  <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.08 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    key={link.id}
                    onClick={() => navigateToView(link.id)}
                    className={`text-3xl font-medium tracking-tighter cursor-pointer ${currentView === link.id ? 'text-neutral-900 dark:text-neutral-100' : 'text-neutral-400 dark:text-neutral-600'}`}
                  >
                    {link.label}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <main className="flex-grow pt-12 pb-24 md:pb-32 px-6 sm:px-8 md:px-12 lg:px-20 w-full max-w-7xl mx-auto">
           <AnimatePresence mode="wait">
             
             {/* HOME VIEW */}
             {currentView === 'home' && (
               <motion.div key="home" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-24 md:space-y-32">
                 
                  <section className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-16 pt-8 md:pt-16">
                     <div className="md:col-span-12 lg:col-span-7 flex flex-col items-center md:items-start text-center md:text-left">
                       <h1 className="text-6xl md:text-8xl font-semibold tracking-tighter leading-tight mb-6 text-transparent bg-clip-text bg-gradient-to-br from-neutral-950 via-neutral-800 to-neutral-600 dark:from-white dark:via-neutral-300 dark:to-neutral-500 transition-all duration-500">
                         Mohammad<br className="hidden md:block"/> Naved.
                       </h1>
                       <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/80 dark:border-white/10 text-neutral-800 dark:text-neutral-200 text-xs font-bold tracking-widest uppercase mb-6">
                         <Sparkles className="w-3.5 h-3.5" />
                         AI-Assisted Developer &bull; Prompt Engineer &bull; Full-Stack Product Builder
                       </div>
                       <p className="text-base text-neutral-600 dark:text-neutral-400 max-w-xl leading-relaxed mb-6 transition-colors mx-auto md:mx-0 font-light">
                         AI-assisted developer who designs, ships, and tests full-stack, IoT, and LLM-powered products by directing autonomous AI coding agents and workflows. Hands-on experience integrating multi-model LLMs &amp; Vision (Claude, Gemini, NVIDIA NIM, GLM), natural-language-to-SQL, Blender 5.2 + MCP 3D pipelines, and Docker/AWS cloud deployment. Shipped StackPharmacy &amp; Founder CRM, the 4Layers Google-certified smart home platform, Codtrex AI, and Analyst.AI.
                       </p>
                       {/* Verified Engineering Proof Strip */}
                       <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 xl:grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-2xl mb-7">
                         {verifiedProofMetrics.map((item) => (
                           <div
                             key={item.label}
                             className="px-3.5 py-2.5 rounded-2xl bg-white/60 dark:bg-[#111111]/60 backdrop-blur-md border border-neutral-200/80 dark:border-white/10 shadow-xs text-left"
                           >
                             <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 leading-tight">
                               {item.label}
                             </div>
                             <div className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 mt-0.5 leading-snug">
                               {item.value}
                             </div>
                           </div>
                         ))}
                       </div>
                       {/* Primary Hero CTAs */}
                       <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto mb-7">
                         <motion.button
                           type="button"
                           onClick={() => navigateToView('projects')}
                           whileHover={{ scale: 1.03, y: -1 }}
                           whileTap={{ scale: 0.97 }}
                           transition={{ type: "spring", stiffness: 400, damping: 18 }}
                           className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-bold text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer"
                         >
                           <span>View Projects</span>
                           <ArrowRight className="w-4 h-4" />
                         </motion.button>
                         <motion.a
                           href="/Mohammad_Naved_Resume.pdf"
                           download="Mohammad_Naved_Resume.pdf"
                           whileHover={{ scale: 1.03, y: -1 }}
                           whileTap={{ scale: 0.97 }}
                           transition={{ type: "spring", stiffness: 400, damping: 18 }}
                           className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full border border-neutral-300 dark:border-neutral-700 bg-white/70 dark:bg-white/5 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-950 text-neutral-900 dark:text-neutral-100 font-bold text-xs uppercase tracking-widest transition-all shadow-sm cursor-pointer"
                         >
                           <Download className="w-4 h-4" />
                           <span>Download CV</span>
                         </motion.a>
                       </div>
                       <div className="flex justify-center md:justify-start items-center space-x-4 mb-8 text-sm w-full">
                         <div className="flex items-center gap-2">
                           <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 dark:bg-emerald-400 transition-colors shadow-[0_0_10px_rgba(16,185,129,0.6)] animate-pulse"></div>
                           <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500 dark:text-neutral-400 transition-colors">Open for AI Developer &amp; Full-Stack Roles &bull; Remote &amp; Relocation</span>
                         </div>
                       </div>
                     </div>
                     <div className="md:col-span-12 lg:col-span-5 flex flex-col justify-center items-center lg:items-end w-full max-w-lg mx-auto lg:mx-0 space-y-6 lg:pt-8">
                       <motion.div 
                         whileHover={{ scale: 1.02, y: -4 }}
                         whileTap={{ scale: 0.98 }}
                         transition={{ type: "spring", stiffness: 400, damping: 20 }}
                         className="w-full bg-white dark:bg-neutral-900/90 text-neutral-900 dark:text-white p-8 rounded-2xl flex justify-between items-center group border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors cursor-pointer shadow-xl"
                         onClick={() => setIsTerminalOpen(true)}
                       >
                         <div className="w-full flex justify-between items-center">
                           <div className="space-y-1">
                             <p className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase tracking-widest font-bold transition-colors mb-1">Interactive AI Assistant</p>
                             <p className="text-2xl font-bold flex items-center gap-2 text-neutral-900 dark:text-white transition-colors">Chat with my AI Agent</p>
                           </div>
                           <div className="h-12 w-12 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center group-hover:bg-neutral-100 dark:group-hover:bg-neutral-850 transition-colors group-hover:translate-x-1">—&gt;</div>
                         </div>
                       </motion.div>
                       <motion.div 
                         whileHover={{ scale: 1.02, y: -4 }}
                         whileTap={{ scale: 0.98 }}
                         transition={{ type: "spring", stiffness: 400, damping: 20 }}
                         className="w-full bg-white dark:bg-neutral-900/90 text-neutral-900 dark:text-white p-8 rounded-2xl flex justify-between items-center group border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors cursor-pointer shadow-xl"
                         onClick={() => navigateToView('services')}
                       >
                         <div className="w-full flex justify-between items-center">
                           <div className="space-y-1">
                             <p className="text-xs text-neutral-400 dark:text-neutral-500 uppercase tracking-widest transition-colors mb-1">Engineering Leadership</p>
                             <p className="text-lg font-medium flex items-center gap-2 text-neutral-900 dark:text-white transition-colors">Capabilities &amp; How I Work</p>
                           </div>
                           <div className="h-12 w-12 rounded-full border border-neutral-300 dark:border-neutral-700 flex items-center justify-center group-hover:bg-neutral-100 dark:group-hover:bg-neutral-855 transition-colors group-hover:translate-x-1">—&gt;</div>
                         </div>
                       </motion.div>
                       <div className="flex flex-wrap justify-center lg:justify-end gap-4 md:gap-6 text-sm font-medium tracking-widest uppercase text-neutral-500 dark:text-neutral-400 px-2 mt-4 transition-colors">
                         <motion.a 
                           href="https://codtrex.vercel.app" 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           whileHover={{ scale: 1.05, x: 2 }}
                           whileTap={{ scale: 0.95 }}
                           className="text-neutral-900 dark:text-neutral-100 hover:opacity-80 transition-opacity flex items-center gap-1.5 cursor-pointer font-bold"
                         >
                           Codtrex.ai <ArrowUpRight className="w-3.5 h-3.5" />
                         </motion.a>
                         <motion.a 
                           href="https://github.com/MD-NAVED" 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           whileHover={{ scale: 1.05, x: 2 }}
                           whileTap={{ scale: 0.95 }}
                           className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors flex items-center gap-2 cursor-pointer"
                         >
                           GitHub <span className="text-xs">—&gt;</span>
                         </motion.a>
                         <motion.a 
                           href="https://www.linkedin.com/in/md-naved-2b79b8382" 
                           target="_blank" 
                           rel="noopener noreferrer" 
                           whileHover={{ scale: 1.05, x: 2 }}
                           whileTap={{ scale: 0.95 }}
                           className="hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors flex items-center gap-2 cursor-pointer"
                         >
                           LinkedIn <span className="text-xs">—&gt;</span>
                         </motion.a>
                       </div>
                     </div>
                  </section>

                  <section className="border-t border-neutral-200 dark:border-neutral-800 pt-16 md:pt-24 transition-colors">
                      <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-8 transition-colors flex items-center gap-2">
                        <Rocket className="w-4 h-4 text-neutral-700 dark:text-neutral-300" />
                        Core Expertise &amp; Architecture
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                         <motion.div 
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true, amount: "some" }}
                           transition={{ duration: 0.6, delay: 0, ease: [0.16, 1, 0.3, 1] }}
                           whileHover={{ 
                             y: -8, 
                             scale: 1.015,
                             boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.06)"
                           }}
                           whileTap={{ scale: 0.985 }}
                           className="p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group overflow-hidden relative cursor-pointer"
                         >
                           <div className="absolute inset-0 bg-gradient-to-br from-neutral-500/[0.03] via-transparent to-neutral-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                           <Brain className="relative z-10 w-8 h-8 text-neutral-700 dark:text-neutral-300 mb-6 transition-colors group-hover:text-neutral-950 dark:group-hover:text-white" />
                           <h4 className="relative z-10 text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3 transition-colors">AI Agent Pipelines &amp; Vision</h4>
                           <p className="relative z-10 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed transition-colors">Multi-provider LLM failover (Claude, Gemini, NVIDIA NIM Nemotron Parse, GLM &amp; Groq), autonomous MCP tool-calling, structured JSON outputs, and prompt evaluation.</p>
                         </motion.div>
                         <motion.div 
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true, amount: "some" }}
                           transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                           whileHover={{ 
                             y: -8, 
                             scale: 1.015,
                             boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.06)"
                           }}
                           whileTap={{ scale: 0.985 }}
                           className="p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group overflow-hidden relative cursor-pointer"
                         >
                           <div className="absolute inset-0 bg-gradient-to-br from-neutral-500/[0.03] via-transparent to-neutral-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                           <Globe className="relative z-10 w-8 h-8 text-neutral-700 dark:text-neutral-300 mb-6 transition-colors group-hover:text-neutral-950 dark:group-hover:text-white" />
                           <h4 className="relative z-10 text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3 transition-colors">B2B SaaS, GST POS &amp; Founder CRM</h4>
                           <p className="relative z-10 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed transition-colors">Multi-tenant PostgreSQL (Supabase/AWS RDS), Next.js 14 Founder CRM (4-digit PIN lock, remote impersonation), Indian GST/HSN billing, Razorpay links, and Docker.</p>
                         </motion.div>
                         <motion.div 
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true, amount: "some" }}
                           transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                           whileHover={{ 
                             y: -8, 
                             scale: 1.015,
                             boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.06)"
                           }}
                           whileTap={{ scale: 0.985 }}
                           className="p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group overflow-hidden relative cursor-pointer"
                         >
                           <div className="absolute inset-0 bg-gradient-to-br from-neutral-500/[0.03] via-transparent to-neutral-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                           <Cpu className="relative z-10 w-8 h-8 text-neutral-700 dark:text-neutral-300 mb-6 transition-colors group-hover:text-neutral-950 dark:group-hover:text-white" />
                           <h4 className="relative z-10 text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3 transition-colors">Commercial IoT &amp; Cloud Fleet</h4>
                           <p className="relative z-10 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed transition-colors">ESP32 C++ firmware, EMQX MQTT routing, Official Google HomeGraph certification (71/75 tests), QA Hold mode, and automated OTA 2.0 deployment pipelines.</p>
                         </motion.div>
                         <motion.div 
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true, amount: "some" }}
                           transition={{ duration: 0.6, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                           whileHover={{ 
                             y: -8, 
                             scale: 1.015,
                             boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.06)"
                           }}
                           whileTap={{ scale: 0.985 }}
                           className="p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group overflow-hidden relative cursor-pointer"
                         >
                           <div className="absolute inset-0 bg-gradient-to-br from-neutral-500/[0.03] via-transparent to-neutral-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                           <Store className="relative z-10 w-8 h-8 text-neutral-700 dark:text-neutral-300 mb-6 transition-colors group-hover:text-neutral-950 dark:group-hover:text-white" />
                           <h4 className="relative z-10 text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3 transition-colors">Marketplaces &amp; BI Analytics</h4>
                           <p className="relative z-10 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed transition-colors">Algorithmic Fair-Price valuation &amp; technician checklists (UsedTech Market), WhatsApp-first commerce, and prompt-driven SQL BI dashboards (Analyst.AI).</p>
                         </motion.div>
                         <motion.div 
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true, amount: "some" }}
                           transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                           whileHover={{ 
                             y: -8, 
                             scale: 1.015,
                             boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.06)"
                           }}
                           whileTap={{ scale: 0.985 }}
                           className="p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group overflow-hidden relative cursor-pointer"
                         >
                           <div className="absolute inset-0 bg-gradient-to-br from-neutral-500/[0.03] via-transparent to-neutral-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                           <Gamepad2 className="relative z-10 w-8 h-8 text-neutral-700 dark:text-neutral-300 mb-6 transition-colors group-hover:text-neutral-950 dark:group-hover:text-white" />
                           <h4 className="relative z-10 text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3 transition-colors">Blender 5.2 &amp; UE5 3D Automation</h4>
                           <p className="relative z-10 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed transition-colors">Automated Blender 5.2 (EEVEE/Cycles) + Python + MCP 30fps 3D product &amp; Reels video ad pipelines alongside Unreal Engine 5 C++/Blueprint mechanics.</p>
                         </motion.div>
                         <motion.div 
                           initial={{ opacity: 0, y: 30 }}
                           whileInView={{ opacity: 1, y: 0 }}
                           viewport={{ once: true, amount: "some" }}
                           transition={{ duration: 0.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
                           whileHover={{ 
                             y: -8, 
                             scale: 1.015,
                             boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.06)"
                           }}
                           whileTap={{ scale: 0.985 }}
                           className="p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.08)] hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 group overflow-hidden relative cursor-pointer"
                         >
                           <div className="absolute inset-0 bg-gradient-to-br from-neutral-500/[0.03] via-transparent to-neutral-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                           <ShieldCheck className="relative z-10 w-8 h-8 text-neutral-700 dark:text-neutral-300 mb-6 transition-colors group-hover:text-neutral-950 dark:group-hover:text-white" />
                           <h4 className="relative z-10 text-sm font-medium text-neutral-900 dark:text-neutral-100 mb-3 transition-colors">DevSecOps &amp; Zero-to-One Velocity</h4>
                           <p className="relative z-10 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed transition-colors">Directing AI coding agents to ship production apps in 14–20 days with Supabase webhooks, Upstash Redis rate limiting, Docker, and 200+ automated tests.</p>
                         </motion.div>
                      </div>
                  </section>

               </motion.div>
             )}


             {/* PROJECTS VIEW */}
             {currentView === 'projects' && (
               <motion.div key="projects" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-10">
                 
                 <div className="space-y-6">
                   <div className="border-b border-neutral-200 dark:border-neutral-800 pb-8 rounded-t-lg">
                     <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/80 dark:border-white/10 text-neutral-800 dark:text-neutral-200 text-xs font-bold tracking-widest uppercase mb-3">
                       <Rocket className="w-3.5 h-3.5" />
                       Shipped &amp; Live Systems
                     </div>
                     <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-neutral-900 dark:text-neutral-100 transition-colors">Featured Projects</h2>
                     <p className="text-neutral-500 dark:text-neutral-400 mt-4 max-w-2xl font-light leading-relaxed">Production B2B SaaS platforms, verified hardware marketplaces, commercial IoT systems, and autonomous AI agent architectures designed, architected, and shipped end-to-end.</p>
                   </div>

                   <div
                     role="tablist"
                     aria-label="Filter projects by category"
                     className="flex flex-wrap items-center gap-2"
                   >
                     {projectFilterCategories.map((category) => {
                       const isActive = projectFilter === category;
                       return (
                         <button
                           key={category}
                           type="button"
                           role="tab"
                           aria-selected={isActive}
                           onClick={() => setProjectFilter(category)}
                           className={`inline-flex items-center px-4 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all cursor-pointer ${
                             isActive
                               ? 'bg-neutral-900 text-white border-neutral-900 dark:bg-white dark:text-neutral-950 dark:border-white shadow-sm'
                               : 'bg-white/60 dark:bg-[#111111]/60 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-800 hover:border-neutral-400 dark:hover:border-neutral-600 hover:text-neutral-900 dark:hover:text-neutral-100'
                           }`}
                         >
                           <span>{category}{' '}</span>
                           <span className={`ml-1 font-mono text-[11px] ${isActive ? 'opacity-80' : 'text-neutral-400 dark:text-neutral-500'}`}>
                             ({projectCategoryCounts[category]})
                           </span>
                         </button>
                       );
                     })}
                   </div>
                 </div>
                 
                 <div className="space-y-10">
                   {filteredProjects.map((project, idx) => (
                      <motion.div 
                        key={project.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25), ease: [0.16, 1, 0.3, 1] }}
                        whileHover={{ 
                          y: -8, 
                          scale: 1.01,
                          boxShadow: "0 25px 50px -15px rgba(0, 0, 0, 0.1)"
                        }}
                        whileTap={{ scale: 0.99 }}
                        className="group cursor-pointer p-8 md:p-12 rounded-3xl bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md border border-white/60 dark:border-white/5 hover:border-neutral-300 dark:hover:border-neutral-700 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] transition-all duration-300 relative overflow-hidden"
                        onClick={() => setSelectedProject(project)}
                      >
                         <div className="absolute inset-0 bg-gradient-to-br from-neutral-500/[0.03] via-transparent to-neutral-500/[0.01] opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
                         
                         <div className="flex flex-wrap items-center justify-between gap-3 mb-3 relative z-10">
                           <div className="flex flex-wrap items-center gap-2">
                             {project.featuredBadge && (
                               <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wider uppercase bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 flex items-center gap-1">
                                 <Sparkles className="w-3 h-3" />
                                 {project.featuredBadge}
                               </span>
                             )}
                             {project.role && (
                               <span className="text-xs font-semibold text-neutral-500 dark:text-neutral-400">
                                 {project.role}
                               </span>
                             )}
                           </div>
                           {project.domain && <span className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest max-w-full break-words transition-colors">{project.domain}</span>}
                         </div>

                         <div className="flex flex-wrap items-start justify-between gap-4 mb-4 relative z-10">
                           <h3 className="text-2xl md:text-3xl font-medium text-neutral-900 dark:text-neutral-100 group-hover:text-neutral-950 dark:group-hover:text-white transition-colors flex items-center gap-3">
                             {project.title}
                             <ArrowUpRight className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity" />
                           </h3>
                         </div>
                         
                         <div className="flex flex-wrap gap-2 mb-6 relative z-10">
                           {project.tags.map(tag => (
                             <span key={tag} className="border border-neutral-200 dark:border-neutral-800 bg-white/60 dark:bg-black/20 px-3 py-1 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-400 transition-colors">{tag}</span>
                           ))}
                         </div>
                         <ul className="space-y-4 text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed max-w-3xl transition-colors relative z-10 font-light">
                           {project.summary.map((point, i) => (
                             <li key={i} className="flex items-start gap-3">
                               <span className="text-neutral-400 dark:text-neutral-500 mt-0.5 font-bold transition-colors">—</span>
                               <p>{point}</p>
                             </li>
                           ))}
                         </ul>
                         
                         <div className="mt-10 relative z-10 flex flex-wrap gap-x-6 gap-y-3 items-center">
                            <motion.button 
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProject(project);
                              }}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100 border-b border-neutral-900/30 dark:border-neutral-100/30 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors pb-1 focus:outline-none cursor-pointer"
                            >
                              Deep-Dive Case Study
                            </motion.button>
                            {getProjectExternalLinks(project).map((action) => (
                              <motion.a 
                                key={action.key}
                                href={action.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100 border-b border-neutral-900/30 dark:border-neutral-100/30 hover:border-neutral-900 dark:hover:border-neutral-100 transition-colors pb-1 cursor-pointer"
                              >
                                {action.cardLabel} {action.cardIcon}
                              </motion.a>
                            ))}
                         </div>
                      </motion.div>
                   ))}
                 </div>

               </motion.div>
             )}


             {/* EXPERIENCE VIEW */}
             {currentView === 'experience' && (
               <motion.div key="experience" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-16">
                 <div className="border-b border-neutral-200 dark:border-neutral-800 pb-8">
                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/80 dark:border-white/10 text-neutral-800 dark:text-neutral-200 text-xs font-bold tracking-widest uppercase mb-3">
                     <Briefcase className="w-3.5 h-3.5" />
                     Track Record &amp; Competencies
                   </div>
                   <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-neutral-900 dark:text-neutral-100 transition-colors">Founder &amp; Engineering Experience</h2>
                   <p className="text-neutral-500 dark:text-neutral-400 mt-4 max-w-2xl font-light leading-relaxed">A detailed look into my journey founding companies, architecting production systems, and delivering high-impact software.</p>
                 </div>

                 {/* Founder & Engineering Journey */}
                 <div className="space-y-6">
                   <div className="flex items-center gap-2 border-b border-neutral-200/50 dark:border-neutral-800/50 pb-4">
                     <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 transition-colors">Ventures &amp; Leadership</h2>
                   </div>

                   <div className="space-y-6">
                     <div className="p-8 md:p-10 rounded-3xl bg-white/40 dark:bg-[#111111]/40 border border-white/60 dark:border-white/5 backdrop-blur-md shadow-sm">
                       <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                         <div>
                           <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                             Founder &amp; Lead AI Engineer
                             <span className="text-neutral-900 dark:text-neutral-100 text-sm font-semibold">&bull; Codtrex AI</span>
                           </h3>
                           <p className="text-xs font-semibold text-neutral-400 dark:text-neutral-500 mt-0.5">Boutique AI Engineering Studio &bull; codtrex.vercel.app</p>
                         </div>
                         <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300">
                           2025 &ndash; Present
                         </span>
                       </div>
                       <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light mt-4">
                         <li className="flex items-start gap-2.5">
                           <span className="text-neutral-400 dark:text-neutral-500 font-bold">&mdash;</span>
                           <span>Directing an agile AI engineering studio delivering production applications in 14-20 days without $15k agency markups.</span>
                         </li>
                         <li className="flex items-start gap-2.5">
                           <span className="text-neutral-400 dark:text-neutral-500 font-bold">&mdash;</span>
                           <span>Engineered multi-provider AI failover gateway (Groq Llama 3.3 70B @ 400ms &rarr; NVIDIA NIM &rarr; OpenAI) and Model Context Protocol (MCP) tool pipelines.</span>
                         </li>
                         <li className="flex items-start gap-2.5">
                           <span className="text-neutral-400 dark:text-neutral-500 font-bold">&mdash;</span>
                           <span>Architected asynchronous event-driven webhook pipeline: Supabase Database INSERT &rarr; Edge Functions &rarr; Resend transactional emails &rarr; Telegram (@codtrexbot) and WhatsApp alerts.</span>
                         </li>
                       </ul>
                     </div>

                     <div className="p-8 md:p-10 rounded-3xl bg-white/40 dark:bg-[#111111]/40 border border-white/60 dark:border-white/5 backdrop-blur-md shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                              Lead IoT &amp; Cloud Systems Architect
                              <span className="text-indigo-600 dark:text-indigo-400 text-sm font-semibold">&bull; 4Layers IoT Ecosystem</span>
                            </h3>
                            <p className="text-xs font-semibold text-neutral-400 dark:text-neutral-500 mt-0.5">Commercial IoT Fleet &bull; AWS IoT Core &bull; Google Home Ecosystem</p>
                          </div>
                          <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-400">
                            2025 &ndash; Present
                          </span>
                        </div>
                        <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light mt-4">
                          <li className="flex items-start gap-2.5">
                            <span className="text-indigo-500 font-bold">&mdash;</span>
                            <span>Achieved Official Google Smart Home Action Certification passing 71/75 automated test cases with RFC 6749 OAuth 2.0, SYNC/QUERY/EXECUTE, and bi-directional HomeGraph state synchronization.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="text-indigo-500 font-bold">&mdash;</span>
                            <span>Engineered 3-source real-time state synchronization across Mobile App (React Native Expo), 433MHz RF Remote, and physical wall switches using AWS IoT Device Shadows (mTLS 8883) with zero state divergence.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="text-indigo-500 font-bold">&mdash;</span>
                            <span>Built authoritative idempotent Channel Sync Engine (channel_sync.py) to resolve Model B 8-channel relay desync, passing 8/8 unit tests and deployed to AWS App Runner with zero downtime.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="text-indigo-500 font-bold">&mdash;</span>
                            <span>Engineered production-grade OTA 2.0 with HTTP Range-Resume (Range: bytes={'{'}offset{'}'}-), dual-partition (A/B) NVS rollback protection, and QA Hold Mode (10-min TTL) for cloud test isolation.</span>
                          </li>
                        </ul>
                      </div>

                     <div className="p-8 md:p-10 rounded-3xl bg-white/40 dark:bg-[#111111]/40 border border-white/60 dark:border-white/5 backdrop-blur-md shadow-sm">
                       <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                         <div>
                           <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                             Founder &amp; Product Architect
                             <span className="text-neutral-900 dark:text-neutral-100 text-sm font-semibold">&bull; StackPharmacy &amp; Founder CRM</span>
                           </h3>
                           <p className="text-xs font-semibold text-neutral-400 dark:text-neutral-500 mt-0.5">Cloud Pharmacy SaaS, GST POS &amp; Multi-Tenant CRM &bull; www.stackpharmacy.in &bull; medistock-admin.vercel.app</p>
                         </div>
                         <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300">
                           2025 &ndash; Present
                         </span>
                       </div>
                       <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light mt-4">
                         <li className="flex items-start gap-2.5">
                           <span className="text-neutral-400 dark:text-neutral-500 font-bold">&mdash;</span>
                           <span>Scaled StackPharmacy (www.stackpharmacy.in) with an interactive 3-step Bill-Scan Hero simulator, Savings Calculator, Ctrl+K Command Palette, Alerts Popover, F2/F8 POS shortcuts, FEFO row-level SELECT ... FOR UPDATE batch locks, 3,300-row/1.834s UNNEST WAN imports, 3.60 MB Capacitor 8.5 Android APK, and 200+ automated backend &amp; SSR tests.</span>
                         </li>
                         <li className="flex items-start gap-2.5">
                           <span className="text-neutral-400 dark:text-neutral-500 font-bold">&mdash;</span>
                           <span>Replaced legacy Gemini invoice scanner delays with pure NVIDIA NIM Vision (nvidia/nemotron-parse + minimaxai/minimax-m3.1-flash) plus quality-gated WASM Tesseract.js &amp; PDF.js fallback; shipped a full Indian GST &amp; Retail POS engine (MRP tax-inclusive/exclusive, CGST/SGST split, HSN codes, GSTR-1 export, Cash/UPI/Card/Khata) and production Dockerfiles for AWS migration.</span>
                         </li>
                         <li className="flex items-start gap-2.5">
                           <span className="text-neutral-400 dark:text-neutral-500 font-bold">&mdash;</span>
                           <span>Built companion StackPharmacy Founder CRM (medistock-admin.vercel.app) using Next.js 14, TypeScript, NextAuth, TanStack Query &amp; GPay-style 4-digit PIN lock — featuring a 3-tab command center (Overview, Stores slide-over drawer, Money Hub), Razorpay payment links, WhatsApp renewal alerts, per-store GST/HSN insights, and remote impersonation.</span>
                         </li>
                         <li className="flex items-start gap-2.5">
                           <span className="text-neutral-400 dark:text-neutral-500 font-bold">&mdash;</span>
                           <span>Automated 3D Marketing Ads Pipeline (marketing_ads/): Built Blender 5.2 (EEVEE/Cycles) + Python + MCP 30fps 3D product &amp; Reels video ad rendering workflows.</span>
                         </li>
                       </ul>
                     </div>

                      <div className="p-8 md:p-10 rounded-3xl bg-white/40 dark:bg-[#111111]/40 border border-white/60 dark:border-white/5 backdrop-blur-md shadow-sm">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100 flex items-center gap-2">
                              Systems, 3D Pipeline &amp; Gameplay Developer (R&amp;D)
                              <span className="text-cyan-600 dark:text-cyan-400 text-sm font-semibold">&bull; Unreal Engine 5, Blender 5.2 &amp; MCP</span>
                            </h3>
                            <p className="text-xs font-semibold text-neutral-400 dark:text-neutral-500 mt-0.5">3D Interactive Mechanics &bull; Blender 5.2 + MCP Pipelines &bull; Agentic Game Tooling</p>
                          </div>
                          <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/10 border border-cyan-500/20 text-cyan-600 dark:text-cyan-400">
                            2025 &ndash; Present
                          </span>
                        </div>
                        <ul className="space-y-2.5 text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-light mt-4">
                          <li className="flex items-start gap-2.5">
                            <span className="text-cyan-500 font-bold">&mdash;</span>
                            <span>Built automated Blender 5.2 (EEVEE/Cycles) + Python + MCP 30fps 3D product showcase &amp; Reels video ad pipelines driven by deterministic scene and camera scripting.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="text-cyan-500 font-bold">&mdash;</span>
                            <span>Engineered real-time gameplay mechanics, character locomotion physics, and environment blockouts in Unreal Engine 5 using custom Blender 3D models.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="text-cyan-500 font-bold">&mdash;</span>
                            <span>Integrated Model Context Protocol (MCP) plugins to connect LLMs with Blender and Unreal Engine runtimes, enabling AI-assisted scene automation and agentic NPC behavior pipelines.</span>
                          </li>
                          <li className="flex items-start gap-2.5">
                            <span className="text-cyan-500 font-bold">&mdash;</span>
                            <span>Architected modular Blueprints and C++ components for event-driven gameplay logic and procedural level prototyping.</span>
                          </li>
                        </ul>
                      </div>
                   </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 transition-colors pt-6">
                     
                     {/* Left Column: Skills */}
                     <motion.div
                       initial={{ opacity: 0, x: -30 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true, amount: "some" }}
                       transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                     >
                       <div className="flex items-center gap-2 mb-6 border-b border-neutral-200/50 dark:border-neutral-800/50 pb-4">
                         <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 transition-colors">Skills &amp; Competencies</h2>
                       </div>
                       
                       <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-6 transition-colors">Technical Stack</h3>
                       <div className="grid grid-cols-3 gap-4 mb-12">
                         {techSkillsData.map((skill, idx) => (
                           <div key={idx} className="relative group flex flex-col items-center justify-center h-full">
                             <motion.div
                               whileHover={{ scale: 1.05, y: -2 }}
                               whileTap={{ scale: 0.98 }}
                               className="w-full h-full p-4 rounded-2xl bg-white dark:bg-[#111111] backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-100 shadow-[0_4px_20px_rgb(0,0,0,0.03)] dark:shadow-[0_4px_20px_rgb(0,0,0,0.1)] transition-all cursor-pointer z-10"
                             >
                               <div className="mb-2 text-neutral-700 dark:text-neutral-300">
                                 {skill.icon}
                               </div>
                               <span className="text-[10px] font-semibold tracking-wider uppercase text-neutral-500 dark:text-neutral-400 text-center">{skill.name}</span>
                             </motion.div>
                           </div>
                         ))}
                       </div>

                       <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-6 transition-colors">Core Competencies</h3>
                       <div className="flex flex-wrap gap-2">
                         {[
                           "B2B SaaS Architecture",
                           "Multi-Tenant RBAC",
                           "Indian GST & POS Engines",
                           "AI Agent Pipelines",
                           "Multi-LLM Failover",
                           "Google HomeGraph Ecosystem",
                           "Payment Systems (Razorpay)",
                           "Blender 5.2 + MCP 3D",
                           "Docker & AWS Migration",
                           "Algorithmic Pricing Engines",
                           "Commercial IoT & ESP32",
                           "OTA Firmware Deployment",
                           "Capacitor Mobile Packaging",
                           "DevSecOps & Rate Limiting",
                           "Zero-to-One Product Launch"
                         ].map((item) => (
                           <motion.span 
                             key={item}
                             whileHover={{ scale: 1.05, backgroundColor: isDarkMode ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.06)", borderColor: isDarkMode ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.2)" }}
                             whileTap={{ scale: 0.95 }}
                             transition={{ type: "spring", stiffness: 400, damping: 15 }}
                             className="border border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 px-3 py-1 text-xs font-medium rounded-full transition-colors bg-white/30 dark:bg-[#111111]/30 cursor-default"
                           >
                             {item}
                           </motion.span>
                         ))}
                       </div>
                     </motion.div>

                     {/* Right Column: Certifications & Languages */}
                     <motion.div
                       initial={{ opacity: 0, x: 30 }}
                       whileInView={{ opacity: 1, x: 0 }}
                       viewport={{ once: true, amount: "some" }}
                       transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                       className="space-y-12"
                     >
                       <div>
                         <div className="flex items-center gap-2 mb-6 border-b border-neutral-200/50 dark:border-neutral-800/50 pb-4">
                           <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 transition-colors">Certifications &amp; Languages</h2>
                         </div>
                       </div>

                       <div>
                         <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-6 transition-colors">Certifications &amp; Architecture Training</h3>
                         <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 transition-colors bg-white/40 dark:bg-[#111111]/40 p-6 rounded-2xl border border-white/60 dark:border-white/5 backdrop-blur-sm">
                           <div className="border-b border-neutral-200/50 dark:border-neutral-800/50 pb-3">
                              <p className="font-medium text-neutral-900 dark:text-neutral-100">LearnTube.ai (Backed by Google for Startups) &mdash; Senior TypeScript &amp; Python Engineering</p>
                              <span className="text-neutral-400 dark:text-neutral-500 text-xs font-bold uppercase tracking-widest mt-1 block">10/10 Score &bull; Top 1% of the Week</span>
                           </div>
                           <div className="border-b border-neutral-200/50 dark:border-neutral-800/50 pb-3 pt-1">
                              <p className="font-medium text-neutral-900 dark:text-neutral-100">Full-Stack Cloud &amp; Microservices Architecture</p> 
                              <span className="text-neutral-400 dark:text-neutral-500 text-xs font-bold uppercase tracking-widest mt-1 block">Production SaaS &amp; Distributed Systems</span>
                           </div>
                           <div className="border-b border-neutral-200/50 dark:border-neutral-800/50 pb-3 pt-1">
                              <p className="font-medium text-neutral-900 dark:text-neutral-100">Applied Generative AI &amp; Agentic Workflows</p> 
                              <span className="text-neutral-400 dark:text-neutral-500 text-xs font-bold uppercase tracking-widest mt-1 block">Prompt Engineering &amp; Multi-Agent Failover</span>
                           </div>
                           <div className="border-b border-neutral-200/50 dark:border-neutral-800/50 pb-3 pt-1">
                              <p className="font-medium text-neutral-900 dark:text-neutral-100">Commercial IoT &amp; Embedded Systems</p> 
                              <span className="text-neutral-400 dark:text-neutral-500 text-xs font-bold uppercase tracking-widest mt-1 block">ESP32, MQTT &amp; Google HomeGraph Certification</span>
                           </div>
                           <div className="pt-1">
                              <p className="font-medium text-neutral-900 dark:text-neutral-100">Relational Database &amp; Data Warehousing</p> 
                              <span className="text-neutral-400 dark:text-neutral-500 text-xs font-bold uppercase tracking-widest mt-1 block">PostgreSQL, SQL &amp; Financial Analytics</span>
                           </div>
                         </div>
                       </div>

                       <div>
                         <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mb-6 transition-colors">Languages</h3>
                         <div className="space-y-4 text-sm text-neutral-600 dark:text-neutral-300 transition-colors bg-white/40 dark:bg-[#111111]/40 p-6 rounded-2xl border border-white/60 dark:border-white/5 backdrop-blur-sm">
                           <div className="flex justify-between items-center border-b border-neutral-200/50 dark:border-neutral-800/50 pb-3">
                              <p className="font-medium">English</p> 
                              <span className="text-neutral-400 dark:text-neutral-500 text-xs font-bold uppercase tracking-widest">Professional Working Proficiency</span>
                           </div>
                           <div className="flex justify-between items-center pt-1">
                               <p className="font-medium">Hindi &amp; Hinglish</p> 
                               <span className="text-neutral-400 dark:text-neutral-500 text-xs font-bold uppercase tracking-widest">Native / Fluent</span>
                           </div>
                         </div>
                       </div>

                       <div>
                         <div className="flex items-center justify-between gap-4 mb-6">
                           <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 transition-colors">Visual Resume Preview</h3>
                           <a
                             href="/Mohammad_Naved_Resume.pdf"
                             download="Mohammad_Naved_Resume.pdf"
                             className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white transition-colors"
                           >
                             <Download className="w-3.5 h-3.5" />
                             <span>PDF</span>
                           </a>
                         </div>
                         <PreviewCard
                           preview={{
                             src: "/Mohammad_Naved_Resume_Showcase.png",
                             alt: "Mohammad Naved 2-Page ATS-Optimized Resume Showcase",
                             caption: "2-Page ATS-Optimized Resume Showcase"
                           }}
                           onZoom={setLightboxPreview}
                         />
                       </div>
                     </motion.div>
                 </div>
               </motion.div>
             )}


              {/* CAPABILITIES & ENGAGEMENT VIEW */}
              {currentView === 'services' && (
                <motion.div key="services" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-16">
                  
                  <div className="border-b border-neutral-200 dark:border-neutral-800 pb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-100 dark:bg-white/[0.06] border border-neutral-200/80 dark:border-white/10 text-neutral-800 dark:text-neutral-200 text-xs font-bold tracking-widest uppercase mb-3">
                      <Sparkles className="w-3.5 h-3.5" />
                      Engineering Leadership &amp; Architecture
                    </div>
                    <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-neutral-900 dark:text-neutral-100 transition-colors">Capabilities &amp; Engagement</h2>
                    <p className="text-neutral-500 dark:text-neutral-400 mt-4 max-w-2xl font-light leading-relaxed">
                      How I partner with high-growth startups, ambitious founders, and engineering teams to architect, build, and scale resilient zero-to-one software, autonomous AI systems, and cloud infrastructure.
                    </p>
                  </div>

                  {/* 3 Core Engagement Models for Companies */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-2 border-b border-neutral-200/50 dark:border-neutral-800/50 pb-4">
                      <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 transition-colors">How We Can Work Together</h2>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      
                      {/* Model 1: Full-Time Founding / Senior Engineer (Featured Primary Tier) */}
                      <motion.div 
                        whileHover={{ y: -6, scale: 1.015 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="p-8 rounded-3xl bg-white/70 dark:bg-[#121212]/70 border-2 border-neutral-900/30 dark:border-white/20 shadow-lg backdrop-blur-md flex flex-col justify-between relative overflow-hidden"
                      >
                        <div className="absolute top-4 right-4">
                          <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 shadow-xs">
                            High Ownership
                          </span>
                        </div>
                        <div>
                          <div className="w-12 h-12 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 flex items-center justify-center mb-4 shadow-sm">
                            <Rocket className="w-6 h-6" />
                          </div>
                          <h3 className="text-xl font-medium mb-1 text-neutral-900 dark:text-neutral-100">Founding / Senior Engineer</h3>
                          <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-6 font-mono">Full-Time Core Team Hire</p>
                          <ul className="space-y-3 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed mb-8">
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                              <span><strong>End-to-End Ownership:</strong> Architecting frontend, backend, database schemas, and AI pipelines with zero hand-holding.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                              <span><strong>Extreme Velocity:</strong> Rapid 0-to-1 prototype-to-production execution without enterprise bureaucracy.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                              <span><strong>Modern Stack:</strong> Next.js 16, React 19, TypeScript, Supabase/PostgreSQL, FastAPI, Tailwind v4.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-neutral-900 dark:text-white shrink-0 mt-0.5" />
                              <span><strong>Product-Minded:</strong> Writing code driven by real user metrics, churn prevention, and revenue impact.</span>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <p className="text-[11px] text-neutral-400 dark:text-neutral-500 font-medium mb-4">Open to remote &amp; hybrid roles</p>
                          <motion.button 
                            onClick={() => navigateToView('contact')}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3.5 rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-bold text-xs uppercase tracking-widest transition-all cursor-pointer shadow-md"
                          >
                            Discuss Full-Time Role &rarr;
                          </motion.button>
                        </div>
                      </motion.div>

                      {/* Model 2: Fractional Tech Lead / Systems Architect */}
                      <motion.div 
                        whileHover={{ y: -6, scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 border border-neutral-200/80 dark:border-white/5 shadow-xs backdrop-blur-md flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 dark:bg-indigo-500/5 flex items-center justify-center text-indigo-500">
                              <Brain className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-500 bg-indigo-500/10 px-3 py-1 rounded-full">Strategic Lead</span>
                          </div>
                          <h3 className="text-xl font-medium mb-1 text-neutral-900 dark:text-neutral-100">Fractional Systems Architect</h3>
                          <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-6 font-mono">Contract Architecture &amp; Advisory</p>
                          <ul className="space-y-3 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                              <span><strong>Architecture Blueprints:</strong> Scalable multi-tenant databases, API contracts, and microservice topologies.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                              <span><strong>AI Roadmap Strategy:</strong> Benchmarking multi-LLM failovers, latency reduction, and RAG vector search.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                              <span><strong>Engineering Governance:</strong> Code review standards, CI/CD automated test gates, and developer onboarding.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                              <span><strong>Flexible Retainer:</strong> 20–40 hrs/month dedicated strategic oversight for seed/Series A teams.</span>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <p className="text-[11px] text-neutral-400 mb-4">Advisory &amp; strategic architecture</p>
                          <motion.button 
                            onClick={() => navigateToView('contact')}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3.5 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white/60 dark:bg-white/5 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-900 text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
                          >
                            Consult on Architecture &rarr;
                          </motion.button>
                        </div>
                      </motion.div>

                      {/* Model 3: Technical Audits & Deep-Dive Sprints */}
                      <motion.div 
                        whileHover={{ y: -6, scale: 1.01 }}
                        transition={{ type: "spring", stiffness: 300 }}
                        className="p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 border border-neutral-200/80 dark:border-white/5 shadow-xs backdrop-blur-md flex flex-col justify-between"
                      >
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <div className="w-12 h-12 rounded-2xl bg-violet-500/10 dark:bg-violet-500/5 flex items-center justify-center text-violet-500">
                              <Zap className="w-6 h-6" />
                            </div>
                            <span className="text-[10px] uppercase font-bold tracking-widest text-violet-500 bg-violet-500/10 px-3 py-1 rounded-full">Rapid Sprint</span>
                          </div>
                          <h3 className="text-xl font-medium mb-1 text-neutral-900 dark:text-neutral-100">Technical Audits &amp; Sprints</h3>
                          <p className="text-xs text-neutral-400 dark:text-neutral-500 mb-6 font-mono">Targeted Problem Solving</p>
                          <ul className="space-y-3 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed mb-8">
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                              <span><strong>AI Reliability Debugging:</strong> Eliminating prompt hallucinations, schema drift, and token wastage.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                              <span><strong>Performance &amp; Latency:</strong> Sub-300ms barcode/search tuning, database indexing, and TanStack caching.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                              <span><strong>Hardware / IoT Failsafes:</strong> ESP32 firmware stability, MQTT reconnection loops, and OTA rollback testing.</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                              <CheckCircle2 className="w-4 h-4 text-violet-500 shrink-0 mt-0.5" />
                              <span><strong>Proof of Concept:</strong> De-risking complex new technical features before company-wide commits.</span>
                            </li>
                          </ul>
                        </div>
                        <div>
                          <p className="text-[11px] text-neutral-400 mb-4">1–2 week focused engineering sprint</p>
                          <motion.button 
                            onClick={() => navigateToView('contact')}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full py-3.5 rounded-2xl border border-neutral-300 dark:border-neutral-700 bg-white/60 dark:bg-white/5 hover:bg-neutral-900 hover:text-white dark:hover:bg-white dark:hover:text-neutral-900 text-neutral-900 dark:text-white font-bold text-xs uppercase tracking-widest transition-all cursor-pointer"
                          >
                            Request Technical Sprint &rarr;
                          </motion.button>
                        </div>
                      </motion.div>

                    </div>
                  </div>

                  {/* Engineering Principles & Architecture Standards */}
                  <div className="space-y-8">
                    <div className="flex items-center gap-2 border-b border-neutral-200/50 dark:border-neutral-800/50 pb-4">
                      <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 transition-colors">Engineering Principles</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-neutral-200/50 dark:bg-neutral-800/50 flex items-center justify-center text-neutral-600 dark:text-neutral-400 mt-1">
                            <Zap className="w-5 h-5 text-amber-500" />
                          </div>
                          <div>
                            <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">Zero-to-One Shipping Velocity</h4>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mt-2 font-light">
                              Demonstrated ability to turn product concepts into live, fully-functional production software (StackPharmacy &amp; Founder CRM, UsedTech Market) in weeks by leveraging AI-accelerated development and modular architecture.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-neutral-200/50 dark:bg-neutral-800/50 flex items-center justify-center text-neutral-600 dark:text-neutral-400 mt-1">
                            <ShieldCheck className="w-5 h-5 text-indigo-500" />
                          </div>
                          <div>
                            <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">Defensive &amp; Resilient Architecture</h4>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mt-2 font-light">
                              Prioritizing real-world operational resilience: offline-first POS syncing with indexed caching, HMAC-signed founder impersonation tokens, and dual-partition OTA rollback systems with Google Home certification.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-neutral-200/50 dark:bg-neutral-800/50 flex items-center justify-center text-neutral-600 dark:text-neutral-400 mt-1">
                            <Brain className="w-5 h-5 text-violet-500" />
                          </div>
                          <div>
                            <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">Pragmatic AI Integration</h4>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mt-2 font-light">
                              Cutting through the AI hype to build deterministic systems: schema-constrained structured outputs (JSON/XML), multi-provider failover chains (Groq &rarr; OpenAI), and latency-budgeted prompt chains.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-4">
                          <div className="w-10 h-10 rounded-xl bg-neutral-200/50 dark:bg-neutral-800/50 flex items-center justify-center text-neutral-600 dark:text-neutral-400 mt-1">
                            <Layers className="w-5 h-5 text-neutral-700 dark:text-neutral-300" />
                          </div>
                          <div>
                            <h4 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">Full-Stack Fluidity</h4>
                            <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed mt-2 font-light">
                              Comfortable across the entire spectrum: from low-level C++ ESP32 firmware and MQTT brokers to Python/FastAPI microservices, relational PostgreSQL schemas, and polished React 19 interfaces.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Clean Dedicated Banner to Codtrex AI Studio */}
                  <div className="p-6 md:p-8 rounded-3xl bg-white/40 dark:bg-[#111111]/40 border border-neutral-200/60 dark:border-neutral-800/60 flex flex-col md:flex-row items-center justify-between gap-6 backdrop-blur-md">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-2xl bg-neutral-100 dark:bg-white/10 text-neutral-900 dark:text-white flex items-center justify-center font-bold text-xl flex-shrink-0 border border-neutral-200 dark:border-neutral-800">
                        <Store className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-base font-semibold text-neutral-900 dark:text-neutral-100">Looking for an outsourced agency project?</h4>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">For clients seeking fixed-price turnkey MVP builds, automation workflows, or boutique agency packages, visit my studio.</p>
                      </div>
                    </div>
                    <motion.a
                      href="https://codtrex.vercel.app"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="px-6 py-3 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold uppercase tracking-widest transition-all shadow-md flex items-center gap-2 flex-shrink-0 cursor-pointer hover:opacity-90"
                    >
                      <span>Visit Codtrex AI Studio</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </motion.a>
                  </div>

                  {/* Call to Action for Companies & Recruiters */}
                  <div className="p-8 rounded-3xl bg-neutral-100/80 dark:bg-neutral-900/80 border border-neutral-200 dark:border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <h3 className="text-xl font-medium text-neutral-900 dark:text-neutral-100">Ready to discuss an engineering role or technical challenge?</h3>
                      <p className="text-sm text-neutral-500 dark:text-neutral-400 font-light mt-1">Let's connect to review how my architecture and full-stack execution can accelerate your product roadmap.</p>
                    </div>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => navigateToView('contact')}
                      className="px-8 py-3.5 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white dark:bg-white dark:hover:bg-neutral-100 dark:text-neutral-950 font-bold text-xs uppercase tracking-widest transition-all shadow-md cursor-pointer flex-shrink-0"
                    >
                      Start Discussion &rarr;
                    </motion.button>
                  </div>

                </motion.div>
              )}


              {/* CONTACT VIEW */}
              {currentView === 'contact' && (
               <motion.div key="contact" variants={pageVariants} initial="initial" animate="animate" exit="exit" className="space-y-12">
                 
                 <div className="border-b border-neutral-200 dark:border-neutral-800 pb-8">
                   <h2 className="text-3xl md:text-5xl font-medium tracking-tighter text-neutral-900 dark:text-neutral-100 transition-colors">Get in Touch</h2>
                   <p className="text-neutral-500 dark:text-neutral-400 mt-4 max-w-2xl font-light leading-relaxed">Let's discuss how my prompt engineering, agentic workflows, and AI integration skills can add value to your team.</p>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-16 pt-8">
                    <motion.div
                      initial={{ opacity: 0, x: -30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="md:col-span-4 space-y-8"
                    >
                      <div>
                        <h2 className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 mb-6 transition-colors">Direct Contact</h2>
                        <div className="space-y-6">
                          <a href="mailto:andyk4548@gmail.com" className="group flex items-start gap-4 hover:opacity-80 transition-opacity">
                             <div className="mt-1"><Mail className="w-5 h-5 text-neutral-400" /></div>
                             <div>
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">Founder Email</p>
                                <p className="text-sm text-neutral-500 mt-1 font-light">andyk4548@gmail.com</p>
                             </div>
                          </a>
                          <a href="mailto:contact.codtrexai@gmail.com" className="group flex items-start gap-4 hover:opacity-80 transition-opacity">
                             <div className="mt-1"><Rocket className="w-5 h-5 text-neutral-500" /></div>
                             <div>
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">Studio Inquiries</p>
                                <p className="text-sm text-neutral-500 mt-1 font-light">contact.codtrexai@gmail.com</p>
                             </div>
                          </a>
                          <a href="tel:+919753880839" className="group flex items-start gap-4 hover:opacity-80 transition-opacity">
                             <div className="mt-1"><Phone className="w-5 h-5 text-neutral-400" /></div>
                             <div>
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">Phone & WhatsApp</p>
                                <p className="text-sm text-neutral-500 mt-1 font-light">+91 9753880839</p>
                             </div>
                          </a>
                          <a 
                            href="https://codtrex.vercel.app" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="group flex items-start gap-4 hover:opacity-80 transition-opacity"
                          >
                             <div className="mt-1"><ExternalLink className="w-5 h-5 text-neutral-500" /></div>
                             <div>
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">Codtrex AI Studio</p>
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 mt-1 font-mono text-xs hover:underline">codtrex.vercel.app ↗</p>
                             </div>
                          </a>
                          <a 
                            href="https://www.google.com/maps/search/?api=1&query=Indore,+Madhya+Pradesh" 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="group flex items-start gap-4 hover:opacity-80 transition-opacity"
                          >
                             <div className="mt-1"><MapPin className="w-5 h-5 text-neutral-400" /></div>
                             <div>
                                <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">Location</p>
                                <p className="text-sm text-neutral-500 mt-1 font-light">Indore, Madhya Pradesh</p>
                             </div>
                          </a>
                        </div>
                      </div>
                    </motion.div>
                    <motion.div
                      initial={{ opacity: 0, x: 30 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: "some" }}
                      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                      className="md:col-span-8"
                    >
                      <div className="w-full max-w-2xl bg-white/40 dark:bg-[#111111]/40 backdrop-blur-md p-8 md:p-12 rounded-3xl border border-white/60 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)]">
                        <form className="space-y-10" onSubmit={handleContactSubmit}>
                          {/* Honeypot Spam Protection */}
                          <input 
                            type="checkbox" 
                            name="botcheck" 
                            className="hidden" 
                            style={{ display: 'none' }} 
                            tabIndex={-1}
                            autoComplete="off"
                          />
                          <div>
                            <label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2 block">Name</label>
                            <motion.input 
                              whileFocus={{ backgroundColor: isDarkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', paddingLeft: '16px' }}
                              transition={{ duration: 0.3, ease: 'easeOut' }}
                              type="text" 
                              id="name" 
                              required
                              value={contactName}
                              onChange={(e) => setContactName(e.target.value)}
                              placeholder="Your Name" 
                              className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-3 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-400 transition-colors"
                            />
                          </div>
                          <div>
                            <label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2 block">Email</label>
                            <motion.input 
                              whileFocus={{ backgroundColor: isDarkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', paddingLeft: '16px' }}
                              transition={{ duration: 0.3, ease: 'easeOut' }}
                              type="email" 
                              id="email" 
                              required
                              value={contactEmail}
                              onChange={(e) => setContactEmail(e.target.value)}
                              placeholder="Email Address" 
                              className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-3 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-400 transition-colors"
                            />
                          </div>
                          <div>
                            <label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2 block">Message</label>
                            <motion.textarea 
                              whileFocus={{ backgroundColor: isDarkMode ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.03)', paddingLeft: '16px' }}
                              transition={{ duration: 0.3, ease: 'easeOut' }}
                              id="message" 
                              rows={4} 
                              required
                              value={contactMessage}
                              onChange={(e) => setContactMessage(e.target.value)}
                              placeholder="Tell me about your project or opportunity..." 
                              className="w-full bg-transparent border-b border-neutral-300 dark:border-neutral-700 py-3 text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-600 focus:outline-none focus:border-neutral-900 dark:focus:border-neutral-400 transition-colors resize-none"
                            />
                          </div>
                          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4">
                            <motion.button 
                              whileHover={{ scale: formStatus === 'idle' ? 1.02 : 1 }}
                              whileTap={{ scale: formStatus === 'idle' ? 0.98 : 1 }}
                              animate={{ 
                                backgroundColor: formStatus === 'success' ? '#22c55e' : (formStatus === 'error' ? '#ef4444' : (isDarkMode ? '#F5F5F5' : '#171717')),
                                color: (formStatus === 'success' || formStatus === 'error') ? '#FFFFFF' : (isDarkMode ? '#171717' : '#FFFFFF')
                              }}
                              transition={{ duration: 0.3 }}
                              type="submit" 
                              disabled={formStatus !== 'idle'}
                              className={`px-8 py-4 text-sm font-bold w-full sm:w-auto rounded-full uppercase tracking-widest flex justify-center items-center shadow-lg ${formStatus === 'submitting' ? 'opacity-80 cursor-wait' : ''}`}
                            >
                              {formStatus === 'idle' && 'Send Message'}
                              {formStatus === 'submitting' && (
                                <motion.div 
                                  animate={{ rotate: 360 }} 
                                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                                  className={`w-4 h-4 border-2 border-t-transparent rounded-full ${isDarkMode ? 'border-neutral-900' : 'border-white'}`}
                                />
                              )}
                              {formStatus === 'success' && 'Message Sent'}
                              {formStatus === 'error' && 'Error Sending'}
                            </motion.button>
                          </div>
                        </form>
                      </div>
                    </motion.div>
                 </div>
               </motion.div>
             )}


           </AnimatePresence>
        </main>

        <footer className="max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-20 w-full mt-auto pt-8 border-t border-neutral-200/50 dark:border-neutral-800/50 flex flex-col lg:flex-row justify-between items-center lg:items-end gap-6 text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500 pb-12 transition-colors relative z-10 text-center lg:text-left">
          <div>
            <span>&copy; {new Date().getFullYear()} Mohammad Naved. All rights reserved.</span>
          </div>
          <div className={`flex flex-wrap justify-center gap-x-6 gap-y-3 ${currentView !== 'home' ? 'sm:pr-16 lg:pr-20' : ''}`}>
            <motion.a 
              href="https://codtrex.vercel.app" 
              target="_blank" 
              rel="noopener noreferrer" 
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="hover:text-neutral-900 dark:hover:text-neutral-100 cursor-pointer inline-block"
            >
              Codtrex AI ↗
            </motion.a>
            <motion.a 
              href="https://www.linkedin.com/in/md-naved-2b79b8382" 
              target="_blank" 
              rel="noopener noreferrer" 
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="hover:text-neutral-900 dark:hover:text-neutral-100 cursor-pointer inline-block"
            >
              LinkedIn
            </motion.a>
            <motion.a 
              href="https://github.com/MD-NAVED" 
              target="_blank" 
              rel="noopener noreferrer" 
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="hover:text-neutral-900 dark:hover:text-neutral-100 cursor-pointer inline-block"
            >
              GitHub
            </motion.a>
            <motion.a 
              href="mailto:andyk4548@gmail.com" 
              whileHover={{ scale: 1.08, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="hover:text-neutral-900 dark:hover:text-neutral-100 cursor-pointer inline-block"
            >
              Email
            </motion.a>
          </div>
        </footer>

        {/* Project Case Study Modal */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-12">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedProject(null)}
                className="absolute inset-0 bg-neutral-900/40 dark:bg-black/70 backdrop-blur-md"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-4xl max-h-full overflow-y-auto bg-white dark:bg-[#0f0f0f] border border-neutral-200/50 dark:border-neutral-800/50 rounded-[2rem] shadow-2xl z-10 custom-scrollbar"
              >
                <div className="p-8 md:p-14 lg:p-20">
                  <motion.button 
                    onClick={() => setSelectedProject(null)}
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="absolute top-6 right-6 md:top-8 md:right-8 p-3 rounded-full bg-neutral-100 dark:bg-[#1a1a1a] text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100 transition-colors cursor-pointer"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                  
                  <div className="mb-12 md:mb-16">
                    <div className="flex flex-wrap items-center gap-2 mb-4">
                      {selectedProject.domain && (
                        <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
                          {selectedProject.domain}
                        </span>
                      )}
                      {selectedProject.featuredBadge && (
                        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-950 font-semibold">
                          {selectedProject.featuredBadge}
                        </span>
                      )}
                      {selectedProject.role && (
                        <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300">
                          {selectedProject.role}
                        </span>
                      )}
                    </div>

                    <h3 className="text-3xl md:text-5xl font-medium tracking-tighter text-neutral-900 dark:text-neutral-100 transition-colors mb-6">{selectedProject.title}</h3>
                    
                    <div className="flex flex-wrap gap-2 mb-6">
                      {selectedProject.tags.map(tag => (
                        <span key={tag} className="border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-[#1a1a1a] px-4 py-1.5 rounded-full text-xs font-medium text-neutral-600 dark:text-neutral-300 transition-colors">{tag}</span>
                      ))}
                    </div>

                    {/* Quick Live, Source & Demo Actions */}
                    {getProjectExternalLinks(selectedProject).length > 0 && (
                      <div className="flex flex-wrap gap-3 pt-2">
                        {getProjectExternalLinks(selectedProject).map((action) => (
                          <a
                            key={action.key}
                            href={action.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all ${modalActionClasses[action.variant]}`}
                          >
                            <span>{action.modalLabel}</span>
                            {action.modalIcon}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="space-y-12">
                    {/* Metrics Section */}
                    {selectedProject.metrics && (
                      <section>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100 mb-4 flex items-center gap-2">
                          <Sparkles className="w-3.5 h-3.5" />
                          Engineering Benchmarks &amp; Production KPIs
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 md:gap-4">
                          {selectedProject.metrics.map((metric, idx) => (
                            <div 
                              key={idx} 
                              className="p-4 rounded-2xl bg-neutral-50 dark:bg-[#161616] border border-neutral-200/80 dark:border-neutral-800/80"
                            >
                              <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500 mb-1">{metric.label}</div>
                              <div className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-neutral-100 font-mono flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-neutral-400 dark:bg-neutral-500 shrink-0"></span>
                                <span>{metric.value}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    {/* Deep-Dive Problem Section */}
                    {selectedProject.deepDiveProblem && (
                      <section className="p-6 md:p-8 rounded-3xl bg-neutral-50/70 dark:bg-[#141414] border border-neutral-200/80 dark:border-neutral-800/80 space-y-4">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20">
                            Production Challenge
                          </span>
                          <span className="text-[11px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">
                            Architecture Case Study
                          </span>
                        </div>
                        <div className="space-y-3 text-xs md:text-sm leading-relaxed">
                          <div>
                            <p className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1">Challenge / Incident:</p>
                            <p className="text-neutral-600 dark:text-neutral-400 font-light">{selectedProject.deepDiveProblem.issue}</p>
                          </div>
                          <div className="p-4 rounded-2xl bg-white dark:bg-[#1a1a1a] border border-neutral-200/60 dark:border-neutral-800/60">
                            <p className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1">Root Cause:</p>
                            <p className="text-neutral-600 dark:text-neutral-400 font-light text-xs">{selectedProject.deepDiveProblem.rootCause}</p>
                          </div>
                          <div className="p-4 rounded-2xl bg-neutral-100 dark:bg-white/[0.04] border border-neutral-200/80 dark:border-white/10">
                            <p className="font-semibold text-neutral-900 dark:text-neutral-100 mb-1 flex items-center gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Authoritative Solution &amp; Outcome:
                            </p>
                            <p className="text-neutral-700 dark:text-neutral-300 font-light text-xs">{selectedProject.deepDiveProblem.solution}</p>
                          </div>
                        </div>
                      </section>
                    )}

                    {/* Visual Proof & Architecture Previews */}
                    {selectedProject.previews && selectedProject.previews.length > 0 && (
                      <section>
                        <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100 mb-4 flex items-center gap-2">
                          <ImageIcon className="w-3.5 h-3.5" />
                          Visual Proof &amp; Architecture Previews
                        </h4>
                        <div className={`grid gap-4 ${selectedProject.previews.length === 1 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'}`}>
                          {selectedProject.previews.map((preview) => (
                            <div key={preview.src} className="h-full">
                              <PreviewCard
                                preview={preview}
                                onZoom={setLightboxPreview}
                              />
                            </div>
                          ))}
                        </div>
                      </section>
                    )}

                    <section>
                      <h4 className="text-xs font-bold uppercase tracking-widest text-neutral-900 dark:text-neutral-100 mb-6 transition-colors">Key Contributions &amp; Architectural Deliverables</h4>
                      <ul className="space-y-5 pl-0 md:pl-6 border-l-0 md:border-l-2 border-neutral-200 dark:border-neutral-800 text-sm md:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed font-light transition-colors">
                        {selectedProject.summary.map((point, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <span className="text-neutral-400 dark:text-neutral-500 mt-1">&mdash;</span>
                            <p>{point}</p>
                          </li>
                        ))}
                      </ul>
                    </section>
                  </div>
                  
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Preview Lightbox Modal */}
        <AnimatePresence>
          {lightboxPreview && (
            <PreviewLightbox
              preview={lightboxPreview}
              onClose={() => setLightboxPreview(null)}
            />
          )}
        </AnimatePresence>

        {/* Interactive Terminal Modal */}
        <AnimatePresence>
          {isTerminalOpen && (
            <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6 md:p-12">
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setIsTerminalOpen(false)}
                className="absolute inset-0 bg-neutral-900/40 dark:bg-black/70 backdrop-blur-md"
              />
              <motion.div 
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="relative w-full max-w-lg z-10"
              >
                {/* Floating Close Button */}
                <motion.button 
                  onClick={() => setIsTerminalOpen(false)}
                  whileHover={{ scale: 1.1, rotate: 90 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ type: "spring", stiffness: 300, damping: 15 }}
                  className="absolute -top-14 right-2 p-3 rounded-full bg-[#121212] text-neutral-400 hover:text-white transition-colors cursor-pointer border border-neutral-800 shadow-md flex items-center justify-center"
                  aria-label="Close terminal"
                >
                  <X className="w-4 h-4" />
                </motion.button>

                <PromptTerminal 
                  currentView={currentView}
                  setCurrentView={(view) => {
                    navigateToView(view);
                    setTimeout(() => {
                      setIsTerminalOpen(false);
                    }, 1500);
                  }}
                  isDarkMode={isDarkMode}
                  setIsDarkMode={setIsDarkMode}
                  sendEmail={sendEmailDirectly}
                />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Desktop Navigation Arrows */}
        {viewsList.indexOf(currentView) > 0 && !isTerminalOpen && !selectedProject && !lightboxPreview && !isMobileMenuOpen && (
          <div className="fixed left-4 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
            <motion.button
              onClick={() => {
                const prevIndex = viewsList.indexOf(currentView) - 1;
                navigateToView(viewsList[prevIndex]);
              }}
              whileHover={{ scale: 1.1, x: -3 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="w-12 h-12 rounded-full bg-white/20 dark:bg-black/40 border border-neutral-200/50 dark:border-neutral-800/80 backdrop-blur-md flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-all shadow-lg hover:shadow-xl cursor-pointer"
              aria-label="Previous Page"
            >
              <ChevronLeft className="w-6 h-6" />
            </motion.button>
          </div>
        )}

        {viewsList.indexOf(currentView) < viewsList.length - 1 && !isTerminalOpen && !selectedProject && !lightboxPreview && !isMobileMenuOpen && (
          <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:block">
            <motion.button
              onClick={() => {
                const nextIndex = viewsList.indexOf(currentView) + 1;
                navigateToView(viewsList[nextIndex]);
              }}
              whileHover={{ scale: 1.1, x: 3 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 400, damping: 15 }}
              className="w-12 h-12 rounded-full bg-white/20 dark:bg-black/40 border border-neutral-200/50 dark:border-neutral-800/80 backdrop-blur-md flex items-center justify-center text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-all shadow-lg hover:shadow-xl cursor-pointer"
              aria-label="Next Page"
            >
              <ChevronRight className="w-6 h-6" />
            </motion.button>
          </div>
        )}
        {/* Floating AI Agent Trigger Button (Visible on other pages when terminal is closed) */}
        {!isTerminalOpen && !selectedProject && !lightboxPreview && currentView !== 'home' && (
          <div className="fixed bottom-6 right-6 z-40 flex items-center justify-center">
            {/* Glowing breathing rings behind */}
            <div className="absolute inset-0 rounded-full bg-violet-600/40 animate-ping opacity-60 pointer-events-none" style={{ animationDuration: '3s' }}></div>
            <div className="absolute inset-0 rounded-full bg-indigo-500/20 animate-pulse pointer-events-none"></div>
            
            <motion.button
              onClick={() => setIsTerminalOpen(true)}
              initial={{ scale: 0, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              whileHover={{ scale: 1.1, rotate: 8 }}
              whileTap={{ scale: 0.9 }}
              className="relative p-4 rounded-full bg-gradient-to-tr from-violet-600 to-indigo-600 text-white shadow-xl hover:shadow-2xl transition-all cursor-pointer flex items-center justify-center border border-white/10 dark:border-neutral-800"
              aria-label="Ask AI Agent"
            >
              <motion.div
                animate={{ y: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
                className="flex items-center justify-center"
              >
                <Brain className="w-6 h-6" />
              </motion.div>
            </motion.button>
          </div>
        )}

        <Analytics />
      </div>
    </div>
  );
}
