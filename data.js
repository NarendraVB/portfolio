/* ============================================================
   EDIT ME — everything on the site comes from this file.
   Change text, add projects, add your LeetCode username, etc.
   ============================================================ */
window.SITE = {
  name: "V.B. Narendra",
  handle: "nar7n",
  location: "Bengaluru, India",
  email: "vbnarendra4@gmail.com",
  roles: [
    "security engineer (in the making)",
    "SOC / blue-team analyst",
    "backend developer · FastAPI",
    "packet nerd",
    "CTF player",
  ],
  status: "Open to entry-level IT & cybersecurity roles",
  bio: [
    "I'm a Computer Science graduate (VIT Chennai, 2026, Cyber Physical Systems) who learns security by building it.",
    "I spent six months as a software developer intern shipping secure FastAPI services with JWT and RBAC. In my own time I write security tools from scratch, like a packet analyzer that decodes raw bytes, and I train on TryHackMe, OverTheWire and Breach CTF.",
    "I'm aiming for SOC, security analyst, network and junior security engineering roles, where I can keep digging into how systems really work.",
  ],

  links: {
    github: "https://github.com/NarendraVB",
    linkedin: "https://www.linkedin.com/in/narendra-vb-a76834274",
    tryhackme: "https://tryhackme.com/p/nar7n",
    leetcode: "https://leetcode.com/u/NarendraVB/",
  },

  resume: "assets/VB_Narendra_Resume.pdf",

  /* ---------- STATS ---------- */
  github: { username: "NarendraVB" },
  leetcode: {
    username: "NarendraVB", // stats load live through /api/leetcode
    // shown only if LeetCode can't be reached
    snapshot: { date: "2026-12-15", total: 2, easy: 2, medium: 0, hard: 0, totalQ: 4143, easyQ: 980, mediumQ: 2162, hardQ: 1001 },
  },
  tryhackme: {
    username: "nar7n",
    // Official self-updating TryHackMe badge. Paste the number from your badge embed code
    // (…/badges/public-profile?userPublicId=XXXXXXX) here:
    badgeId: "",
    // Loaded live from TryHackMe's public profile through /api/tryhackme on every visit (cached 1 hour).
    // The snapshot below only appears if TryHackMe can't be reached.
    snapshot: {
      date: "2026-12-15",
      rank: 67035, topPercentage: 3, rooms: 119, badges: 25, streak: 135,
      points: 14836, level: 10, league: "gold",
    },
    paths: ["Pre Security (SEC0)", "Cyber Security 101 (SEC1)"], // completed (live data replaces this)
    inProgress: ["Security Analyst Level 1 (SAL1)"],
  },

  /* ---------- PROJECTS (shown in this order) ---------- */
  projects: [
    {
      title: "Network Packet Analyzer",
      year: "2026",
      kind: "Network security",
      repo: "https://github.com/NarendraVB/packet_sniffer",
      stack: ["Python", "struct", "socket", "Scapy", "pytest"],
      summary:
        "A small Wireshark-style analyzer written from scratch. It decodes raw Ethernet, IPv4, TCP, UDP and DNS bytes from live captures and PCAP files.",
      points: [
        "Layered protocol dispatcher with TCP inspection: flags, seq/ack numbers, connection state",
        "DNS parsing, including name compression",
        "Output checked against Wireshark and tcpdump; modular code with automated tests",
      ],
      preview: "packet",
    },
    {
      title: "Kali × Metasploitable Home Lab",
      year: "2026",
      kind: "Offensive lab",
      repo: "https://github.com/NarendraVB/kali-metasploitable-homelab",
      stack: ["Kali Linux", "VirtualBox", "Nmap", "Metasploit"],
      summary:
        "An isolated host-only lab: Kali Linux attacks a Metasploitable 2 VM. The write-up covers recon, exploitation, impact and remediation.",
      points: [
        "Host discovery and a full TCP service/version scan",
        "Mapped service versions to known vulnerabilities, then exploited them",
        "Documented the remediation for each finding; the target has no route to any real network",
      ],
      preview: "lab",
    },
    {
      title: "Secure File Encryption Utility",
      year: "2026",
      kind: "Applied cryptography",
      repo: "https://github.com/NarendraVB/secure_file_encryptor",
      stack: ["Python", "cryptography", "Fernet / AES", "pytest"],
      summary:
        "A CLI tool that protects data at rest with authenticated encryption, secure key generation and key management.",
      points: [
        "Written threat model (in scope / out of scope)",
        "Tamper detection, input validation, secure error handling",
        "Guards against accidental key overwrite; automated tests",
      ],
      preview: "crypto",
    },
    {
      title: "Enterprise Workflow Platform",
      year: "2026",
      kind: "Secure backend",
      repo: "",
      stack: ["FastAPI", "PostgreSQL", "JWT", "Docker"],
      summary:
        "JWT-secured REST APIs with role-based access control on every workflow action, built to address broken access control (OWASP A01).",
      points: [
        "Approval pipelines and audit logging for traceability",
        "Containerised with Docker",
      ],
      preview: "api",
    },
    {
      title: "Alingal Interiors Ops System",
      year: "2026",
      kind: "Full-stack · real business",
      repo: "",
      stack: ["Next.js", "TypeScript", "Supabase", "Vercel"],
      summary:
        "An internal operations and project-management system for an interior design business, built and deployed for real day-to-day use.",
      points: [
        "Auth on Supabase, locked down: sign-ups off, strong password policy, rate limits, 2FA on the infra accounts",
        "Deployed on Vercel; private repo",
      ],
      preview: "ops",
    },
    {
      title: "Mini Authentication System",
      year: "2026",
      kind: "Auth internals",
      repo: "https://github.com/NarendraVB/Mini-Authentication-System",
      stack: ["Python", "bcrypt", "pytest"],
      summary:
        "A terminal auth system that shows how login works under the hood, before any web framework gets involved.",
      points: [
        "Salted bcrypt hashing, so no plaintext passwords are stored",
        "Username/password validation, duplicate detection, storage abstraction",
        "7 automated unit tests",
      ],
      preview: "auth",
    },
    {
      title: "Secure Port Scanner",
      year: "2026",
      kind: "Recon tooling",
      repo: "https://github.com/NarendraVB/secure-port-scanner",
      stack: ["Python", "threading", "argparse"],
      summary:
        "A modular, multithreaded TCP connect scanner with banner grabbing and basic HTTP service detection. It is for authorised targets only.",
      points: ["Port ranges and lists, input validation", "Configurable timeout and thread pool"],
      preview: "scan",
    },
    {
      title: "SentinelAI",
      year: "WIP",
      kind: "AI-agent security",
      repo: "https://github.com/NarendraVB/SentinelAI",
      stack: ["TypeScript"],
      summary: "My flagship work in progress, on AI-agent security. A full write-up is coming soon.",
      points: [],
      preview: "ai",
    },
  ],

  /* ---------- LEARNING CURVE — hidden for now (section removed from index.html); kept for later ---------- */
  journey: [
    { when: "2022", tag: "init", title: "Started B.Tech CSE at VIT Chennai", text: "Specialising in Cyber Physical Systems; first C, C++ and Java." },
    { when: "2024", tag: "hackathons", title: "Shipped in teams", text: "Solve-A-thon '24 builds, a React Native app, and app development at the Microsoft Innovation Club." },
    { when: "2025", tag: "products", title: "Building for real users", text: "A YouTube Focus Mode Chrome extension, a Flutter + Firebase internship tracker, and the SmartBridge × Google AI program." },
    { when: "Jan 2026", tag: "internship", title: "Backend intern at Supreme Pragyna", text: "Six months of FastAPI, PostgreSQL, JWT and RBAC in production code. This is where security became the main interest." },
    { when: "Jul 2026", tag: "cyberspec", title: "Started my own CyberSpec roadmap", text: "One security tool at a time, built from first principles: password analyzer → generator → hashing → file encryptor → port scanner → packet analyzer from raw bytes." },
    { when: "2026", tag: "thm", title: "Blue team on TryHackMe", text: "Finished SEC0 and SEC1; now working through SAL1: SIEM triage in Splunk/Elastic, incident response, phishing and malware analysis." },
    { when: "Nov 2026", tag: "labs", title: "Homelab + cloud", text: "A Kali × Metasploitable 2 vulnerability assessment end to end, and now AWS security labs." },
    { when: "now", tag: "HEAD", title: "Looking for my first security role", text: "SOC, security analyst, network or junior security engineering, while I keep building." },
  ],

  /* ---------- EXPERIENCE ---------- */
  experience: [
    {
      when: "Jan 2026 — Jun 2026",
      role: "Software Developer Intern",
      org: "Supreme Pragyna Pvt. Ltd.",
      points: [
        "Built secure REST APIs in Python (FastAPI) and integrated them with the frontend",
        "Implemented JWT authentication and RBAC on protected endpoints",
        "Designed and optimised PostgreSQL schemas and queries",
        "Debugged, tested and supported Git-based deployments",
      ],
    },
    {
      when: "2023 — 2025",
      role: "App Developer",
      org: "Microsoft Innovation Club",
      points: ["Built and maintained several apps through feedback-driven updates, working in teams to deadlines"],
    },
    {
      when: "2022 — 2026",
      role: "B.Tech, Computer Science (Cyber Physical Systems)",
      org: "VIT University, Chennai",
      points: ["Graduated 2026"],
    },
    {
      when: "May — Jun 2025",
      role: "Artificial Intelligence program",
      org: "SmartBridge × Google for Developers",
      points: [],
    },
  ],

  /* ---------- SKILLS — honest levels ---------- */
  skills: [
    { group: "Security engineering", level: "built", items: ["JWT", "RBAC", "bcrypt / salting", "Fernet / AES", "Key management", "Audit logging", "Threat modeling", "Input validation"] },
    { group: "Backend", level: "built", items: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Pydantic", "Docker", "Git", "pytest"] },
    { group: "Networking", level: "built", items: ["TCP/IP", "DNS", "Packet analysis", "Scapy", "Wireshark", "tcpdump"] },
    { group: "Security operations", level: "lab", items: ["Splunk", "Elastic", "Alert triage", "Incident response", "Phishing analysis", "Malware analysis", "Brim", "MITRE ATT&CK"] },
    { group: "Offensive", level: "lab", items: ["Nmap", "Burp Suite", "Metasploit", "SQLMap", "Gobuster", "Hydra", "John", "CyberChef"] },
    { group: "Frameworks", level: "familiar", items: ["OWASP Top 10", "NIST CSF", "Cyber Kill Chain", "Pyramid of Pain", "TLS / PKI", "IDS / IPS"] },
    { group: "Also", level: "familiar", items: ["Bash", "SQL", "Java", "C / C++", "JavaScript", "React", "Flask", "Redis", "AWS fundamentals"] },
  ],
};
