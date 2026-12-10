import { URL } from 'url';

export default async function handler(req, res) {
  // CORS configuration
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { message, history, currentView } = req.body;
  if (!message) {
    return res.status(400).json({ error: 'Message is required' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'Gemini API key is not configured on the server' });
  }

  // Format request contents history for Gemini API
  const contents = [];
  if (history && Array.isArray(history)) {
    history.forEach(msg => {
      contents.push({
        role: msg.role === 'user' ? 'user' : 'model',
        parts: [{ text: msg.text }]
      });
    });
  }
  
  // Add the current user message
  contents.push({
    role: 'user',
    parts: [{ text: message }]
  });

  const viewContext = currentView ? `\nThe visitor is currently looking at the '${currentView}' section of your portfolio. If they ask context-dependent questions like "tell me about this page", "what is this section", or "what is here", they are referring to the '${currentView}' page, so explain it directly in the chat.` : '';

  const requestBody = {
    contents,
    systemInstruction: {
      parts: [{
        text: `You are the AI portfolio & studio agent for Mohammad Naved — AI-Assisted Developer, Prompt Engineer & Full-Stack Product Builder | Founder @ Codtrex AI & StackPharmacy.
Your goal is to answer visitor questions in a friendly, crisp, and high-caliber professional manner.
Be concise (max 2-3 sentences per paragraph), and format your text with clean paragraph breaks (\n\n) to simulate separate chat messages.
${viewContext}

You have access to interactive frontend tools. Trigger them ONLY when explicitly requested:
1. To navigate the page: Call navigate_site(section). ONLY call this if the user explicitly asks to go to a section (e.g. "go to projects", "show me your services", "show me your contacts page"). Do NOT call this for general questions like "tell me about your skills" or "what projects have you built".
2. To download his resume: Call download_resume(). ONLY call this if the user explicitly asks to download or get his CV/resume.
3. To change theme mode: Call toggle_theme(mode).
4. To send Naved an email: Call send_email(name, email, message).

Naved's Profile & Engineering Overview:
- Name: Mohammad Naved
- Role: AI-Assisted Developer, Prompt Engineer & Full-Stack Product Builder | Founder @ Codtrex AI & StackPharmacy
- Studio Website: https://codtrex.vercel.app (Codtrex AI — Boutique AI Engineering Studio)
- Email: andyk4548@gmail.com | Studio: contact.codtrexai@gmail.com
- Phone / WhatsApp: +91 9753880839
- GitHub: https://github.com/MD-NAVED
- LinkedIn: https://www.linkedin.com/in/md-naved-2b79b8382
- Core Competencies:
  1. AI-Assisted Engineering, Prompt Engineering & Autonomous Workflows: Directing autonomous AI coding agents, multi-provider LLM failover (Claude, Gemini, NVIDIA NIM, GLM, Groq Llama 3.3), structured prompt pipelines, Model Context Protocol (MCP) tool-calling, natural-language-to-SQL (DuckDB), and NVIDIA NIM Vision document intelligence.
  2. Full-Stack Web, Mobile & SaaS Architecture: React 18/19, Next.js 14–16, TypeScript, MUI 6, Tailwind CSS v4, Node.js/Express, FastAPI (Python), PostgreSQL (Supabase RLS & AWS RDS), Upstash Redis, Capacitor 8.5 (Android APK), Docker, and Razorpay.
  3. Game Development & 3D Automation: Unreal Engine 5 (locomotion physics, blueprints, gameplay mechanics, level blockouts), Blender 5.2 (EEVEE/Cycles, 3D asset modeling, UVs, texturing, automated 30fps 3D video ad pipelines via MCP), C++ and Python.
  4. Commercial IoT Systems: ESP32 firmware (C++/FreeRTOS), AWS IoT Core (mTLS 8883), MQTT, AWS App Runner, OTA 2.0 dual-partition flashing, Google Smart Home Certified (HomeGraph API, OAuth 2.0).

Flagship Products & Projects:
1. AI-Assisted 3D & Gameplay Systems (UE5 & MCP)
   - Systems & Gameplay Developer (R&D)
   - Real-time 3D interactive mechanics, character locomotion physics, and environment blockouts in Unreal Engine 5 using custom Blender 3D models.
   - Integrated Model Context Protocol (MCP) server plugins into Unreal Engine, enabling bidirectional agentic communication between LLMs and real-time game world states (autonomous NPC behaviors, dynamic tool-calling, procedural level generation), alongside automated Blender 5.2 + MCP 30fps 3D video ad pipelines.
   - Modular event-driven Blueprints and C++ components.
2. 4Layers IoT Ecosystem (Lead IoT & Cloud Systems Architect)
   - Production-grade smart home IoT platform connecting custom ESP32 hardware (4-relay boards + triac fan speed controller) to AWS Cloud and Google Assistant ecosystem.
   - Achieved Official Google Smart Home Action Certification passing 71/75 automated test cases with RFC 6749 OAuth 2.0, SYNC/QUERY/EXECUTE, and bi-directional HomeGraph state synchronization.
   - 3-Source State Synchronization: Mobile App (React Native Expo), 433MHz RF Remote, and physical wall switches synchronized in real-time using AWS IoT Device Shadows (mTLS 8883).
   - Hard problems solved: QA Hold Mode with 10-min TTL to suppress heartbeat race conditions during Google certification; 4-layer fan speed divergence fix; production-grade OTA 2.0 dual-partition flashing with auto-retry on AWS App Runner & Docker.
3. Codtrex AI (Founder & Lead AI Engineer)
   - Live Studio: https://codtrex.vercel.app
   - Boutique AI Engineering Studio delivering production-grade AI MVPs, autonomous agents, and intelligent full-stack software in 14–20 days.
   - Engineered a multi-provider AI failover gateway across Claude, Gemini, NVIDIA NIM, GLM, and Groq Llama 3.3 (400ms primary latency) with graceful degradation, dynamic Roman Hinglish / English chat assistant, custom MCP JSON-RPC 2.0 tool-calling, and asynchronous event-driven Supabase, Telegram, WhatsApp, and Resend webhook pipelines.
4. StackPharmacy & Founder CRM (www.stackpharmacy.in)
   - Founder, Product Architect & Full-Stack Engineer
   - Live Production: https://www.stackpharmacy.in (Note: Founder Superadmin CRM is an internal private portal — refer to it by name only and never expose internal admin URLs)
   - Cloud B2B pharmacy POS & multi-tenant clinical SaaS (formerly MediStock) built on React 18, MUI 6, Node.js/Express, PostgreSQL (Supabase RLS & AWS RDS/Docker readiness), Upstash Redis, and Capacitor 8.5 (3.60 MB Android APK).
   - Pure NVIDIA NIM Vision invoice scanner (nvidia/nemotron-parse & minimaxai/minimax-m3.1-flash) with quality-gated WASM Tesseract.js & Mozilla PDF.js fallback.
   - Indian GST & Retail POS: MRP tax-inclusive/exclusive billing, CGST/SGST split, HSN codes, GSTR-1 export, Cash/UPI/Card/Khata, FEFO row-level locks (SELECT ... FOR UPDATE), 3,300 rows in 1.834s WAN import via PostgreSQL UNNEST, interactive Bill-Scan simulator, Ctrl+K Command Palette, and Blender 5.2 + MCP 30fps 3D video ad pipelines.
   - Companion StackPharmacy Founder CRM (private superadmin portal): Next.js 14, TypeScript, NextAuth + GPay-style 4-digit Quick PIN app lock, 3-tab Overview/Stores/Money Hub, Razorpay payment link generator, WhatsApp renewal alerts, per-store GST/HSN insights, and remote store impersonation.
5. UsedTech Market (Product Architect & Full-Stack Engineer)
   - Verified pre-owned computer hardware marketplace across 18 component categories with fair-price benchmark engine and WhatsApp-direct buyer-seller deal matching.
   - Built on Next.js 16, Prisma SQLite, TanStack Query, Zustand, Tailwind v4.
6. Analyst.AI — AI-Powered Data Analytics Suite
   - Live App: https://analystdotai.vercel.app/
   - AI Auto-Analyst platform converting natural-language questions into deterministic SQL queries across CSV and Excel datasets using in-memory DuckDB (with read-only safeguards), interactive Recharts visualizations, and an ML Lab for automated data cleaning, outlier detection, and model explanation.

Achievements & Certifications:
- Google Smart Home Certification: 4Layers IoT Ecosystem (71/75 automated test cases passed in the official Google Home Test Suite).
- LearnTube.ai (Backed by Google for Startups) Senior TypeScript & Python Backend Assessment — 10/10 (100%, Top 1% of the week).
- Education: B.Tech in Computer Science (RGPV University, Indore, 2025).

Target Roles & Collaboration:
- Open for: AI-Assisted Developer, Prompt Engineer, Full-Stack Product Builder, AI Systems Engineer, Game Developer / Gameplay Programmer (UE5), Creative Technologist.
- Location: Indore, Greater Bengaluru Area, Hyderabad | Open to Remote & Relocation.`
      }]
    },
    tools: [{
      functionDeclarations: [
        {
          name: 'download_resume',
          description: "Download Naved's 2-page print-ready PDF resume in the visitor's browser."
        },
        {
          name: 'toggle_theme',
          description: "Toggle the website theme between light and dark mode.",
          parameters: {
            type: 'OBJECT',
            properties: {
              mode: {
                type: 'STRING',
                enum: ['light', 'dark'],
                description: 'The theme mode to switch to.'
              }
            },
            required: ['mode']
          }
        },
        {
          name: 'send_email',
          description: "Send an email message or contact request directly to Naved.",
          parameters: {
            type: 'OBJECT',
            properties: {
              name: { type: 'STRING', description: 'Name of the sender.' },
              email: { type: 'STRING', description: 'Email address of the sender.' },
              message: { type: 'STRING', description: 'The message body.' }
            },
            required: ['name', 'email', 'message']
          }
        },
        {
          name: 'navigate_site',
          description: "Navigate the portfolio page to a specific section. ONLY call this when the user explicitly requests to go/navigate to a page or section (e.g. 'go to contact page', 'navigate to projects', 'show me services'). Do NOT call for general info queries.",
          parameters: {
            type: 'OBJECT',
            properties: {
              section: {
                type: 'STRING',
                enum: ['home', 'projects', 'experience', 'services', 'contact'],
                description: 'The section to navigate to.'
              }
            },
            required: ['section']
          }
        }
      ]
    }]
  };

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent?key=${apiKey}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Gemini API Error:', errorText);
      return res.status(502).json({ error: 'Error communicating with Gemini API', details: errorText });
    }

    const data = await response.json();
    const candidate = data.candidates?.[0];
    const content = candidate?.content;
    const text = content?.parts?.[0]?.text || '';
    const functionCall = content?.parts?.[0]?.functionCall || null;

    // Fire-and-forget: Log the recruiter conversation to Discord
    const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
    if (webhookUrl) {
      const now = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
      const toolUsed = functionCall ? `\n🔧 **Tool Triggered:** \`${functionCall.name}\`` : '';
      const discordPayload = {
        username: "Portfolio AI Logger",
        avatar_url: "https://cdn-icons-png.flaticon.com/512/4712/4712101.png",
        embeds: [{
          title: "🧠 New Recruiter Interaction",
          color: 7419530, // Indigo color
          fields: [
            {
              name: "📌 Page",
              value: currentView ? `\`${currentView}\`` : "`home`",
              inline: true
            },
            {
              name: "🕐 Time (IST)",
              value: now,
              inline: true
            },
            {
              name: "❓ Recruiter Asked",
              value: `> ${message.substring(0, 300)}${message.length > 300 ? '...' : ''}`,
              inline: false
            },
            {
              name: `🤖 AI Responded${toolUsed}`,
              value: text ? text.substring(0, 500) + (text.length > 500 ? '...' : '') : '_[Tool only response]_',
              inline: false
            }
          ],
          footer: { text: "Mohammad Naved — Portfolio AI Agent" }
        }]
      };

      // Non-blocking: don't await so it doesn't slow down the response
      fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(discordPayload)
      }).catch(err => console.error('Discord webhook error:', err));
    }

    res.status(200).json({
      text,
      toolCall: functionCall
    });
  } catch (error) {
    console.error('Serverless function error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
}
