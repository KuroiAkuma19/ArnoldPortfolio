export const resumeHeader = {
  name: 'Arnold Fernandes',
  location: 'Mumbai, Maharashtra',
  phone: '+91 8591174303',
  email: 'arnoldfern.1945@gmail.com',
  githubDisplay: 'github.com/KuroiAkuma19',
  githubUrl: 'https://github.com/KuroiAkuma19',
  linkedinDisplay: 'linkedin.com/in/arnoldfernandes1945',
  linkedinUrl: 'https://www.linkedin.com/in/arnoldfernandes1945',
}

export const resumeEducation = {
  institution: 'St. Francis Institute of Technology',
  degree: 'Bachelor of Engineering in Computer Engineering Mumbai, Maharashtra',
  period: 'August 2023 – Present',
  cgpa: '7.0 CGPA',
  hsc: '58.33% | 2023',
  ssc: '82.20% | 2021',
}

export const resumeExperience = [
  {
    title: 'IBM SkillsBuild AI Automation & Intelligent Solutions Intern – BharatCares',
    meta: 'Mumbai, Remote, July 2026',
    bullets: [
      'Built “AI Hospital Triage,” which collects symptoms through a cloud-hosted LLM API plus a rule engine and routes patients to the right doctor.',
      'Added a rule-based filter that catches critical emergencies before the AI steps in, so a genuine emergency is never missed by the pipeline.',
    ],
  },
  {
    title: 'ServiceNow Administration Virtual Intern – SmartBridge',
    meta: 'Mumbai, Remote, June 2026',
    bullets: [
      'Completed ServiceNow Administration Fundamentals, workflow concepts, Flows, Reports and Automated Test Framework (ATF) Essentials.',
      'Explored Agentic AI concepts and prepared for the ServiceNow Certified System Administrator (CSA) certification.',
    ],
  },
]

export const resumeAchievements = [
  {
    title: 'MumbaiHacks 2025:',
    detail:
      "Qualified for the live, in-person rounds of Mumbai's largest Agentic AI hackathon, where I built 'Brain Harmonics', an AI-powered platform, and finished in the 'Top 100 participants'.",
  },
  {
    title: 'Project Presentation Competition, SFIT Dept. of Computer Engineering (Oct 2025):',
    detail: "Won 2nd Prize for 'Voxel Verse' in the Poster Presentation Competition.",
  },
]

const PROJECTS = {
  anime: {
    name: 'Anime Search Engine',
    date: 'September 2026 – October 2026',
    tech: 'Python, Flask',
    bullets: [
      'Built a full-stack anime search engine in Flask, powered by a from-scratch positional, multi-field inverted index over 5,000+ titles.',
      'Implemented BM25F, BM25, TF-IDF and LSA ranking, plus phrase matching, boolean queries and field filters, so searches can be as loose or precise as you like.',
      'Pulls in live poster art from Kitsu, so results look like a real catalogue rather than a plain list of titles.',
    ],
  },
  hospital: {
    name: 'Hospital-Agent – AI Hospital Triage System',
    date: 'June 2026 – July 2026',
    tech: 'Python, JavaScript, LangGraph, Groq',
    bullets: [
      "Built an AI triage agent with LangGraph and Groq that reads a patient's symptoms in plain language and sorts them into Emergency, Mental Health or General wards.",
      'Added hard safety-net rules that override the AI for crisis cases, so the most serious situations never depend on the model alone.',
      'Matched each patient with doctors who are available in real time and sent the case to a live Doctor Portal where the assigned doctor accepts it, covering the whole flow from symptoms to doctor.',
    ],
  },
  hospitalData: {
    name: 'Hospital-Agent – AI Hospital Triage System',
    date: 'June 2026 – July 2026',
    tech: 'Python, JavaScript, LangGraph, Groq',
    bullets: [
      "Built an AI triage agent with LangGraph and Groq that reads a patient's symptoms in plain language and classifies them into Emergency, Mental Health or General wards.",
      'Added hard safety-net rules that override the AI for crisis cases, so the most serious situations never depend on the model alone.',
      'Matched each patient with doctors who are available in real time and sent the case to a live Doctor Portal where the assigned doctor accepts it, covering the whole flow from symptoms to doctor.',
    ],
  },
  hospitalFullstack: {
    name: 'Hospital-Agent – AI Hospital Triage System',
    date: 'June 2026 – July 2026',
    tech: 'Python, JavaScript, LangGraph, Groq, Vercel',
    bullets: [
      "Built an AI triage agent with LangGraph and Groq that reads a patient's symptoms in plain language and sorts them into Emergency, Mental Health or General wards.",
      'Added hard safety-net rules that override the AI for crisis cases, so the most serious situations never depend on the model alone.',
      'Matched each patient with doctors who are available in real time and sent the case to a live Doctor Portal where the assigned doctor accepts it, covering the whole flow from symptoms to doctor.',
    ],
  },
  hospitalSecurity: {
    name: 'Hospital-Agent – AI Hospital Triage System',
    date: 'June 2026 – July 2026',
    tech: 'Python, JavaScript, LangGraph, Groq',
    bullets: [
      'Added hard safety-net rules that override the AI for crisis cases, so the most serious situations never depend on the model alone.',
      "Built an AI triage agent with LangGraph and Groq that reads a patient's symptoms in plain language and sorts them into Emergency, Mental Health or General wards.",
      'Matched each patient with doctors who are available in real time and sent the case to a live Doctor Portal where the assigned doctor accepts it, covering the whole flow from symptoms to doctor.',
    ],
  },
  voxel: {
    name: 'Voxel Verse – 3D Sandbox Game',
    date: 'August 2025 – April 2026',
    tech: 'JavaScript, React.js, Three.js',
    bullets: [
      'Built a browser sandbox game for exploration, with infinite procedural terrain generated from noise algorithms so the world never runs out.',
      'Loads the world in chunks as you move and uses optimised mesh generation, which keeps the terrain seamless in the browser.',
      'Added gravity, collision detection and face culling, which cut rendering overhead and lifted frame rates by 30%.',
    ],
  },
  apexAiFirst: {
    name: 'Apex Digital Bank – Banking App with Local AI Assistant',
    date: 'December 2025',
    tech: 'Python, ttkbootstrap, Ollama (Llama 3.2), JSON',
    bullets: [
      'Added “Arna AI”, an assistant running on a local Llama 3.2 model through Ollama that answers questions like “what’s my balance?” or “show my last transactions.”',
      'Built a banking app for my software engineering course, using Python for both the backend and the ttkbootstrap interface, with transfers and money requests the other person can approve or deny.',
      'Stored data in local JSON and log files, and tested every decision path with white-box and black-box testing (cyclomatic complexity).',
    ],
  },
  apexAppFirst: {
    name: 'Apex Digital Bank – Banking App with Local AI Assistant',
    date: 'December 2025',
    tech: 'Python, ttkbootstrap, Ollama (Llama 3.2), JSON',
    bullets: [
      'Built a banking app for my software engineering course, using Python for both the backend and the ttkbootstrap interface, with transfers and money requests the other person can approve or deny.',
      'Stored data in local JSON and log files, and tested every decision path with white-box and black-box testing (cyclomatic complexity).',
      'Added “Arna AI”, an assistant running on a local Llama 3.2 model through Ollama that answers questions like “what’s my balance?” or “show my last transactions.”',
    ],
  },
  apexTestFirst: {
    name: 'Apex Digital Bank – Banking App with Local AI Assistant',
    date: 'December 2025',
    tech: 'Python, ttkbootstrap, Ollama (Llama 3.2), JSON',
    bullets: [
      'Stored data in local JSON and log files, and tested every decision path with white-box and black-box testing (cyclomatic complexity).',
      'Built a banking app for my software engineering course, using Python for both the backend and the ttkbootstrap interface, with transfers and money requests the other person can approve or deny.',
      'Added “Arna AI”, an assistant running on a local Llama 3.2 model through Ollama that answers questions like “what’s my balance?” or “show my last transactions.”',
    ],
  },
  aptiprep: {
    name: 'AptiPrep – Placement & Aptitude Prep App',
    date: 'December 2026',
    tech: 'JavaScript',
    bullets: [
      'Built a notebook-themed placement and aptitude prep app with 76 topics, so the material you need to revise lives in one place.',
      'Kept the Practice and Mock Test question banks separate, so you can learn a topic first and test yourself on it later.',
      'Added live search across the topics, so you can jump straight to what you need to revise.',
    ],
  },
  gridville: {
    name: 'GridVille – Browser-Based Low-Poly City Builder',
    date: 'July 2026',
    tech: 'JavaScript, Three.js, React.js',
    bullets: [
      'Built a relaxed, browser-based city builder in Three.js where you lay down roads, zone districts and hook up the power grid, then watch your own low-poly metropolis come to life.',
      'Roads, districts and power connections work together, so the city updates in real time as each piece is placed.',
      'Built the app structure in React.js and JavaScript, and it runs entirely in the browser with nothing to install.',
    ],
  },
  customwear: {
    name: 'CustomWear – Fashion E-Commerce Platform',
    date: 'February 2025 – April 2025',
    tech: 'React.js, Three.js, Tailwind CSS',
    bullets: [
      'Built a sleek, responsive fashion e-commerce site with React and Tailwind CSS, focused on bold aesthetics and a high-end shopping experience.',
      'Reworked the frontend routing and the dynamic shopping interface, cutting checkout page latency by 15%.',
      'Treated speed as a core feature rather than an afterthought, so the site stays quick even with a design-heavy look.',
    ],
  },
  arnocrypt: {
    name: 'ArnoCrypt – Cryptography Android App',
    date: 'March 2026 – April 2026',
    tech: 'Kotlin, Android SDK, Material Design 3',
    bullets: [
      'Built an Android encryption tool in Kotlin with a simple menu for four classic ciphers: Caesar, Rail Fence, Morse Code and Playfair.',
      'Encrypts and decrypts text using a security key that you provide, so the same tool works in both directions.',
      'Designed a minimal, high-contrast, terminal-style interface with Material Design 3 and a responsive ConstraintLayout, so the focus stays on the text and the screens adapt to different devices.',
    ],
  },
}

const BASE_SKILLS = [
  { label: 'Languages', value: 'C, C++, Python, JavaScript, Java, Kotlin.' },
  { label: 'Frontend', value: 'HTML, CSS, Tailwind CSS, React.js, Three.js.' },
]

export const resumeVariants = [
  {
    id: 'ai',
    roleLabel: 'AI / Agentic AI',
    shortLabel: 'AI & LLM',
    fileName: 'Arnold_Fernandes_AI_Resume.pdf',
    summary:
      'Computer Engineering student fascinated by language models and agentic workflows, with a focus on AI that is reliable and safe, not just impressive. I’ve built a LangGraph triage agent with hard safety rules and a banking app with a local Llama assistant running on Ollama. Looking for a role where I can keep learning and ship real work.',
    skills: [
      ...BASE_SKILLS,
      { label: 'Backend', value: 'Node.js, Django REST Framework, Flask.' },
      { label: 'Databases', value: 'MySQL, Oracle 11g.' },
      { label: 'Cloud/Deployment', value: 'Vercel, Render, GitHub Pages.' },
      { label: 'Tools', value: 'Git, GitHub.' },
      { label: 'AI/ML Tools', value: 'Google Colab, Ollama, LangGraph, Groq API.' },
      { label: 'Soft Skills', value: 'Project Coordination, Time Management, Critical Reasoning, Problem Solving.' },
    ],
    projects: [PROJECTS.anime, PROJECTS.hospital, PROJECTS.voxel, PROJECTS.apexAiFirst],
    keywords: [
      'ai', 'ml', 'llm', 'agent', 'agentic', 'genai', 'generative', 'rag', 'langgraph',
      'langchain', 'nlp', 'groq', 'ollama', 'automation', 'prompt', 'machine learning',
      'deep learning', 'chatbot', 'intelligent', 'artificial intelligence', 'llama',
    ],
  },
  {
    id: 'data',
    roleLabel: 'Data & SQL',
    shortLabel: 'Data Analyst',
    fileName: 'Arnold_Fernandes_Data_Resume.pdf',
    summary:
      'Computer Engineering student who likes turning messy information into something clear. I’m comfortable with Python and SQL databases (MySQL, Oracle), and I’ve built projects that sort, log and measure real data, from patient triage to transaction history. Looking for a role where I can turn data into decisions.',
    skills: [
      ...BASE_SKILLS,
      { label: 'Backend', value: 'Node.js, Django REST Framework, Flask.' },
      { label: 'Databases', value: 'MySQL, Oracle 11g.' },
      { label: 'Tools', value: 'Git, GitHub.' },
      { label: 'AI/ML Tools', value: 'Google Colab, Ollama.' },
      { label: 'Soft Skills', value: 'Project Coordination, Time Management, Critical Reasoning, Problem Solving.' },
    ],
    projects: [PROJECTS.anime, PROJECTS.hospitalData, PROJECTS.voxel, PROJECTS.apexAppFirst],
    keywords: [
      'data', 'analyst', 'analytics', 'sql', 'mysql', 'oracle', 'database', 'db', 'bi',
      'business intelligence', 'reporting', 'insights', 'etl', 'data engineer',
      'data science', 'scientist', 'metrics', 'dashboard', 'excel', 'tableau', 'power bi',
    ],
  },
  {
    id: 'frontend',
    roleLabel: 'Frontend & 3D UI',
    shortLabel: 'Frontend',
    fileName: 'Arnold_Fernandes_Frontend_Resume.pdf',
    summary:
      'Computer Engineering student who loves building interfaces that feel good to use. I work mostly in React, Tailwind and Three.js, on everything from a browser-based city builder to a fast e-commerce site. I care about the small details, performance included, and I’m looking for a frontend role where I can keep learning by shipping real work.',
    skills: [
      ...BASE_SKILLS,
      { label: 'Backend', value: 'Node.js, Django REST Framework.' },
      { label: 'Databases', value: 'MySQL, Oracle 11g.' },
      { label: 'Cloud/Deployment', value: 'Vercel, Render, GitHub Pages.' },
      { label: 'Tools', value: 'Git, GitHub.' },
      { label: 'AI/ML Tools', value: 'Google Colab, Ollama.' },
      { label: 'Soft Skills', value: 'Project Coordination, Time Management, Critical Reasoning, Problem Solving.' },
    ],
    projects: [PROJECTS.aptiprep, PROJECTS.gridville, PROJECTS.voxel, PROJECTS.customwear],
    keywords: [
      'frontend', 'front-end', 'front end', 'ui', 'ux', 'react', 'tailwind', 'css', 'html',
      'javascript', 'typescript', 'three.js', 'threejs', 'webgl', '3d', 'creative',
      'graphics', 'game', 'animation', 'next', 'vite', 'design', 'web designer',
    ],
  },
  {
    id: 'fullstack',
    roleLabel: 'Full-Stack / Backend',
    shortLabel: 'Full-Stack',
    fileName: 'Arnold_Fernandes_FullStack_Resume.pdf',
    summary:
      'Computer Engineering student who likes taking an idea all the way to something people can actually use. I’ve built across the stack with React, Node.js, Django REST Framework and MySQL/Oracle, including an AI triage app with a live doctor portal. I’m comfortable with Git, APIs and debugging, and I pick up new tools quickly.',
    skills: [
      ...BASE_SKILLS,
      { label: 'Backend', value: 'Node.js, Django REST Framework, Flask.' },
      { label: 'Databases', value: 'MySQL, Oracle 11g.' },
      { label: 'Cloud/Deployment', value: 'Vercel, Render, GitHub Pages.' },
      { label: 'Tools', value: 'Git, GitHub.' },
      { label: 'AI/ML Tools', value: 'Google Colab, Ollama.' },
      { label: 'Soft Skills', value: 'Project Coordination, Time Management, Critical Reasoning, Problem Solving.' },
    ],
    projects: [PROJECTS.anime, PROJECTS.hospitalFullstack, PROJECTS.apexAppFirst, PROJECTS.customwear],
    keywords: [
      'fullstack', 'full-stack', 'full stack', 'backend', 'back-end', 'back end', 'api',
      'rest', 'django', 'node', 'nodejs', 'flask', 'mern', 'sde', 'platform', 'web dev',
      'web developer', 'server', 'microservices', 'cloud',
    ],
  },
  {
    id: 'product',
    roleLabel: 'Product & Applied AI',
    shortLabel: 'Product',
    fileName: 'Arnold_Fernandes_Product_Resume.pdf',
    summary:
      'Computer Engineering student who enjoys bringing AI into everyday products and making it genuinely useful. I care about the whole picture, from the interface people see to the AI working behind it. Curious, quick to learn, and happiest when I’m building something people can actually try.',
    skills: [
      ...BASE_SKILLS,
      { label: 'Backend', value: 'Node.js, Django REST Framework, Flask.' },
      { label: 'Databases', value: 'MySQL, Oracle 11g.' },
      { label: 'Tools', value: 'Git, GitHub.' },
      { label: 'AI/ML Tools', value: 'Google Colab, Ollama, LangGraph, Groq API.' },
      { label: 'Soft Skills', value: 'Project Coordination, Time Management, Critical Reasoning, Problem Solving.' },
    ],
    projects: [PROJECTS.anime, PROJECTS.gridville, PROJECTS.hospital, PROJECTS.apexAppFirst],
    keywords: [
      'product', 'pm', 'founder', 'startup', 'solutions', 'prototype', 'prototyping',
      'builder', 'mvp', 'associate product', 'innovation', 'applied ai', 'growth',
      'operations', 'manager', 'consultant',
    ],
  },
  {
    id: 'security',
    roleLabel: 'Security / QA & Mobile',
    shortLabel: 'Security & QA',
    fileName: 'Arnold_Fernandes_Security_QA_Resume.pdf',
    summary:
      'Computer Engineering student who likes understanding how systems work and where they can go wrong. I’ve built an Android encryption app, tested a banking app with white-box and black-box methods, and added safety overrides to an AI triage system. Keen to learn how to make software safer and more reliable.',
    skills: [
      ...BASE_SKILLS,
      { label: 'Backend', value: 'Node.js, Django REST Framework.' },
      { label: 'Databases', value: 'MySQL, Oracle 11g.' },
      { label: 'Tools', value: 'Git, GitHub.' },
      { label: 'AI/ML Tools', value: 'Google Colab, Ollama.' },
      { label: 'Soft Skills', value: 'Project Coordination, Time Management, Critical Reasoning, Problem Solving.' },
    ],
    projects: [PROJECTS.hospitalSecurity, PROJECTS.arnocrypt, PROJECTS.apexTestFirst],
    educationPeriod: '2023 – Present',
    keywords: [
      'security', 'cyber', 'cybersecurity', 'infosec', 'crypto', 'cryptography', 'encryption',
      'qa', 'quality', 'test', 'testing', 'sdet', 'safety', 'reliable', 'reliability',
      'android', 'kotlin', 'mobile', 'appsec', 'pentest', 'soc', 'audit', 'risk', 'bug',
    ],
  },
  {
    id: 'general',
    roleLabel: 'General Software Engineer',
    shortLabel: 'General SWE',
    fileName: 'Arnold_Fernandes_SWE_Resume.pdf',
    summary:
      'Computer Engineering student with hands-on experience across the stack in Python, JavaScript and SQL databases. I enjoy building complete things, from 3D browser games to an AI triage app, and I’m exploring LLMs, RAG and agentic workflows with Colab and Ollama. A quick learner who likes turning ideas into working software.',
    skills: [
      ...BASE_SKILLS,
      { label: 'Backend', value: 'Node.js, Django REST Framework, Flask.' },
      { label: 'Databases', value: 'MySQL, Oracle 11g.' },
      { label: 'Tools', value: 'Git, GitHub.' },
      { label: 'AI/ML Tools', value: 'Google Colab, Ollama.' },
      { label: 'Soft Skills', value: 'Project Coordination, Time Management, Critical Reasoning, Problem Solving.' },
    ],
    projects: [PROJECTS.anime, PROJECTS.gridville, PROJECTS.hospital, PROJECTS.voxel],
    keywords: [
      'intern', 'internship', 'software', 'swe', 'graduate', 'fresher', 'trainee',
      'entry', 'junior', 'developer', 'programmer', 'coding', 'general', 'computer', 'cs',
      'engineer', 'python', 'java',
    ],
  },
]

export function matchResumeByRole(query = '') {
  const normalized = query.trim().toLowerCase()
  if (!normalized) {
    return {
      variant: resumeVariants.find((v) => v.id === 'general'),
      matchedKeyword: null,
      score: 0,
    }
  }

  let best = {
    variant: resumeVariants.find((v) => v.id === 'general'),
    matchedKeyword: null,
    score: 0,
  }

  for (const variant of resumeVariants) {
    let score = 0
    let matchedKeyword = null

    if (variant.id === normalized || variant.roleLabel.toLowerCase().includes(normalized)) {
      score += 10
      matchedKeyword = variant.roleLabel
    }

    for (const kw of variant.keywords) {
      if (normalized.includes(kw)) {
        const weight = kw.includes(' ') ? 5 : kw.length >= 5 ? 4 : 3
        score += weight
        if (!matchedKeyword || kw.length > matchedKeyword.length) {
          matchedKeyword = kw
        }
      }
    }

    if (score > best.score) {
      best = { variant, matchedKeyword, score }
    }
  }

  return best
}
