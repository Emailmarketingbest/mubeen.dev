/* ==========================================================================
   DATA.JS — Grounded Portfolio Data for Mubeen Mustafa
   Works seamlessly on GitHub Pages (HTTPS) and local file:// previews
   ========================================================================== */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Mubeen Mustafa",
    shortName: "MM",
    title: "AI & Automation Specialist | Python Developer | Customer Support Manager | Data Analytics",
    location: "Faisalabad, Pakistan",
    phone: "+92 341 1677117",
    portfolio: "https://emailmarketingbest.github.io/mubeen.dev/",
    email: "mubeenmustafa117gbeast@gmail.com",
    linkedin: "https://linkedin.com/in/mubeen-mustafa",
    linkedinLabel: "linkedin.com/in/mubeen-mustafa",
    eyebrow: "AI-Native Engineering • Live Production Systems • Client Operations Leadership",
    summary: "Customer Support Manager and Python Developer delivering autonomous AI agents, browser automation, desktop applications, and business workflow systems in live production environments. Scaled client operations by 150% (1,000 to 2,500+ clients in six months) while shipping end-to-end tools spanning Playwright, PyQt6, SQLite, Cloudflare Tunnel, and OpenAI/Ollama LLMs.",
    kpis: [
      { value: "2,500+", label: "Active Clients Scaled", sub: "Grew from 1,000 to 2,500+ at AzadSEO.com" },
      { value: "+150%", label: "6-Month Client Growth", sub: "Sustained retention & escalation resolution" },
      { value: "5", label: "Production Systems", sub: "AI agents, desktop EXEs, web apps & CV" },
      { value: "7", label: "Verified Credentials", sub: "Cisco, DigiSkills.pk & Corvit Systems" }
    ]
  },

  skills: [
    { category: "AI & LLM", items: ["OpenAI API", "Ollama", "Local LLMs", "Autonomous AI Agents", "LLM Integration"] },
    { category: "Automation & Scraping", items: ["Playwright", "Selenium", "pyautogui", "pynput", "BeautifulSoup", "Requests", "Scrapy"] },
    { category: "Programming & Web", items: ["Python", "JavaScript (basic)", "HTML5", "CSS3", "Tailwind CSS", "Flask", "FastAPI"] },
    { category: "GUI & Desktop EXE", items: ["PyQt6", "PySide6", "CustomTkinter", "Tkinter", "PyInstaller", "Nuitka"] },
    { category: "Data & Databases", items: ["pandas", "NumPy", "Matplotlib", "openpyxl", "SQLite", "MySQL (basic)"] },
    { category: "Networking & PDF", items: ["Cloudflare Tunnel", "WebSockets", "LAN Sync", "ReportLab", "PyMuPDF", "html2pdf.js"] },
    { category: "Support & Business", items: ["Support Management", "Client Relations", "Escalation Handling", "CRM", "SOP Documentation", "SEO", "Digital Marketing"] }
  ],

  projects: [
    {
      id: "azadagent-os",
      title: "AzadAgent OS — Autonomous AI Agent",
      category: "AI Agents",
      badge: "Flagship AI System",
      badgeClass: "",
      summary: "Self-hosted, cloud-accessible AI agent that executes real-time browser automation, web research, and OS-level operations through a live WebSockets control center routed securely via Cloudflare Tunnel.",
      highlights: [
        "Real-time WebSockets control center for remote task dispatch and live execution telemetry",
        "Automated multi-step browser research and DOM interaction powered by Playwright + LLM reasoning",
        "Zero-port-forwarding secure global access using Cloudflare Tunnel"
      ],
      tech: ["Python", "Flask", "Playwright", "Cloudflare Tunnel", "WebSockets", "LLM Integration"],
      labPath: "lab/azadagent/index.html",
      labLabel: "Launch AzadAgent OS Simulator"
    },
    {
      id: "whatsapp-ai-agent",
      title: "WhatsApp Business AI Agent",
      category: "AI Agents",
      badge: "24/7 AI Automation",
      badgeClass: "badge-violet",
      summary: "Self-hosted autonomous WhatsApp agent engineered for 24/7 customer inquiries, automated order processing, and intelligent support triage with SQLite persistence and a PyQt6 operator console.",
      highlights: [
        "Automated 24/7 intent detection for order status, pricing inquiries, and support escalation",
        "FastAPI + Baileys + OpenClaw orchestration backed by local SQLite conversation memory",
        "Desktop monitoring GUI in PyQt6 with global webhook/tunnel access via Cloudflare Tunnel"
      ],
      tech: ["Python", "Baileys", "OpenClaw", "FastAPI", "SQLite", "PyQt6", "Cloudflare Tunnel"],
      labPath: "lab/whatsapp-ai/index.html",
      labLabel: "Try WhatsApp AI Simulator"
    },
    {
      id: "salary-management",
      title: "Azad SEO Salary Management System",
      category: "Desktop Apps",
      badge: "Live Office Deployment",
      badgeClass: "badge-cyan",
      summary: "Full-featured Windows desktop payroll and commission management application deployed in a live office environment, featuring shift tracking, daily sales entry, LAN sync, PDF statements, and Matplotlib analytics.",
      highlights: [
        "Employee & shift management with automated tiered commission calculation from daily sales",
        "Multi-workstation LAN sync backed by SQLite, with one-click ReportLab PDF salary slips",
        "Interactive bar-chart performance analytics packaged as a standalone Windows EXE via PyInstaller"
      ],
      tech: ["Python", "PyQt6", "SQLite", "Matplotlib", "ReportLab", "PyInstaller"],
      labPath: "lab/salary-analytics/index.html",
      labLabel: "Open Salary Analytics Lab"
    },
    {
      id: "invoice-generator",
      title: "Azad SEO Invoice Generator",
      category: "Web Apps",
      badge: "Business Web Tool",
      badgeClass: "badge-amber",
      summary: "Clean, browser-based business invoicing web app supporting dynamic line items, tax/discount math, custom brand logo uploads, local history persistence, and instant PDF export.",
      highlights: [
        "Real-time subtotal, tax, discount, and grand-total calculations with zero server overhead",
        "Client-side PDF export via html2pdf.js and browser localStorage history archive",
        "Custom logo branding and responsive Tailwind CSS layout"
      ],
      tech: ["HTML5", "Tailwind CSS", "JavaScript", "html2pdf.js"],
      labPath: "lab/invoice-builder/index.html",
      labLabel: "Open Live Invoice Builder"
    },
    {
      id: "vu-facial-recognition",
      title: "Facial Recognition System (VU FYP)",
      category: "Computer Vision",
      badge: "BS IT Final Year Project",
      badgeClass: "badge-cyan",
      summary: "Computer vision facial recognition system developed in Python and OpenCV as a 7th-semester final year project at Virtual University of Pakistan.",
      highlights: [
        "Real-time face detection and recognition pipeline built with Python and OpenCV",
        "Structured dataset enrollment, feature matching, and recognition accuracy verification",
        "Completed as part of BS Information Technology (CGPA 3.31 / 4.00)"
      ],
      tech: ["Python", "OpenCV", "Computer Vision"],
      labPath: "lab/support-ops/index.html",
      labLabel: "Explore Support & Growth Lab"
    }
  ],

  experience: [
    {
      role: "Customer Support Manager",
      org: "AzadSEO.com",
      period: "2022 – Present",
      location: "Faisalabad, Pakistan",
      badge: "Current Leadership Role",
      bullets: [
        "Grew the active client base from 1,000 to over 2,500 clients within six months — a 150% increase.",
        "Lead customer support operations and coordinate day-to-day client service workflows for consistent issue handling and timely follow-up.",
        "Manage high-stakes client relationships and escalations end-to-end, driving issues through investigation, communication, and resolution.",
        "Oversee technical support and documentation processes, improving issue tracking, client record accuracy, and operational continuity.",
        "Coordinate cross-functional team activities while supporting SEO, outreach, and administrative workflows across client operations."
      ]
    },
    {
      role: "School Teaching Intern (STI Phase I)",
      org: "Government School",
      period: "Oct 2025 – Present",
      location: "Faisalabad, Pakistan",
      badge: "2 Consecutive Contracts",
      subline: "Contract 3: 24 August 2026 – 31 May 2027 (Current) • Contract 2: 2 October 2025 – 31 May 2026",
      bullets: [
        "Plan and deliver classroom lessons across assigned grade levels, adapting instruction to diverse student needs and abilities.",
        "Manage classroom activities and maintain accurate academic and attendance records for all enrolled students.",
        "Prepare assessments and evaluate student progress to support structured, outcome-driven learning.",
        "Coordinate with school administration and teaching staff across two consecutive contract terms."
      ]
    }
  ],

  education: {
    degree: "BS Information Technology",
    institution: "Virtual University of Pakistan",
    period: "2020 – 2024",
    cgpa: "3.31 / 4.00",
    fyp: "Facial Recognition System using Python & OpenCV (7th-semester Final Year Project)"
  },

  certifications: [
    {
      id: "cisco-modern-ai",
      title: "Introduction to Modern AI",
      issuer: "Cisco Networking Academy",
      category: "AI & Data",
      date: "30 Oct 2026",
      batch: "Cisco Networking Academy Program",
      certId: "fa6791fd-a2c3-4b19-8d79-4e9fa2aad0ea",
      file: "docs/certificates/01_Cisco_Introduction_to_Modern_AI_2026.pdf",
      fileType: "PDF",
      verifyUrl: ""
    },
    {
      id: "digiskills-ai-python",
      title: "Artificial Intelligence Using Python",
      issuer: "DigiSkills.pk / Ignite / Virtual University",
      category: "AI & Data",
      date: "20 Jul 2026",
      batch: "DSTP3.0-Batch-03 (Apr 2026 – Jul 2026)",
      certId: "GSAKE9YMK",
      file: "docs/certificates/02_DigiSkills_AI_Using_Python_2026.pdf",
      fileType: "PDF",
      verifyUrl: "https://digiskills.pk/verify"
    },
    {
      id: "digiskills-data-analytics",
      title: "Data Analytics and Business Intelligence",
      issuer: "DigiSkills.pk / Ignite / Virtual University",
      category: "AI & Data",
      date: "17 Dec 2025",
      batch: "DSTP3.0-Batch-01 (Aug 2025 – Nov 2025)",
      certId: "J3EJKMNMK",
      file: "docs/certificates/03_DigiSkills_Data_Analytics_BI_2025.pdf",
      fileType: "PDF",
      verifyUrl: "https://digiskills.pk/verify"
    },
    {
      id: "corvit-fullstack",
      title: "Full Stack Web Development (Certificate of Merit)",
      issuer: "Corvit Systems",
      category: "Web & Dev",
      date: "1 Feb 2025",
      batch: "Training Course (1 Nov 2024 – 1 Feb 2025)",
      certId: "Certificate of Merit",
      file: "docs/certificates/04_Corvit_Full_Stack_Web_Development_2025.jpg",
      fileType: "JPG",
      verifyUrl: ""
    },
    {
      id: "digiskills-affiliate",
      title: "Affiliate Marketing",
      issuer: "DigiSkills.pk / Ignite / Virtual University",
      category: "Marketing & Digital",
      date: "14 Mar 2026",
      batch: "DSTP3.0-Batch-02 (Dec 2025 – Mar 2026)",
      certId: "TRWGWCAMK",
      file: "docs/certificates/05_DigiSkills_Affiliate_Marketing_2026.pdf",
      fileType: "PDF",
      verifyUrl: "https://digiskills.pk/verify"
    },
    {
      id: "digiskills-digital-marketing",
      title: "Digital Marketing",
      issuer: "DigiSkills.pk / Ignite / Virtual University",
      category: "Marketing & Digital",
      date: "17 Dec 2025",
      batch: "DSTP3.0-Batch-01 (Aug 2025 – Nov 2025)",
      certId: "YWBCSUAMK",
      file: "docs/certificates/06_DigiSkills_Digital_Marketing_2025.pdf",
      fileType: "PDF",
      verifyUrl: "https://digiskills.pk/verify"
    },
    {
      id: "digiskills-digital-literacy",
      title: "Digital Literacy",
      issuer: "DigiSkills.pk / Ignite / Virtual University",
      category: "Marketing & Digital",
      date: "14 Mar 2026",
      batch: "DSTP3.0-Batch-02 (Dec 2025 – Mar 2026)",
      certId: "T529U95MK",
      file: "docs/certificates/07_DigiSkills_Digital_Literacy_2026.pdf",
      fileType: "PDF",
      verifyUrl: "https://digiskills.pk/verify"
    }
  ],

  labs: [
    {
      slug: "azadagent",
      title: "AzadAgent OS Live Control Center",
      badge: "AI & Playwright",
      badgeClass: "",
      desc: "Dispatch autonomous browser research and OS automation tasks and watch live WebSocket execution logs stream step-by-step.",
      path: "lab/azadagent/index.html"
    },
    {
      slug: "whatsapp-ai",
      title: "WhatsApp Business AI Agent Simulator",
      badge: "24/7 Conversational AI",
      badgeClass: "badge-violet",
      desc: "Test automated 24/7 customer inquiries, order lookups, intent classification, and human-agent escalation handoff.",
      path: "lab/whatsapp-ai/index.html"
    },
    {
      slug: "salary-analytics",
      title: "Salary & Commission Analytics Lab",
      badge: "PyQt6 + Chart.js Model",
      badgeClass: "badge-cyan",
      desc: "Interactive sales entry, tiered commission calculator, and live bar-chart analytics modeled on Mubeen's desktop app.",
      path: "lab/salary-analytics/index.html"
    },
    {
      slug: "support-ops",
      title: "Support & Client Growth Operations",
      badge: "+150% Growth Model",
      badgeClass: "badge-amber",
      desc: "Explore the 1,000 → 2,500+ client scaling trajectory alongside an interactive escalation triage queue.",
      path: "lab/support-ops/index.html"
    },
    {
      slug: "invoice-builder",
      title: "Azad SEO Live Invoice Builder",
      badge: "Web Tool + Print PDF",
      badgeClass: "",
      desc: "Build real business invoices with dynamic line items, tax/discount math, localStorage history, and one-click print/PDF.",
      path: "lab/invoice-builder/index.html"
    }
  ],

  toolkit: [
    {
      title: "AI Agent Production Deployment Checklist",
      format: "DOCX",
      category: "AI & Automation",
      desc: "Pre-launch verification checklist covering Playwright selectors, LLM fallback routing, Cloudflare Tunnel auth, and WebSocket reconnect logic.",
      file: "docs/templates/01_AI_Agent_Deployment_Checklist.docx"
    },
    {
      title: "Customer Support Escalation & SLA SOP",
      format: "DOCX",
      category: "Support Operations",
      desc: "End-to-end escalation handling framework used to maintain high-retention service while scaling from 1,000 to 2,500+ clients.",
      file: "docs/templates/02_Customer_Support_Escalation_SOP.docx"
    },
    {
      title: "Sales, Shift & Commission Tracker Workbook",
      format: "XLSX",
      category: "Data Analytics",
      desc: "Formula-driven Excel workbook tracking employee shifts, daily sales, automated commission tiers, and net payroll summaries.",
      file: "docs/templates/03_Sales_and_Commission_Tracker.xlsx"
    },
    {
      title: "WhatsApp Business AI Workflow Blueprint",
      format: "DOCX",
      category: "AI & Automation",
      desc: "Architecture specification for 24/7 conversational routing, SQLite order lookup, confidence thresholds, and human handoff.",
      file: "docs/templates/04_WhatsApp_Automation_Workflow_Blueprint.docx"
    }
  ]
};
