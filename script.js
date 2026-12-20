/* ==========================================================================
   ADABALA VENKATA THRINADH — Interactive Portfolio Engine & Motion FX
   Curated strictly around the 7 flagship projects, Cybersecurity focus & verified certs
   ========================================================================== */

(() => {
  'use strict';

  const PROFILES = {
    main: {
      label: 'Main',
      chip: 'AT',
      toast: 'Viewing complete Cybersecurity, AI & Full-Stack portfolio',
      order: ['full-story', 'moments', 'skills', 'originals', 'about', 'journey', 'top-picks', 'cyber-matrix']
    },
    recruiter: {
      label: 'Recruiter',
      chip: 'R',
      toast: 'Now watching as Recruiter — resume, awards & credentials first',
      order: ['full-story', 'moments', 'skills', 'originals', 'top-picks', 'journey', 'about', 'cyber-matrix']
    },
    developer: {
      label: 'Developer',
      chip: '</>',
      toast: 'Now watching as Developer — Originals, stack & GitHub first',
      order: ['originals', 'skills', 'top-picks', 'full-story', 'journey', 'moments', 'about', 'cyber-matrix']
    },
    researcher: {
      label: 'Innovator',
      chip: '✦',
      toast: 'Now watching as Innovator — 1st Prize Quantum & AI highlights first',
      order: ['originals', 'moments', 'about', 'skills', 'full-story', 'journey', 'top-picks', 'cyber-matrix']
    }
  };

  const EPISODES_RAIL = [
    { id: 'full-story', ep: 'EPISODE 01', wm: 'CV', title: 'THE FULL STORY', sub: 'Screenplay & PDF Resume', tone: 'violet' },
    { id: 'moments', ep: 'EPISODE 02', wm: '★', title: 'TOP MOMENTS', sub: '1st Prize & Credentials', tone: 'crimson' },
    { id: 'skills', ep: 'EPISODE 03', wm: '{}', title: 'MY SKILL UNIVERSE', sub: 'Streamlined Core Stack', tone: 'blue' },
    { id: 'originals', ep: 'EPISODE 04', wm: '07', title: 'ORIGINALS', sub: '7 Flagship Builds', tone: 'crimson' },
    { id: 'about', ep: 'EPISODE 05', wm: '01', title: 'ABOUT ME', sub: 'The Pilot & Focus', tone: 'gold' },
    { id: 'journey', ep: 'EPISODE 06', wm: 'S4', title: 'MY JOURNEY', sub: '5 Seasons Timeline', tone: 'blue' }
  ];

  const TOP_MOMENTS = [
    {
      kicker: '1ST PRIZE WINNER',
      title: 'INNOVATION IDEATHON',
      org: 'GVPCE(A), VISAKHAPATNAM • JUL 2026',
      desc: 'Won 1st Prize at the Innovation Ideathon organized by Institution\'s Innovation Council (IIC), GVPCE(A).',
      certId: 'gvpce-ideathon'
    },
    {
      kicker: 'INDUSTRY INTERNSHIP',
      title: 'INFOSYS INTERN 7.0',
      org: 'SPRINGBOARD B2 • JUL–SEP 2026',
      desc: 'Engineered ClipMind AI for AI-powered video summarization and intelligent key moment detection.',
      certId: 'infosys-intern'
    },
    {
      kicker: 'CAMPUS LEADERSHIP',
      title: 'GOOGLE AMBASSADOR',
      org: 'TEAM GEMINI • SEMESTER 1 RECOGNITION',
      desc: 'Awarded Certificate of Recognition for outstanding developer community leadership at GMRIT (Nov 2026).',
      certId: 'gsa-sem1'
    },
    {
      kicker: 'ELITE SILVER • 81%',
      title: 'NPTEL GENAI FOR CV',
      org: 'IIT GUWAHATI • 25/25 ASSIGNMENTS',
      desc: 'Earned Elite Silver certification in Generative AI for Computer Vision (12-week, 4 academic credits).',
      certId: 'nptel-genai'
    },
    {
      kicker: '2,721+ USERS & HACKATHONS',
      title: 'SIH • ISRO • ET AI • PWA',
      org: 'TEAM LEAD & BUILDER',
      desc: 'Built GreenFleet Quantum (SIH 2026) and GMRIT Marks PWA serving 2,721+ organic unique users.',
      certId: 'isro-bah'
    }
  ];

  const CERTIFICATIONS = [
    { id: 'gvpce-ideathon', issuer: 'GVPCE(A) IIC', name: '1st Prize — Innovation Ideathon', date: 'Jul 2026', cat: 'national', credentialId: 'GVPCE-IIC-2026-1ST', pdf: 'assets/certificates/gvpce-ideathon.pdf', details: 'Won 1st Prize at Innovation Ideathon organized by Institution\'s Innovation Council (IIC), GVPCE(A), Visakhapatnam.' },
    { id: 'infosys-intern', issuer: 'INFOSYS SPRINGBOARD', name: 'Internship 7.0 (B2) — ClipMind AI Video Summarization', date: 'Jul–Sep 2026', cat: 'ai-quantum', verifyUrl: 'https://verify.onwingspan.com', pdf: 'assets/certificates/infosys-internship.pdf', details: 'Built ClipMind AI for automated video summarization and intelligent key moment detection.' },
    { id: 'gsa-sem1', issuer: 'GOOGLE • COMMUNIQUE', name: 'Google Student Ambassador — Semester 1 Recognition', date: 'Nov 2026', cat: 'national', pdf: 'assets/certificates/gsa-sem1.pdf', details: 'Recognized for outstanding campus developer leadership representing #TeamGemini at GMRIT.' },
    { id: 'nptel-genai', issuer: 'NPTEL • IIT GUWAHATI', name: 'Generative AI for Computer Vision (Elite Silver 81%)', date: 'Jul–Oct 2026', cat: 'ai-quantum', credentialId: 'NPTEL26CS104S1067700751', pdf: 'assets/certificates/nptel-genai-cv.pdf', details: '12-week IIT Guwahati course: 25/25 in online assignments and 81% consolidated across 6,341 candidates.' },
    { id: 'nptel-se', issuer: 'NPTEL • IIT KHARAGPUR', name: 'Software Engineering (12 Weeks • 55%)', date: 'Jul–Oct 2026', cat: 'core-dev', credentialId: 'NPTEL26CS151S767700213', pdf: 'assets/certificates/nptel-software-eng.pdf', details: '12-week IIT Kharagpur course (22.91/25 online assignments) covering SDLC, architecture, and testing.' },
    { id: 'nptel-os', issuer: 'NPTEL • IIT KHARAGPUR', name: 'Operating System Fundamentals (12 Weeks • 57%)', date: 'Jul–Oct 2025', cat: 'core-dev', credentialId: 'NPTEL25CS141S1272601058', pdf: 'assets/certificates/nptel-os.pdf', details: '12-week IIT Kharagpur course (22.16/25 online assignments) covering processes, scheduling, and memory.' },
    { id: 'nptel-entrepreneurship', issuer: 'NPTEL • IIT KHARAGPUR', name: 'Entrepreneurship Essentials (12 Weeks • 57%)', date: 'Jan–Apr 2026', cat: 'core-dev', credentialId: 'NPTEL26GE30S1168400039', pdf: 'assets/certificates/nptel-entrepreneurship.pdf', details: '12-week IIT Kharagpur course (23.44/25 online assignments) on venture modeling and startup execution.' },
    { id: 'google-cyber', issuer: 'GOOGLE • COURSERA', name: 'Foundations of Cybersecurity', date: 'Apr 2026', cat: 'security-cloud', credentialId: 'LTBPECPDW8CI', verifyUrl: 'https://coursera.org/verify/LTBPECPDW8CI', pdf: 'assets/certificates/google-cybersecurity.pdf', details: 'Authorized by Google on Coursera covering security frameworks, SIEM, and threat landscapes.' },
    { id: 'aws-cloud', issuer: 'AWS ACADEMY', name: 'Cloud Foundations — Graduate Training Badge', date: 'Oct 2026 • 20 hrs', cat: 'security-cloud', credentialId: 'BJdt7qeP', verifyUrl: 'https://www.credly.com/go/BJdt7qeP', pdf: 'assets/certificates/aws-cloud-foundations.pdf', details: '20-hour AWS Academy Cloud Foundations curriculum covering IAM, compute, storage, and cloud architecture.' },
    { id: 'ibm-cyber', issuer: 'IBM SKILLSBUILD', name: 'Getting Started with Cybersecurity', date: 'Sep 2026', cat: 'security-cloud', credentialId: 'cd0498ba-1425-4282-8885-68e4e97c2816', verifyUrl: 'https://www.credly.com/badges/cd0498ba-1425-4282-8885-68e4e97c2816', pdf: 'assets/certificates/ibm-cybersecurity.pdf', details: 'Verified Credly credential covering defense-in-depth, threat analysis, and incident response.' },
    { id: 'qubitech-quantum', issuer: 'QUBITECH • WISER • AQV', name: 'Quantum Fundamentals Program (1 Academic Credit)', date: 'Feb 2026', cat: 'ai-quantum', credentialId: '9A909B1C', pdf: 'assets/certificates/qubitech-quantum.pdf', details: 'Foundation supporting GreenFleet Quantum route optimization and quantum ML work.' },
    { id: 'lt-ethical', issuer: 'L&T EDUTECH', name: 'Ethical Hacking Gateway (6 Courses • 34 Hours)', date: '2025–2026', cat: 'security-cloud', credentialId: 'LTE/EI/1000', pdf: 'assets/certificates/lt-ethical-hacking.pdf', details: 'Hands-on security pathway covering vulnerability assessment and secure coding fundamentals.' },
    { id: 'infosys-cyber', issuer: 'INFOSYS SPRINGBOARD', name: 'Cybersecurity Fundamentals Certification', date: 'Jan 2026', cat: 'security-cloud', verifyUrl: 'https://verify.onwingspan.com', pdf: 'assets/certificates/infosys-cybersecurity.pdf', details: 'Cybersecurity certification verified via Infosys Springboard Wingspan.' },
    { id: 'infosys-ai-suite', issuer: 'INFOSYS SPRINGBOARD', name: 'Principles of Generative AI & NLP Suite', date: '2025–2026', cat: 'ai-quantum', verifyUrl: 'https://verify.onwingspan.com', pdf: 'assets/certificates/infosys-genai.pdf', details: 'AI engineering foundation supporting ClipMind AI video summarization.' },
    { id: 'mongodb-suite', issuer: 'MONGODB • CREDLY', name: 'CRUD Operations in MongoDB', date: '2025–2026', cat: 'core-dev', pdf: 'assets/certificates/mongodb-crud.pdf', details: 'Document modeling and indexing supporting Sri Lalitamba Nursery.' },
    { id: 'lt-dev', issuer: 'L&T EDUTECH', name: 'Python Challenge Series (Real-World Problems)', date: '2025–2026', cat: 'core-dev', credentialId: 'LTE/EI/1000', pdf: 'assets/certificates/lt-python-challenge.pdf', details: 'Python problem solving supporting backend and quantum pipelines.' },
    { id: 'isro-bah', issuer: 'ISRO • ANTARKISH HACKATHON', name: 'ISRO Bharatiya Antariksh Hackathon 2026', date: '2026', cat: 'national', credentialId: '2026H2S06BAH-P17823', pdf: 'assets/certificates/isro-bah-2026.pdf', details: 'National aerospace and deep-tech hackathon submission.' },
    { id: 'et-ai', issuer: 'ECONOMIC TIMES', name: 'ET AI Hackathon 2.0 Participant', date: '2026', cat: 'national', pdf: 'assets/certificates/et-ai-hackathon.pdf', details: 'National AI innovation hackathon submission.' },
    { id: 'hackyatra', issuer: 'HACKYATRA • NSRIT', name: 'HackYatra Hackathon Team Lead', date: '2026', cat: 'national', credentialId: 'HY26-EBEA54', pdf: 'assets/certificates/hackyatra.pdf', details: 'Team leadership in civic tech and rapid prototyping.' }
  ];

  const SKILL_CATEGORIES = [
    {
      id: 'cybersecurity',
      name: 'CYBERSECURITY',
      meta: 'Fundamentals • Primary Interest',
      sub: 'Core Cybersecurity fundamentals & verified security training',
      skills: [
        { mono: 'SEC', name: 'Cybersecurity Fundamentals', primary: true, xref: 'Google Cybersecurity, IBM SkillsBuild & Infosys Cyber Suite' },
        { mono: 'EH', name: 'Ethical Hacking Basics', primary: false, xref: 'L&T EduTech Ethical Hacking Gateway (6 Courses • 34h)' },
        { mono: 'IAM', name: 'Cloud Security & IAM', primary: false, xref: 'AWS Academy Cloud Foundations (20h)' }
      ]
    },
    {
      id: 'languages',
      name: 'LANGUAGES',
      meta: 'Python & Java',
      sub: 'Core languages powering projects & problem solving',
      skills: [
        { mono: 'PY', name: 'Python', primary: true, xref: 'FetalGuard AI, GreenFleet Quantum (SIH 2026) & GVPCE Ideathon 1st Prize' },
        { mono: 'JV', name: 'Java', primary: false, xref: 'OOP, Data Structures & Core Problem Solving' }
      ]
    },
    {
      id: 'web-backend',
      name: 'WEB & PWAs',
      meta: 'React & Serverless PWAs',
      sub: 'Modern frontend interfaces & offline-ready web apps',
      skills: [
        { mono: 'RC', name: 'React', primary: true, xref: 'FetalGuard AI, ClipMind AI, GMRIT Academic Portal, Teachers\' Day & STEPCONE 2027' },
        { mono: 'PWA', name: 'Serverless PWAs', primary: false, xref: 'GMRIT Academic Portal (gmritmarks.vercel.app • 2,721+ users)' }
      ]
    },
    {
      id: 'data-cloud',
      name: 'DATA & CLOUD',
      meta: 'MongoDB, MySQL & AWS',
      sub: 'Databases & cloud architecture across builds',
      skills: [
        { mono: 'MG', name: 'MongoDB', primary: true, xref: 'FetalGuard AI, Sri Lalitamba Nursery POS & MongoDB Credly Certified' },
        { mono: 'MY', name: 'MySQL', primary: false, xref: 'STEPCONE 2027 Portal & Relational SQL Architecture' },
        { mono: 'AWS', name: 'AWS Cloud Foundations', primary: false, xref: 'AWS Academy Graduate (20h)' }
      ]
    },
    {
      id: 'ai-quantum',
      name: 'AI & QUANTUM',
      meta: 'GenAI, NLP & NISQ ML',
      sub: 'AI clinical & video intelligence + quantum-classical optimization',
      skills: [
        { mono: 'GEN', name: 'Generative AI & NLP', primary: true, xref: 'FetalGuard AI (Explainable LLM Reports), ClipMind AI (Infosys 7.0) & NPTEL Elite Silver (81%)' },
        { mono: 'QML', name: 'Quantum ML (NISQ)', primary: false, xref: 'GreenFleet Quantum (SIH 2026) & GVPCE Ideathon 1st Prize' }
      ]
    }
  ];

  // Exactly the 7 curated projects
  const ORIGINALS = [
    {
      id: 'greenfleet-quantum',
      cat: 'quantum-research',
      catLabel: 'SIH 2026 • QUANTUM ROUTING',
      year: '2026',
      theme: 'emerald',
      wm: 'atom',
      title: 'GREENFLEET QUANTUM',
      summary: 'Maritime decarbonization & quantum route optimization led by Team SeaSync for SIH 2026.',
      stack: ['Python', 'Quantum ML (NISQ)'],
      image: 'assets/images/greenfleet-preview.webp',
      github: 'https://github.com/thrinadh2005/SIH',
      highlights: [
        'Led Team SeaSync (ID: 178694) under Clean & Green Maritime Tech.',
        'Optimizes fuel consumption & vessel emission routes.'
      ]
    },
    {
      id: 'fetalguard-ai',
      cat: 'quantum-research',
      catLabel: 'CLINICAL AI • REAL-TIME CDSS',
      year: '2026',
      theme: 'crimson',
      wm: 'radar',
      title: 'FETALGUARD AI',
      summary: 'Real-time clinical fetal health monitoring system classifying live CTG telemetry with hybrid CNN-BiLSTM, Tabular GAN & explainable AI reports.',
      stack: ['Python', 'React', 'Generative AI & NLP', 'MongoDB'],
      image: 'assets/images/fetalguard-preview.webp',
      github: 'https://github.com/thrinadh2005/FatalGuard',
      highlights: [
        'Multi-bed OB-GYN Central Station with live FHR/UC telemetry & FIGO risk triage (95.8% accuracy, 96.1% pathological recall).',
        'Integrates Tabular GAN augmentation, explainable LLM clinical reporting & HL7 FHIR R4 interoperability export.'
      ]
    },
    {
      id: 'clipmind-ai',
      cat: 'quantum-research',
      catLabel: 'INFOSYS INTERNSHIP 7.0 • AI',
      year: '2026',
      theme: 'crimson',
      wm: 'radar',
      title: 'CLIPMIND AI',
      summary: 'AI-powered video summarization & key moment detection built during Infosys Internship 7.0.',
      stack: ['React', 'Generative AI & NLP'],
      image: 'assets/images/clipmind-preview.webp',
      live: 'https://clipmind-summarizer.onrender.com',
      github: 'https://github.com/springboardmentor910069x-afk/AI-VIDEO-AUTOMATION-/tree/Intern-ADABALA-VENKATA-THRINADH',
      highlights: [
        'Delivered during Infosys Springboard Internship 7.0 (Jul–Sep 2026).',
        'Automated video summaries & key moment detection workflows.'
      ]
    },
    {
      id: 'lalitamba-nursery',
      cat: 'fullstack',
      catLabel: 'LIVE PRODUCTION • WEB APP',
      year: '2025',
      theme: 'gold',
      wm: 'grid',
      title: 'SRI LALITAMBA NURSERY',
      summary: 'Live botanical nursery POS, stock tracking & PDF billing web platform at lalitambanursery.co.in.',
      stack: ['MongoDB', 'Web POS'],
      image: 'assets/images/nursery-preview.webp',
      live: 'https://lalitambanursery.co.in/',
      github: 'https://github.com/thrinadh2005/lalitambanursery',
      highlights: [
        'Live at lalitambanursery.co.in automating billing & inventory.',
        'Dual storefront & back-office POS workflows.'
      ]
    },
    {
      id: 'marks-calculator',
      cat: 'fullstack',
      catLabel: '2,721+ USERS • SERVERLESS PWA',
      year: '2026',
      theme: 'blue',
      wm: 'grid',
      title: 'GMRIT ACADEMIC PORTAL',
      summary: 'AR23 & GMRITDU-26 marks & CGPA predictor PWA serving 2,721+ organic student users.',
      stack: ['React', 'Serverless PWAs'],
      image: 'assets/images/marks-preview.webp',
      live: 'https://gmritmarks.vercel.app/',
      github: 'https://github.com/thrinadh2005/markscalculator',
      highlights: [
        'Reached 2,721+ unique users at gmritmarks.vercel.app.',
        'Supports AR23/GMRITDU-26 calculations & offline PWA use.'
      ]
    },
    {
      id: 'teachers-day',
      cat: 'fullstack',
      catLabel: 'GURU UTSAV 2026 • CAMPUS PLATFORM',
      year: '2026',
      theme: 'crimson',
      wm: 'grid',
      title: 'GMRIT CSE TEACHERS\' DAY',
      summary: 'Guru Utsav 2026 celebration platform honoring 50 CSE faculty with secret ballot voting, QR passes & media gallery.',
      stack: ['React', 'Web Platform'],
      image: 'assets/images/teachersday-preview.webp',
      live: 'https://gmritcse.onrender.com',
      github: 'https://github.com/thrinadh2005/TeachersDay',
      highlights: [
        'Engineered for Dept. of CSE, GMRIT featuring 50 faculty citations & 9-act gallery.',
        'Includes encrypted secret ballot voting, QR contribution passes & PIN-protected admin desk.'
      ]
    },
    {
      id: 'stepcone-2027',
      cat: 'fullstack',
      catLabel: '19TH EDITION NATIONAL FEST • GMRIT',
      year: '2027',
      theme: 'blue',
      wm: 'grid',
      title: 'STEPCONE 2027 PORTAL',
      summary: 'Official website & registration platform for STEPCONE 2027 ("Genesis to Regenesis"), GMRIT\'s 19th edition national technical exhibition.',
      stack: ['React', 'MySQL'],
      image: 'assets/images/stepcone-preview.webp',
      github: 'https://github.com/syam2121/Stepcone-2027',
      highlights: [
        'Built for GMRIT\'s 19th Edition national technical contest & paper exhibition (Jan 2027).',
        'Features React registration flows, MySQL backend architecture & Android admin companion.'
      ]
    }
  ];

  const SEASONS = [
    {
      code: 'S01',
      short: 'Foundations',
      title: 'ACADEMIC FOUNDATIONS',
      meta: '2022–2024 • 3 Episodes',
      intro: 'Strong quantitative discipline prior to Computer Science Engineering.',
      episodes: [
        { code: 'S01 EPISODE 01', wm: 'E01', tone: 'blue', title: 'CLASS X — 92.3%', year: '2022', desc: 'Graduated Sri Shirdi Sai Vidya Niketan with 92.3% in SSC Board examinations.', tags: ['SSC 92.3%', 'Foundations'] },
        { code: 'S01 EPISODE 02', wm: 'E02', tone: 'crimson', title: 'MPC — 97.6%', year: '2022–2024', desc: 'Completed Intermediate (MPC) at Tirumala Junior Kalasala with 97.6%.', tags: ['BIEAP 97.6%', 'Mathematics'] },
        { code: 'S01 EPISODE 03', wm: 'E03', tone: 'gold', title: 'B.TECH CSE AT GMRIT', year: '2024', desc: 'Started B.Tech Computer Science & Engineering at GMRIT, currently holding a 9.37 CGPA.', tags: ['B.Tech CSE', '9.37 CGPA'] }
      ]
    },
    {
      code: 'S02',
      short: 'Live Web',
      title: 'PRODUCTION WEB PLATFORMS',
      meta: '2025 • 3 Episodes',
      intro: 'Shipping live production software, serving thousands of students, and leading fest events.',
      episodes: [
        { code: 'S02 EPISODE 01', wm: 'E01', tone: 'gold', title: 'SRI LALITAMBA NURSERY', year: '2025', desc: 'Launched live POS, inventory, audit logs & PDF billing.', tags: ['MongoDB', 'Web POS'], action: { type: 'project', id: 'lalitamba-nursery' } },
        { code: 'S02 EPISODE 02', wm: 'E02', tone: 'blue', title: 'GMRIT MARKS PORTAL', year: '2025–2026', desc: 'Built AR23/GMRITDU-26 PWA serving 2,721+ users.', tags: ['React', 'PWA', '2,721+ Users'], action: { type: 'project', id: 'marks-calculator' } },
        { code: 'S02 EPISODE 03', wm: 'E03', tone: 'crimson', title: 'STEPCONE AI MARATHON', year: '2025', desc: 'Coordinated AI competition logistics & judging.', tags: ['AI Marathon', 'NSS'] }
      ]
    },
    {
      code: 'S03',
      short: 'Internship & Security',
      title: 'INFOSYS, SECURITY & NPTEL',
      meta: '2026 • 3 Episodes',
      intro: 'AI video intelligence alongside cybersecurity, cloud & IIT Kharagpur NPTEL credentials.',
      episodes: [
        { code: 'S03 EPISODE 01', wm: 'E01', tone: 'crimson', title: 'CLIPMIND AI (INFOSYS)', year: 'Jul–Sep 2026', desc: 'Built AI video summarization & moment detection.', tags: ['React', 'GenAI & NLP'], action: { type: 'project', id: 'clipmind-ai' } },
        { code: 'S03 EPISODE 02', wm: 'E02', tone: 'gold', title: 'SECURITY & CLOUD CERTS', year: '2026', desc: 'Earned Google Cybersecurity, IBM Cybersecurity, AWS Cloud Foundations & L&T Ethical Hacking.', tags: ['Google', 'AWS', 'IBM'], action: { type: 'cert', id: 'google-cyber' } },
        { code: 'S03 EPISODE 03', wm: 'E03', tone: 'blue', title: 'NPTEL OS & SOFTWARE ENG', year: '2025–2026', desc: 'Completed NPTEL Operating System Fundamentals (57%) & Software Engineering (55%) at IIT Kharagpur.', tags: ['NPTEL IIT KGP', 'Systems'], action: { type: 'cert', id: 'nptel-se' } }
      ]
    },
    {
      code: 'S04',
      short: 'Quantum & Wins',
      title: '1ST PRIZE & NATIONAL HACKATHONS',
      meta: '2026 • 3 Episodes',
      intro: 'Breakthrough hackathon wins, quantum optimization builds, and campus recognition.',
      episodes: [
        { code: 'S04 EPISODE 01', wm: 'E01', tone: 'gold', title: '1ST PRIZE — INNOVATION IDEATHON', year: 'Jul 2026', desc: 'Won 1st Prize at the GVPCE(A) Innovation Ideathon organized by Institution’s Innovation Council (IIC).', tags: ['1st Prize', 'GVPCE(A) IIC'], action: { type: 'cert', id: 'gvpce-ideathon' } },
        { code: 'S04 EPISODE 02', wm: 'E02', tone: 'blue', title: 'GREENFLEET QUANTUM', year: '2026', desc: 'Led Team SeaSync in SIH 2026 for quantum maritime route optimization.', tags: ['SIH 2026', 'Quantum'], action: { type: 'project', id: 'greenfleet-quantum' } },
        { code: 'S04 EPISODE 03', wm: 'E03', tone: 'crimson', title: 'GOOGLE AMBASSADOR', year: 'Nov 2026', desc: 'Awarded Semester 1 Certificate of Recognition alongside ISRO & ET AI hackathons.', tags: ['Team Gemini', 'ISRO / ET AI'], action: { type: 'cert', id: 'gsa-sem1' } }
      ]
    },
    {
      code: 'S05',
      short: 'NPTEL & Next',
      title: 'EXCELLENCE & ALL 4 NPTEL HONORS',
      meta: '2025–2028 • 3 Episodes',
      intro: 'Advancing through III Year B.Tech CSE with 4 NPTEL certifications & Elite Silver honors.',
      episodes: [
        { code: 'S05 EPISODE 01', wm: 'E01', tone: 'blue', title: 'NPTEL ELITE SILVER 81%', year: 'Jul–Oct 2026', desc: 'Scored 25/25 in assignments & 81% overall in GenAI for Computer Vision (IIT Guwahati).', tags: ['IIT Guwahati', '81% Silver'], action: { type: 'cert', id: 'nptel-genai' } },
        { code: 'S05 EPISODE 02', wm: 'E02', tone: 'gold', title: 'TEACHERS\' DAY & STEPCONE 2027', year: '2026–2027', desc: 'Launched Guru Utsav 2026 (gmritcse.onrender.com) and built STEPCONE 2027 19th Edition National Fest Portal.', tags: ['Guru Utsav', 'STEPCONE 2027'], action: { type: 'project', id: 'stepcone-2027' } },
        { code: 'S05 EPISODE 03', wm: 'E03', tone: 'crimson', title: 'NPTEL & OPEN TO BUILD', year: '2027+', desc: 'Completed all 4 NPTEL certs (IITG & IIT KGP) & Qubitech Quantum; open for Cybersecurity, AI & Full-Stack roles.', tags: ['Cybersecurity', 'NPTEL', 'AI'], action: { type: 'cert', id: 'nptel-entrepreneurship' } }
      ]
    }
  ];

  // Clean Top 8 Picks (verified projects, awards & credentials)
  const TOP_PICKS = [
    { rank: 1, kicker: '1ST PRIZE • GVPCE(A)', title: 'INNOVATION IDEATHON WIN', note: '1st Prize Winner at IIC Innovation Ideathon, Visakhapatnam', tone: 'gold', action: { type: 'cert', id: 'gvpce-ideathon' } },
    { rank: 2, kicker: 'INFOSYS INTERN 7.0', title: 'CLIPMIND AI', note: 'AI video summarization & key moment intelligence', tone: 'crimson', action: { type: 'project', id: 'clipmind-ai' } },
    { rank: 3, kicker: 'SIH 2026 • TEAM LEAD', title: 'GREENFLEET QUANTUM', note: 'Maritime decarbonization & quantum route solver', tone: 'emerald', action: { type: 'project', id: 'greenfleet-quantum' } },
    { rank: 4, kicker: '2,721+ ORGANIC USERS', title: 'GMRIT MARKS PORTAL', note: 'AR23 & GMRITDU-26 predictor at gmritmarks.vercel.app', tone: 'blue', action: { type: 'project', id: 'marks-calculator' } },
    { rank: 5, kicker: 'LIVE PRODUCTION', title: 'LALITAMBA NURSERY', note: 'Live POS, inventory & PDF billing storefront', tone: 'gold', action: { type: 'project', id: 'lalitamba-nursery' } },
    { rank: 6, kicker: 'GOOGLE RECOGNITION', title: 'STUDENT AMBASSADOR', note: 'Semester 1 Certificate • #TeamGemini @ GMRIT', tone: 'crimson', action: { type: 'cert', id: 'gsa-sem1' } },
    { rank: 7, kicker: 'ELITE SILVER • 81%', title: 'NPTEL GENAI FOR CV', note: 'IIT Guwahati • 25/25 online assignments score', tone: 'blue', action: { type: 'cert', id: 'nptel-genai' } },
    { rank: 8, kicker: 'AWS & GOOGLE CYBER', title: 'CLOUD & SECURITY CERTS', note: 'AWS Foundations, Google Coursera & IBM Credly', tone: 'crimson', action: { type: 'cert', id: 'google-cyber' } }
  ];

  const state = {
    profile: 'main',
    certCat: 'all',
    projCat: 'all',
    originalsMode: 'spotlight',
    originalsAuto: true,
    spotlightIdx: 0,
    skillCat: 'cybersecurity',
    seasonIdx: 0,
    watched: new Set(JSON.parse(sessionStorage.getItem('watched_eps') || '["hero"]'))
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('motion-ready');

  function showToast(msg) {
    const el = $('#series-toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function svgIcon(kind) {
    if (kind === 'atom') {
      return '<svg class="original-wm" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2"><ellipse cx="60" cy="60" rx="46" ry="18" transform="rotate(30 60 60)"/><ellipse cx="60" cy="60" rx="46" ry="18" transform="rotate(-30 60 60)"/><ellipse cx="60" cy="60" rx="46" ry="18" transform="rotate(90 60 60)"/><circle cx="60" cy="60" r="6" fill="currentColor"/></svg>';
    }
    if (kind === 'radar') {
      return '<svg class="original-wm" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2"><circle cx="60" cy="60" r="46"/><circle cx="60" cy="60" r="30"/><circle cx="60" cy="60" r="14"/><path d="M60 60 94 28"/></svg>';
    }
    return '<svg class="original-wm" viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2"><rect x="18" y="20" width="36" height="36" rx="8"/><rect x="64" y="20" width="36" height="36" rx="8"/><rect x="18" y="66" width="36" height="36" rx="8"/><rect x="64" y="66" width="36" height="36" rx="8"/></svg>';
  }

  // ---------------- THEME ----------------
  function initTheme() {
    const saved = localStorage.getItem('portfolio_theme');
    const isLight = saved === 'daylight';
    document.documentElement.classList.toggle('daylight', isLight);
    syncThemeIcons(isLight);

    $('#theme-toggle')?.addEventListener('click', () => {
      const toggleTheme = () => {
        const nextLight = !document.documentElement.classList.contains('daylight');
        document.documentElement.classList.add('theme-transition');
        document.documentElement.classList.toggle('daylight', nextLight);
        localStorage.setItem('portfolio_theme', nextLight ? 'daylight' : 'cinema');
        syncThemeIcons(nextLight);
        showToast(nextLight ? 'Switched to Daylight Paper mode' : 'Switched to Cinema Obsidian mode');
        setTimeout(() => document.documentElement.classList.remove('theme-transition'), 480);
      };
      if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        document.startViewTransition(toggleTheme);
      } else {
        toggleTheme();
      }
    });
  }

  function syncThemeIcons(isLight) {
    const sun = $('#theme-icon-sun');
    const moon = $('#theme-icon-moon');
    if (sun && moon) {
      sun.toggleAttribute('hidden', isLight);
      moon.toggleAttribute('hidden', !isLight);
    }
  }

  // ---------------- INTRO & PROFILE GATE ----------------
  function initIntroAndGate() {
    const intro = $('#intro-screen');
    const gate = $('#profile-gate');
    const ringWrap = $('#intro-ring-wrap');
    const ringArc = $('#intro-ring-arc');
    const ringCount = $('#intro-ring-count');
    const showcase = $('#intro-showcase');
    const bgWordWrap = $('.intro-bg-word-wrap', intro || document);
    const stageEl = $('#intro-portrait-stage');
    const enterBtn = $('#intro-enter-btn');

    const hasDeepHash = Boolean(window.location.hash && window.location.hash !== '#hero');
    const RING_LEN = 326.73;

    let ringRaf = null;
    let autoExitTimer = null;

    function triggerHeroEntrance() {
      const hero = $('#hero');
      if (!hero) return;
      hero.classList.remove('hero-opening-reveal');
      void hero.offsetWidth;
      hero.classList.add('hero-opening-reveal');
      $$('[data-reveal]', hero).forEach(el => el.classList.add('is-visible'));
    }

    function clearIntroTimers() {
      cancelAnimationFrame(ringRaf);
      ringRaf = null;
      clearTimeout(autoExitTimer);
    }

    function openProfileGateAfterIntro() {
      if (!gate) {
        triggerHeroEntrance();
        return;
      }
      gate.classList.remove('is-leaving');
      gate.hidden = false;
    }

    function openPortfolioReveal() {
      clearIntroTimers();
      if (!intro || intro.hidden) {
        openProfileGateAfterIntro();
        return;
      }
      // Show profile gate underneath before fading out intro to avoid any Hero flash
      openProfileGateAfterIntro();
      intro.classList.add('is-leaving');
      setTimeout(() => {
        intro.hidden = true;
        intro.classList.remove('is-leaving', 'is-showcase');
        ringWrap?.classList.remove('is-burst');
        showcase?.classList.remove('is-active');
      }, prefersReducedMotion() ? 0 : 560);
    }

    function enterShowcaseStage(isReplay) {
      ringWrap?.classList.add('is-burst');
      intro?.classList.add('is-showcase');
      showcase?.classList.add('is-active');

      if (!isReplay) {
        autoExitTimer = setTimeout(() => {
          if (!intro?.hidden) openPortfolioReveal();
        }, 2150);
      }
    }

    function playOpeningSequence(isReplay = false) {
      if (!intro) return;
      clearIntroTimers();
      intro.hidden = false;
      intro.classList.remove('is-leaving', 'is-showcase');
      ringWrap?.classList.remove('is-burst');
      showcase?.classList.remove('is-active');

      if (prefersReducedMotion()) {
        if (ringCount) ringCount.textContent = '100';
        if (ringArc) ringArc.style.strokeDashoffset = '0';
        enterShowcaseStage(true);
        return;
      }

      if (ringArc) ringArc.style.strokeDashoffset = String(RING_LEN);
      if (ringCount) ringCount.textContent = '000';

      const duration = 900;
      const start = performance.now();
      const stepRing = (now) => {
        if (intro.hidden) return;
        const raw = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - raw, 3);
        const pct = Math.round(eased * 100);
        if (ringCount) ringCount.textContent = String(pct).padStart(3, '0');
        if (ringArc) ringArc.style.strokeDashoffset = String(RING_LEN * (1 - eased));
        if (raw < 1) {
          ringRaf = requestAnimationFrame(stepRing);
        } else {
          enterShowcaseStage(isReplay);
        }
      };
      ringRaf = requestAnimationFrame(stepRing);
    }

    if (hasDeepHash) {
      if (intro) intro.hidden = true;
      if (gate) gate.hidden = true;
      triggerHeroEntrance();
    } else {
      if (gate) gate.hidden = true;
      playOpeningSequence(false);
    }

    stageEl?.addEventListener('pointermove', (e) => {
      if (!bgWordWrap || prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const dx = ((e.clientX - window.innerWidth * 0.5) / window.innerWidth) * -14;
      const dy = ((e.clientY - window.innerHeight * 0.5) / window.innerHeight) * -8;
      bgWordWrap.style.transform = `translate3d(${dx.toFixed(1)}px, calc(-50% + ${dy.toFixed(1)}px), 0)`;
    });

    stageEl?.addEventListener('pointerleave', () => {
      if (bgWordWrap) bgWordWrap.style.transform = '';
    });

    enterBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      openPortfolioReveal();
    });

    $('#skip-intro-btn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      openPortfolioReveal();
    });

    document.addEventListener('keydown', (e) => {
      if (intro && !intro.hidden && (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape')) {
        e.preventDefault();
        openPortfolioReveal();
      }
    });

    $$('.profile-tile').forEach(btn => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.profile || 'main';
        if (gate) {
          gate.classList.add('is-leaving');
          setTimeout(() => {
            gate.hidden = true;
            gate.classList.remove('is-leaving');
            triggerHeroEntrance();
          }, prefersReducedMotion() ? 0 : 420);
        }
        applyProfile(key, true);
      });
    });

    $('#profile-switcher-btn')?.addEventListener('click', () => {
      if (gate) gate.hidden = false;
    });

    function closeGate() {
      if (!gate || gate.hidden) return;
      gate.classList.add('is-leaving');
      setTimeout(() => {
        gate.hidden = true;
        gate.classList.remove('is-leaving');
        triggerHeroEntrance();
      }, prefersReducedMotion() ? 0 : 280);
    }

    $('#gate-close-btn')?.addEventListener('click', closeGate);
    gate?.addEventListener('click', (e) => {
      if (e.target === gate) closeGate();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && gate && !gate.hidden) closeGate();
    });

    $$('.m-prof-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyProfile(btn.dataset.profile || 'main', true);
        closeMobileDrawer();
      });
    });

    $('#replay-intro-btn')?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      playOpeningSequence(true);
    });

    $('#watch-again-btn')?.addEventListener('click', () => {
      navigateWithTransition('hero', 'THRINADH');
    });

    // Interactive Play Intro: voice-narrated + auto-guided walkthrough across all portfolio highlights
    let tourTimer = null;
    let tourIdx = 0;
    let tourVoiceOn = true;
    const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;
    const TOUR_STEPS = [
      {
        id: 'hero',
        title: 'INTRO — THRINADH',
        copy: 'Adabala Venkata Thrinadh — III Year B.Tech CSE (9.37 CGPA) focused on Cybersecurity, AI & Full-Stack web engineering.',
        voice: 'Welcome to Adabala Venkata Thrinadh’s portfolio. I am a third year B.Tech Computer Science student at GMRIT with a 9.37 CGPA, passionate about Cybersecurity, Artificial Intelligence, and full stack engineering.',
        ms: 4800
      },
      {
        id: 'full-story',
        title: 'THE FULL STORY',
        copy: 'Infosys Springboard Intern 7.0, Google Student Ambassador (#TeamGemini), and one-page A4 Resume ready to inspect or download.',
        voice: 'Here is The Full Story: my experience as an Infosys Springboard Intern, Google Student Ambassador for Team Gemini, and my downloadable one page A4 resume.',
        ms: 5200
      },
      {
        id: 'moments',
        title: 'TOP MOMENTS & CREDENTIALS',
        copy: '1st Prize Innovation Ideathon (GVPCE), NPTEL Elite Silver (81%), and 20+ verified Cybersecurity, Cloud & Quantum credentials.',
        voice: 'In Top Moments, you can explore my first prize win at the GVPCE Innovation Ideathon, NPTEL Elite Silver with 81 percent from IIT Guwahati, and over 20 verified credentials across Cybersecurity, AWS Cloud, and Quantum Computing.',
        ms: 5800
      },
      {
        id: 'skills',
        title: 'SKILL UNIVERSE',
        copy: 'Streamlined core stack led by Cybersecurity fundamentals, Python, Java, React PWAs, MongoDB, MySQL, AWS & Quantum ML.',
        voice: 'Next is My Skill Universe: anchored by Cybersecurity fundamentals, Python, Java, React serverless PWAs, MongoDB, MySQL, AWS Cloud Foundations, Generative AI, and Quantum Machine Learning.',
        ms: 5600,
        onEnter: () => {
          state.skillCat = 'cybersecurity';
          renderSkillUniverse();
        }
      },
      {
        id: 'originals',
        title: '7 CURATED ORIGINALS',
        copy: '7 flagship builds: GreenFleet Quantum, FetalGuard AI, ClipMind AI, Lalitamba Nursery POS, GMRIT Marks PWA, Teachers’ Day & STEPCONE 2027.',
        voice: 'Here are all 7 Curated Originals: GreenFleet Quantum maritime routing, FetalGuard AI real-time clinical fetal monitoring, ClipMind AI video summarization, Sri Lalitamba Nursery POS, the 2,721-user GMRIT Marks PWA, GMRIT CSE Teachers’ Day Platform, and STEPCONE 2027 Portal.',
        ms: 7000
      },
      {
        id: 'journey',
        title: '5 SEASONS JOURNEY',
        copy: 'Auto-advancing arc from 92.3% SSC & 97.6% MPC through production platforms, Infosys internship, and national hackathon wins.',
        voice: 'My Journey unfolds across 5 Seasons — from my academic foundations at 92.3 and 97.6 percent, into live production platforms, Infosys internship, and national hackathon milestones.',
        ms: 5400
      },
      {
        id: 'cyber-matrix',
        title: 'CYBER MATRIX & CONNECT',
        copy: 'Challenge the memory sequence firewall or reach out directly via Email, LinkedIn, or GitHub to build together.',
        voice: 'Finally, try breaching the Cyber Matrix memory challenge below, or connect directly with me via Email, LinkedIn, or GitHub. Thank you for visiting.',
        ms: 4800
      }
    ];

    function pickTourVoice() {
      if (!hasSpeech) return null;
      const voices = window.speechSynthesis.getVoices();
      return voices.find(v => /en/i.test(v.lang) && /(natural|neural|google|aria|guy|jenny)/i.test(v.name))
        || voices.find(v => /^en/i.test(v.lang))
        || null;
    }

    function stopVoice() {
      if (hasSpeech) {
        try { window.speechSynthesis.cancel(); } catch {}
      }
    }

    function syncTourVoiceBtn() {
      const btn = $('#tour-voice-btn');
      if (!btn) return;
      btn.setAttribute('aria-pressed', String(tourVoiceOn));
      btn.innerHTML = tourVoiceOn ? '&#128266; Voice' : '&#128263; Muted';
    }

    function stopPortfolioTour(silent = false) {
      clearTimeout(tourTimer);
      tourTimer = null;
      stopVoice();
      const dock = $('#tour-dock');
      if (dock) dock.hidden = true;
      if (!silent) showToast('Guided voice tour ended');
    }

    function speakAndAdvance(step, idx) {
      clearTimeout(tourTimer);
      stopVoice();
      const scheduleNext = (delay) => {
        clearTimeout(tourTimer);
        tourTimer = setTimeout(() => runTourStep(idx + 1), delay);
      };

      if (!tourVoiceOn || !hasSpeech) {
        scheduleNext(step.ms);
        return;
      }

      try {
        const utter = new SpeechSynthesisUtterance(step.voice);
        const chosen = pickTourVoice();
        if (chosen) utter.voice = chosen;
        utter.lang = 'en-US';
        utter.rate = 0.94;
        utter.pitch = 1.0;
        utter.volume = 1.0;
        let advanced = false;
        utter.onend = () => {
          if (advanced || $('#tour-dock')?.hidden) return;
          advanced = true;
          scheduleNext(800);
        };
        utter.onerror = () => {
          if (advanced || $('#tour-dock')?.hidden) return;
          advanced = true;
          scheduleNext(step.ms);
        };
        window.speechSynthesis.speak(utter);
        scheduleNext(step.ms + 7000);
      } catch {
        scheduleNext(step.ms);
      }
    }

    function runTourStep(idx) {
      if (idx >= TOUR_STEPS.length) {
        stopPortfolioTour(true);
        showToast('Portfolio walkthrough complete!');
        return;
      }
      tourIdx = idx;
      const step = TOUR_STEPS[idx];
      const dock = $('#tour-dock');
      if (dock) {
        dock.hidden = false;
        $('#tour-step-badge').textContent = `GUIDE • ${idx + 1} / ${TOUR_STEPS.length}`;
        $('#tour-step-title').textContent = step.title;
        $('#tour-step-copy').textContent = step.copy;
        syncTourVoiceBtn();
        const fill = $('#tour-bar-fill');
        if (fill) fill.style.width = `${((idx + 1) / TOUR_STEPS.length) * 100}%`;
      }
      if (typeof step.onEnter === 'function') step.onEnter();
      navigateWithTransition(step.id, step.title);
      speakAndAdvance(step, idx);
    }

    window.startPortfolioTour = () => runTourStep(0);

    $('#hero-play-btn')?.addEventListener('click', () => runTourStep(0));
    $('#tour-next-btn')?.addEventListener('click', () => runTourStep(tourIdx + 1));
    $('#tour-stop-btn')?.addEventListener('click', () => stopPortfolioTour(false));
    $('#tour-voice-btn')?.addEventListener('click', () => {
      tourVoiceOn = !tourVoiceOn;
      syncTourVoiceBtn();
      if (!tourVoiceOn) {
        stopVoice();
      } else {
        speakAndAdvance(TOUR_STEPS[tourIdx], tourIdx);
      }
    });
    window.addEventListener('beforeunload', stopVoice);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !$('#tour-dock')?.hidden) stopPortfolioTour(true);
    });
  }

  function applyProfile(profileKey, notify = true) {
    const prof = PROFILES[profileKey] || PROFILES.main;
    state.profile = profileKey;

    const chip = $('#active-profile-chip');
    const label = $('#active-profile-label');
    if (chip) chip.textContent = prof.chip;
    if (label) label.textContent = prof.label;

    $$('.m-prof-btn').forEach(b => b.classList.toggle('active', b.dataset.profile === profileKey));
    $$('.profile-tile').forEach(b => b.classList.toggle('is-selected', b.dataset.profile === profileKey));

    const container = $('#series-sections');
    if (container) {
      prof.order.forEach(id => {
        const sec = $(`#${id}`, container);
        if (sec) container.appendChild(sec);
      });
      const orderedSecs = $$('.series-section', container);
      const totalStr = String(orderedSecs.length).padStart(2, '0');
      orderedSecs.forEach((sec, idx) => {
        const numEl = $('.sec-idx-num', sec);
        if (numEl) numEl.textContent = `[ ${String(idx + 1).padStart(2, '0')} / ${totalStr} ]`;
      });
    }

    buildNavigation(prof.order);
    if (notify) showToast(prof.toast);
  }

  function buildNavigation(order) {
    const desktopNav = $('#desktop-nav');
    const mobileNav = $('#mobile-nav-links');
    if (!desktopNav || !mobileNav) return;

    const items = [{ id: 'hero', label: 'Home' }];
    order.forEach(id => {
      const sec = $(`#${id}`);
      if (sec) items.push({ id, label: sec.dataset.label || id });
    });

    desktopNav.innerHTML = items.map((it, i) =>
      `<a href="#${it.id}" class="nav-link${i === 0 ? ' active' : ''}" data-nav-target="${it.id}">${it.label}</a>`
    ).join('');

    mobileNav.innerHTML = items.map((it, i) =>
      `<a href="#${it.id}" class="${i === 0 ? 'active' : ''}" data-nav-target="${it.id}"><span>${it.label}</span><span>&rsaquo;</span></a>`
    ).join('');

    $$('a', desktopNav).forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        navigateWithTransition(a.dataset.navTarget, a.textContent.trim());
      });
    });

    $$('a', mobileNav).forEach(a => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        closeMobileDrawer();
        navigateWithTransition(a.dataset.navTarget, a.querySelector('span')?.textContent.trim() || a.dataset.navTarget);
      });
    });
  }

  function navigateWithTransition(targetId) {
    const target = targetId ? $(`#${targetId}`) : null;
    if (!target) return;
    const reduceMotion = prefersReducedMotion();
    target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });

    const reveals = $$('[data-reveal]', target);
    if (reduceMotion) {
      reveals.forEach(el => el.classList.add('is-visible'));
      return;
    }

    target.classList.remove('section-focus-enter');
    void target.offsetWidth;
    target.classList.add('section-focus-enter');

    reveals.forEach((el, idx) => {
      el.classList.remove('is-visible');
      el.style.setProperty('--reveal-delay', `${Math.min(idx, 3) * 65}ms`);
    });
    requestAnimationFrame(() => reveals.forEach(el => el.classList.add('is-visible')));
  }

  // ---------------- MOBILE DRAWER ----------------
  function openMobileDrawer() {
    const drawer = $('#mobile-drawer');
    const btn = $('#mobile-menu-btn');
    if (!drawer) return;
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    btn?.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    const drawer = $('#mobile-drawer');
    const btn = $('#mobile-menu-btn');
    if (!drawer) return;
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    btn?.setAttribute('aria-expanded', 'false');
  }

  function initMobileDrawer() {
    $('#mobile-menu-btn')?.addEventListener('click', () => {
      const isOpen = $('#mobile-drawer')?.classList.contains('open');
      if (isOpen) closeMobileDrawer(); else openMobileDrawer();
    });
    $('#mobile-drawer-close')?.addEventListener('click', closeMobileDrawer);
  }

  // ---------------- CONTINUE EXPLORING ----------------
  function renderContinueRail() {
    const rail = $('#continue-rail');
    if (!rail) return;

    rail.innerHTML = EPISODES_RAIL.map(ep => {
      const pct = state.watched.has(ep.id) ? 100 : 18;
      return `
        <a href="#${ep.id}" class="continue-card spotlight-card" data-tone="${ep.tone}" data-ep-id="${ep.id}" data-ep-title="${ep.title}">
          <span class="continue-wm" aria-hidden="true">${ep.wm}</span>
          <div class="continue-top">
            <div>
              <span class="continue-ep">${ep.ep}</span>
              <h3 class="continue-name">${ep.title}</h3>
            </div>
            <span class="continue-play" aria-hidden="true">&#9654;</span>
          </div>
          <div class="continue-sub">${ep.sub}</div>
          <div class="continue-bar"><span style="width:${pct}%"></span></div>
        </a>
      `;
    }).join('');

    $$('.continue-card', rail).forEach(card => {
      card.addEventListener('click', (e) => {
        e.preventDefault();
        navigateWithTransition(card.dataset.epId, card.dataset.epTitle);
      });
    });

    $$('.hero-cta-row a[href^="#"]').forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const id = link.getAttribute('href').slice(1);
        navigateWithTransition(id, 'THE FULL STORY');
      });
    });

    attachSpotlightEffects(rail);
  }

  // ---------------- TOP MOMENTS & CREDENTIALS ----------------
  function renderMomentsAndCerts() {
    const momentsRail = $('#moments-rail');
    if (momentsRail) {
      momentsRail.innerHTML = TOP_MOMENTS.map(m => `
        <article class="moment-card spotlight-card">
          <div class="laurel-badge">
            <span>&#10023;</span>
            <span>${m.kicker}</span>
            <span>&#10023;</span>
          </div>
          <h3 class="moment-title">${m.title}</h3>
          <p class="moment-org">${m.org}</p>
          <p class="moment-desc">${m.desc}</p>
          <button type="button" class="moment-proof-btn" data-cert-id="${m.certId}">View credential &#8599;</button>
        </article>
      `).join('');

      $$('.moment-proof-btn', momentsRail).forEach(btn => {
        btn.addEventListener('click', () => openCertModal(btn.dataset.certId));
      });
      attachSpotlightEffects(momentsRail);
    }

    renderCertsRail();

    $$('#cert-filters .pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('#cert-filters .pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.certCat = btn.dataset.certCat || 'all';
        renderCertsRail();
      });
    });
  }

  function renderCertsRail() {
    const rail = $('#certs-rail');
    if (!rail) return;
    const list = state.certCat === 'all' ? CERTIFICATIONS : CERTIFICATIONS.filter(c => c.cat === state.certCat);
    const label = $('#cert-count-label');
    if (label) label.textContent = state.certCat === 'all' ? '20+' : `${list.length}`;

    rail.innerHTML = list.map(c => `
      <button type="button" class="cert-card spotlight-card animate-swap" data-cert-id="${c.id}">
        <div class="cert-card-top">
          <span class="cert-issuer">${c.issuer}</span>
          <span>&#8599;</span>
        </div>
        <div class="cert-name">${c.name}</div>
        <div class="cert-date">${c.date}</div>
        ${c.pdf ? '<span class="cert-preview-hint">&#128196; Preview Certificate &#8599;</span>' : ''}
      </button>
    `).join('');

    $$('.cert-card', rail).forEach(card => {
      card.addEventListener('click', () => openCertModal(card.dataset.certId));
    });
    attachSpotlightEffects(rail);
  }

  // ---------------- SKILL UNIVERSE ----------------
  function renderSkillUniverse() {
    const catsEl = $('#skill-cats');
    if (!catsEl) return;

    catsEl.innerHTML = SKILL_CATEGORIES.map(c => `
      <button type="button" class="skill-cat-btn${c.id === state.skillCat ? ' active' : ''}" data-skill-cat="${c.id}" role="tab" aria-selected="${c.id === state.skillCat}">
        <span class="skill-cat-name">${c.name}</span>
        <span class="skill-cat-meta">${c.meta}</span>
      </button>
    `).join('');

    $$('.skill-cat-btn', catsEl).forEach(btn => {
      btn.addEventListener('click', () => {
        state.skillCat = btn.dataset.skillCat;
        renderSkillUniverse();
      });
    });

    renderSkillStage();
  }

  function renderSkillStage() {
    const cat = SKILL_CATEGORIES.find(c => c.id === state.skillCat) || SKILL_CATEGORIES[0];
    const titleEl = $('#skill-stage-title');
    const gridEl = $('#skill-cards-grid');
    const xrefEl = $('#skill-xref-text');
    if (!titleEl || !gridEl) return;

    titleEl.textContent = cat.sub;
    gridEl.innerHTML = cat.skills.map((s, idx) => `
      <button type="button" class="skill-tile spotlight-card animate-swap${idx === 0 ? ' selected' : ''}" style="animation-delay:${idx * 40}ms" data-xref="${s.xref.replace(/"/g, '&quot;')}">
        <span class="skill-mono">${s.mono}</span>
        <div class="skill-tile-foot">
          <span class="skill-name">${s.name}</span>
          ${s.primary ? '<span class="primary-pill">PRIMARY</span>' : ''}
        </div>
      </button>
    `).join('');

    if (xrefEl && cat.skills[0]) {
      xrefEl.textContent = `${cat.skills[0].name} — ${cat.skills[0].xref}`;
    }

    $$('.skill-tile', gridEl).forEach((tile, idx) => {
      const updateXref = () => {
        $$('.skill-tile', gridEl).forEach(t => t.classList.remove('selected'));
        tile.classList.add('selected');
        const name = $('.skill-name', tile)?.textContent || '';
        if (xrefEl) {
          xrefEl.textContent = `${name} — ${tile.dataset.xref}`;
          const xrefWrap = xrefEl.closest('.skill-xref');
          if (xrefWrap) {
            xrefWrap.classList.remove('xref-flash');
            void xrefWrap.offsetWidth;
            xrefWrap.classList.add('xref-flash');
          }
        }
      };
      tile.addEventListener('mouseenter', updateXref);
      tile.addEventListener('click', () => {
        updateXref();
        openSkillModal(cat, cat.skills[idx]);
      });
    });
    attachSpotlightEffects(gridEl);
  }

  // ---------------- ORIGINALS (SIDE-IMAGE SPOTLIGHT + AUTO-SCROLL + EDITORIAL GRID) ----------------
  let originalsAutoTimer = null;
  let originalsHoverPaused = false;
  let activeSpotlightAdvance = null;

  function syncOriginalsAutoUI() {
    const autoBtn = $('#toggle-originals-auto');
    const tabsEl = $('#originals-spotlight .spotlight-tabs');
    const isSpotlight = state.originalsMode === 'spotlight';
    if (autoBtn) {
      autoBtn.hidden = !isSpotlight;
      autoBtn.setAttribute('aria-pressed', String(state.originalsAuto));
      autoBtn.innerHTML = state.originalsAuto ? '&#10074;&#10074; Auto' : '&#9654; Auto';
    }
    if (tabsEl) {
      tabsEl.classList.toggle('is-auto-off', !state.originalsAuto);
      tabsEl.classList.toggle('is-paused', !state.originalsAuto || originalsHoverPaused);
    }
  }

  function restartOriginalsAutoTimer() {
    clearInterval(originalsAutoTimer);
    originalsAutoTimer = null;
    if (!state.originalsAuto || state.originalsMode !== 'spotlight' || prefersReducedMotion()) return;
    originalsAutoTimer = setInterval(() => {
      const origSec = $('#originals');
      const modalOpen = Boolean($('.modal-backdrop:not([hidden])'));
      if (!origSec || modalOpen || originalsHoverPaused || !state.originalsAuto || state.originalsMode !== 'spotlight') return;
      const rect = origSec.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * 0.88 && rect.bottom > window.innerHeight * 0.12;
      if (!visible) return;
      if (typeof activeSpotlightAdvance === 'function') activeSpotlightAdvance();
    }, 4500);
  }

  function renderSpotlightDetailHTML(p) {
    return `
      <div>
        <div class="spotlight-detail-head">
          <span class="orig-cat">${p.catLabel}</span>
          <span class="orig-year">${p.year}</span>
        </div>
        <h3 class="spotlight-detail-title">${p.title}</h3>
        <p class="spotlight-detail-summary">${p.summary}</p>
        ${p.highlights?.length ? `
          <ul class="spotlight-highlights">
            ${p.highlights.map(h => `<li>${h}</li>`).join('')}
          </ul>` : ''}
      </div>
      <div class="spotlight-detail-foot">
        <div class="orig-stack">
          ${p.stack.map(st => `<span>${st}</span>`).join('')}
        </div>
        <div class="spotlight-actions-row">
          <div class="orig-actions">
            <button type="button" class="orig-btn-main" data-open-proj="${p.id}">&#9654; Episode Details</button>
            ${p.live ? `<a class="orig-btn-link" href="${p.live}" target="_blank" rel="noopener noreferrer">Live &#8599;</a>` : ''}
            ${p.github ? `<a class="orig-btn-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>` : ''}
          </div>
          <div class="spotlight-step-nav" aria-label="Switch project">
            <button type="button" class="spotlight-step-btn" data-spot-step="-1" aria-label="Previous project">&#8249;</button>
            <button type="button" class="spotlight-step-btn" data-spot-step="1" aria-label="Next project">&#8250;</button>
          </div>
        </div>
      </div>
    `;
  }

  function renderOriginals() {
    const spotlightEl = $('#originals-spotlight');
    const carouselWrap = $('#originals-carousel-wrap');
    const scrubTrack = $('#originals-scrub-track');
    const rail = $('#originals-rail');
    const toggleBtn = $('#toggle-originals-view');
    if (!rail) return;

    const list = state.projCat === 'all' ? ORIGINALS : ORIGINALS.filter(p => p.cat === state.projCat);
    if (!list.length) return;
    if (state.spotlightIdx >= list.length) state.spotlightIdx = 0;

    const isSpotlight = state.originalsMode === 'spotlight' && Boolean(spotlightEl);
    if (spotlightEl) spotlightEl.hidden = !isSpotlight;
    if (carouselWrap) carouselWrap.hidden = isSpotlight;
    if (scrubTrack) scrubTrack.hidden = isSpotlight;
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', String(!isSpotlight));
      toggleBtn.textContent = isSpotlight ? 'Grid View' : 'Spotlight View';
    }

    if (isSpotlight && spotlightEl) {
      const activeIdx = state.spotlightIdx;
      const cur = list[activeIdx];
      const totalStr = String(list.length).padStart(2, '0');

      spotlightEl.innerHTML = `
        <div class="spotlight-tabs" role="tablist" aria-label="Select flagship project">
          ${list.map((p, i) => `
            <button type="button" class="spotlight-tab${i === activeIdx ? ' active' : ''}" role="tab" aria-selected="${i === activeIdx}" data-spot-idx="${i}">
              <span class="s-dot" aria-hidden="true"></span>
              <span class="s-num">${String(i + 1).padStart(2, '0')}.</span>
              <span class="s-name">${p.title}</span>
            </button>
          `).join('')}
        </div>

        <div class="spotlight-split-stage">
          <div class="spotlight-detail spotlight-card" id="spotlight-detail-panel">
            <span class="s-corner tl" aria-hidden="true"></span>
            <span class="s-corner tr" aria-hidden="true"></span>
            <span class="s-corner bl" aria-hidden="true"></span>
            <span class="s-corner br" aria-hidden="true"></span>
            <div id="spotlight-detail-content">${renderSpotlightDetailHTML(cur)}</div>
          </div>

          <div class="spotlight-stage-frame" id="spot-stage-frame" role="button" tabindex="0" aria-label="Inspect ${cur.title} details">
            ${list.map((p, i) => `
              <img src="${p.image}" alt="${p.title} preview" class="spotlight-stage-img${i === activeIdx ? ' is-active' : ''}" data-spot-img="${i}" decoding="async">
            `).join('')}
            <div class="spotlight-stage-scrim" aria-hidden="true"></div>
            <div class="spotlight-stage-meta">
              <span class="spotlight-stage-pill" id="spot-stage-counter"><strong>${String(activeIdx + 1).padStart(2, '0')}</strong> / ${totalStr}</span>
              <span class="spotlight-stage-pill" id="spot-stage-year">${cur.year}</span>
            </div>
            <span class="spotlight-stage-inspect">Inspect Build &#8599;</span>
          </div>
        </div>
      `;

      const stageFrame = $('#spot-stage-frame', spotlightEl);
      const tabsWrap = $('.spotlight-tabs', spotlightEl);
      const openActiveProject = () => {
        const proj = list[state.spotlightIdx];
        if (proj) openProjectModal(proj.id);
      };
      stageFrame?.addEventListener('click', openActiveProject);
      stageFrame?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openActiveProject();
        }
      });

      const selectSpotlight = (idx, fromAuto = false) => {
        const nextIdx = ((idx % list.length) + list.length) % list.length;
        if (nextIdx === state.spotlightIdx) return;
        state.spotlightIdx = nextIdx;
        const proj = list[nextIdx];

        $$('.spotlight-stage-img', spotlightEl).forEach((img, i) => {
          img.classList.toggle('is-active', i === nextIdx);
        });
        const allTabs = $$('.spotlight-tab', spotlightEl);
        allTabs.forEach((tab, i) => {
          const on = i === nextIdx;
          tab.classList.remove('active');
          if (on) {
            void tab.offsetWidth;
            tab.classList.add('active');
          }
          tab.setAttribute('aria-selected', String(on));
        });

        // Smoothly keep active tab visible inside horizontal mobile tab strip without scrolling the page vertically
        const activeTab = allTabs[nextIdx];
        if (tabsWrap && activeTab && tabsWrap.scrollWidth > tabsWrap.clientWidth) {
          const targetLeft = activeTab.offsetLeft - (tabsWrap.clientWidth - activeTab.offsetWidth) * 0.5;
          tabsWrap.scrollTo({ left: Math.max(0, targetLeft), behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
        }

        const counter = $('#spot-stage-counter', spotlightEl);
        const yearEl = $('#spot-stage-year', spotlightEl);
        if (counter) counter.innerHTML = `<strong>${String(nextIdx + 1).padStart(2, '0')}</strong> / ${totalStr}`;
        if (yearEl) yearEl.textContent = proj.year;
        stageFrame?.setAttribute('aria-label', `Inspect ${proj.title} details`);

        const detailContent = $('#spotlight-detail-content', spotlightEl);
        if (detailContent) {
          detailContent.classList.remove('animate-swap');
          void detailContent.offsetWidth;
          detailContent.innerHTML = renderSpotlightDetailHTML(proj);
          detailContent.classList.add('animate-swap');
          bindDetailActions();
        }
        if (!fromAuto) restartOriginalsAutoTimer();
      };

      activeSpotlightAdvance = () => selectSpotlight(state.spotlightIdx + 1, true);

      const bindDetailActions = () => {
        const root = $('#spotlight-detail-content', spotlightEl);
        if (!root) return;
        const openBtn = $('[data-open-proj]', root);
        openBtn?.addEventListener('click', () => openProjectModal(openBtn.dataset.openProj));
        $$('[data-spot-step]', root).forEach(btn => {
          btn.addEventListener('click', () => selectSpotlight(state.spotlightIdx + Number(btn.dataset.spotStep)));
        });
      };
      bindDetailActions();

      const tabs = $$('.spotlight-tab', spotlightEl);
      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => selectSpotlight(i));
        tab.addEventListener('keydown', (e) => {
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            const next = (i + 1) % list.length;
            selectSpotlight(next);
            tabs[next]?.focus();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            const prev = (i - 1 + list.length) % list.length;
            selectSpotlight(prev);
            tabs[prev]?.focus();
          }
        });
      });

      syncOriginalsAutoUI();
      restartOriginalsAutoTimer();
      attachSpotlightEffects(spotlightEl);
      return;
    }

    activeSpotlightAdvance = null;
    clearInterval(originalsAutoTimer);
    originalsAutoTimer = null;
    syncOriginalsAutoUI();

    rail.classList.add('grid-mode');

    rail.innerHTML = list.map((p, idx) => `
      <article class="original-card spotlight-card tilt-card animate-swap" style="animation-delay:${idx * 65}ms" data-theme="${p.theme}">
        ${svgIcon(p.wm)}
        <div class="original-top">
          <span class="orig-badge"><span class="t-badge sm">AT</span> FEATURED</span>
          <span class="orig-year">${p.year}</span>
        </div>
        ${p.image ? `
        <div class="original-thumb" data-open-proj="${p.id}" role="button" tabindex="0" aria-label="Inspect ${p.title} UI preview">
          <img src="${p.image}" alt="${p.title} preview" decoding="async">
          <span class="orig-thumb-badge">Inspect Build &#8599;</span>
        </div>` : ''}
        <span class="orig-cat">${p.catLabel}</span>
        <h3 class="orig-title">${p.title}</h3>
        <p class="orig-desc">${p.summary}</p>
        <div class="orig-stack">
          ${p.stack.map(st => `<span>${st}</span>`).join('')}
        </div>
        <div class="orig-actions">
          <button type="button" class="orig-btn-main" data-open-proj="${p.id}">&#9654; Episode Details</button>
          ${p.live ? `<a class="orig-btn-link" href="${p.live}" target="_blank" rel="noopener noreferrer">Live &#8599;</a>` : ''}
          ${p.github ? `<a class="orig-btn-link" href="${p.github}" target="_blank" rel="noopener noreferrer">GitHub &#8599;</a>` : ''}
        </div>
      </article>
    `).join('');

    $$('[data-open-proj]', rail).forEach(btn => {
      btn.addEventListener('click', () => openProjectModal(btn.dataset.openProj));
      if (btn.classList.contains('original-thumb')) {
        btn.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openProjectModal(btn.dataset.openProj);
          }
        });
      }
    });

    attachSpotlightEffects(rail);
    attachTiltEffects(rail);
    updateOriginalsScrub();
  }

  function initOriginalsControls() {
    $$('#project-filters .pill-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        $$('#project-filters .pill-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.projCat = btn.dataset.projCat || 'all';
        state.spotlightIdx = 0;
        renderOriginals();
      });
    });

    const autoBtn = $('#toggle-originals-auto');
    if (autoBtn) {
      autoBtn.addEventListener('click', () => {
        state.originalsAuto = !state.originalsAuto;
        syncOriginalsAutoUI();
        if (state.originalsAuto) {
          restartOriginalsAutoTimer();
          showToast('Originals auto-scroll resumed');
        } else {
          clearInterval(originalsAutoTimer);
          originalsAutoTimer = null;
          showToast('Originals auto-scroll paused');
        }
      });
    }

    const spotlightEl = $('#originals-spotlight');
    if (spotlightEl) {
      const pauseHover = () => {
        originalsHoverPaused = true;
        syncOriginalsAutoUI();
      };
      const resumeHover = () => {
        originalsHoverPaused = false;
        syncOriginalsAutoUI();
      };
      spotlightEl.addEventListener('mouseenter', pauseHover);
      spotlightEl.addEventListener('mouseleave', resumeHover);
      spotlightEl.addEventListener('focusin', pauseHover);
      spotlightEl.addEventListener('focusout', resumeHover);
    }

    const toggleBtn = $('#toggle-originals-view');
    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        state.originalsMode = state.originalsMode === 'spotlight' ? 'grid' : 'spotlight';
        renderOriginals();
      });
    }

    $('#originals-rail')?.addEventListener('scroll', updateOriginalsScrub, { passive: true });
  }

  function updateOriginalsScrub() {
    const rail = $('#originals-rail');
    const fill = $('#originals-scrub');
    if (!rail || !fill) return;
    if (state.originalsMode === 'grid' || rail.scrollWidth <= rail.clientWidth) {
      fill.style.width = '100%';
      return;
    }
    const maxScroll = rail.scrollWidth - rail.clientWidth;
    const pct = 22 + (rail.scrollLeft / maxScroll) * 78;
    fill.style.width = `${Math.min(100, pct)}%`;
  }

  // ---------------- JOURNEY (5 SEASONS + AUTO-CHANGE) ----------------
  let journeyAutoTimer = null;
  let journeyResumeTimer = null;

  function renderJourney() {
    const tabsEl = $('#season-tabs');
    if (!tabsEl) return;

    tabsEl.innerHTML = SEASONS.map((s, idx) => `
      <button type="button" class="season-tab${idx === state.seasonIdx ? ' active' : ''}" data-season-idx="${idx}" role="tab" aria-selected="${idx === state.seasonIdx}">
        <span class="season-tab-code">SEASON ${s.code.slice(1)}</span>
        <span class="season-tab-label">${s.short}</span>
      </button>
    `).join('');

    $$('.season-tab', tabsEl).forEach(btn => {
      btn.addEventListener('click', () => {
        state.seasonIdx = Number(btn.dataset.seasonIdx);
        tabsEl.classList.add('is-paused');
        clearTimeout(journeyResumeTimer);
        journeyResumeTimer = setTimeout(() => {
          tabsEl.classList.remove('is-paused');
        }, 3500);
        renderJourney();
        restartJourneyTimer();
      });
    });

    const cur = SEASONS[state.seasonIdx] || SEASONS[0];
    $('#season-code').textContent = cur.code;
    $('#season-title').textContent = cur.title;
    $('#season-meta').textContent = cur.meta;
    $('#season-intro').textContent = cur.intro;

    const epGrid = $('#season-episodes');
    epGrid.innerHTML = cur.episodes.map((ep, i) => `
      <article class="episode-card spotlight-card animate-swap" style="animation-delay:${i * 60}ms" data-tone="${ep.tone}" data-ep-idx="${i}" data-clickable="1" tabindex="0" role="button">
        <div class="episode-banner">
          <span class="ep-kicker">${ep.code}</span>
          <h4 class="ep-title">${ep.title}</h4>
          <span class="ep-wm" aria-hidden="true">${ep.wm}</span>
        </div>
        <div class="episode-body">
          <span class="ep-year">${ep.year}</span>
          <p class="ep-desc">${ep.desc}</p>
          <div class="chip-row">
            ${ep.tags.map(t => `<span class="chip">${t}</span>`).join('')}
          </div>
          <span class="cert-preview-hint">Inspect Episode &amp; Proof &#8599;</span>
        </div>
      </article>
    `).join('');

    $$('.episode-card', epGrid).forEach(card => {
      const openEp = () => {
        const ep = cur.episodes[Number(card.dataset.epIdx)];
        if (ep) openEpisodeModal(cur, ep);
      };
      card.addEventListener('click', openEp);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openEp(); }
      });
    });
    attachSpotlightEffects(epGrid);
  }

  function restartJourneyTimer() {
    clearInterval(journeyAutoTimer);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    journeyAutoTimer = setInterval(() => {
      const journeySec = $('#journey');
      const modalOpen = Boolean($('.modal-backdrop:not([hidden])'));
      const tabsEl = $('#season-tabs');
      if (!journeySec || modalOpen || tabsEl?.classList.contains('is-paused')) return;
      const rect = journeySec.getBoundingClientRect();
      const visible = rect.top < window.innerHeight * 0.85 && rect.bottom > window.innerHeight * 0.15;
      if (!visible) return;
      state.seasonIdx = (state.seasonIdx + 1) % SEASONS.length;
      renderJourney();
    }, 5000);
  }

  function initJourneyAutoChange() {
    const journeySec = $('#journey');
    const tabsEl = $('#season-tabs');
    if (!journeySec || !tabsEl) return;

    const pause = () => tabsEl.classList.add('is-paused');
    const resume = () => tabsEl.classList.remove('is-paused');

    journeySec.addEventListener('mouseenter', pause);
    journeySec.addEventListener('mouseleave', resume);
    journeySec.addEventListener('focusin', pause);
    journeySec.addEventListener('focusout', resume);
    restartJourneyTimer();
  }

  // ---------------- TOP PICKS ----------------
  function renderTop10() {
    const rail = $('#top10-rail');
    if (!rail) return;

    rail.innerHTML = TOP_PICKS.map(item => `
      <div class="top10-item">
        <span class="top10-num" aria-hidden="true">${item.rank}</span>
        <button type="button" class="top10-card spotlight-card tilt-card" data-tone="${item.tone}" data-top-idx="${item.rank - 1}">
          <div>
            <span class="top10-kicker">${item.kicker}</span>
            <h3 class="top10-title">${item.title}</h3>
          </div>
          <p class="top10-note">${item.note}</p>
        </button>
      </div>
    `).join('');

    $$('.top10-card', rail).forEach(btn => {
      btn.addEventListener('click', () => {
        const pick = TOP_PICKS[Number(btn.dataset.topIdx)];
        if (!pick) return;
        if (pick.action.type === 'cert') openCertModal(pick.action.id);
        else openProjectModal(pick.action.id);
      });
    });
    attachSpotlightEffects(rail);
    attachTiltEffects(rail);
  }

  // ---------------- 21st.dev SPOTLIGHT & 3D TILT FX ----------------
  function attachSpotlightEffects(root = document) {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    $$('.spotlight-card', root).forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
        card.style.setProperty('--my', `${e.clientY - rect.top}px`);
      });
    });
  }

  function attachTiltEffects(root = document) {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    $$('.tilt-card', root).forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty('--rx', `${(-y * 5).toFixed(2)}deg`);
        card.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
      });
      card.addEventListener('pointerleave', () => {
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  function attachMagneticButtons(root = document) {
    if (prefersReducedMotion() || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    $$('.magnetic-btn', root).forEach(btn => {
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 6;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 4;
        btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
        btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      });
    });
  }

  function initNumberTickers() {
    const tickers = $$('[data-ticker]');
    if (!tickers.length) return;
    const animateTicker = (el) => {
      if (el.dataset.ticked === '1') return;
      el.dataset.ticked = '1';
      const target = parseFloat(el.dataset.ticker || '0');
      const decimals = Number(el.dataset.decimals || '0');
      const suffix = el.dataset.suffix || '';
      if (prefersReducedMotion()) {
        el.textContent = target.toFixed(decimals) + suffix;
        return;
      }
      const duration = 900;
      const start = performance.now();
      const step = (now) => {
        const raw = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - raw, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (raw < 1) requestAnimationFrame(step);
        else el.textContent = target.toFixed(decimals) + suffix;
      };
      requestAnimationFrame(step);
    };

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          animateTicker(entry.target);
          obs.unobserve(entry.target);
        });
      }, { threshold: 0.25 });
      tickers.forEach(el => obs.observe(el));
    } else {
      tickers.forEach(animateTicker);
    }
  }

  function initPilotGallery() {
    const gallery = $('#pilot-gallery');
    if (!gallery) return;
    const dots = $$('.pilot-frame-dot', gallery);
    const slides = $$('.pilot-slide', gallery);
    const codeEl = $('#pilot-frame-code');
    const stageTrigger = $('#pilot-photo-trigger');
    if (!dots.length || !slides.length) return;

    let activeIdx = 0;
    let paused = false;
    let autoTimer = null;

    const setFrame = (idx) => {
      activeIdx = ((idx % slides.length) + slides.length) % slides.length;
      dots.forEach((d, i) => {
        const on = i === activeIdx;
        d.classList.toggle('active', on);
        d.setAttribute('aria-selected', String(on));
      });
      slides.forEach((s, i) => s.classList.toggle('is-active', i === activeIdx));
      if (codeEl) codeEl.textContent = `S01•E0${activeIdx + 1}`;
    };

    dots.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        paused = true;
        setFrame(Number(btn.dataset.frame || 0));
      });
    });

    stageTrigger?.addEventListener('click', () => {
      const activeSlide = slides[activeIdx];
      openPhotoModal(activeSlide?.getAttribute('src') || 'assets/images/mypic.webp', activeSlide?.getAttribute('alt') || 'Adabala Venkata Thrinadh');
    });
    stageTrigger?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const activeSlide = slides[activeIdx];
        openPhotoModal(activeSlide?.getAttribute('src') || 'assets/images/mypic.webp', activeSlide?.getAttribute('alt') || 'Adabala Venkata Thrinadh');
      }
    });

    gallery.addEventListener('mouseenter', () => { paused = true; });
    gallery.addEventListener('mouseleave', () => { paused = false; });

    if (!prefersReducedMotion()) {
      autoTimer = setInterval(() => {
        if (paused || Boolean($('.modal-backdrop:not([hidden])'))) return;
        const r = gallery.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.9 && r.bottom > window.innerHeight * 0.1) {
          setFrame(activeIdx + 1);
        }
      }, 4200);
    }
    void autoTimer;
  }

  // ---------------- LIVE VISITOR COUNTER ----------------
  async function initVisitorCounter() {
    const els = [$('#nav-visitor-count'), $('#footer-visitor-count')].filter(Boolean);
    if (!els.length) return;

    const alreadyCounted = sessionStorage.getItem('avt_visit_counted') === '1';
    let localCount = Number(localStorage.getItem('avt_visit_count') || '0');
    if (!alreadyCounted) {
      localCount = Math.max(1, localCount + 1);
      localStorage.setItem('avt_visit_count', String(localCount));
      sessionStorage.setItem('avt_visit_counted', '1');
    } else if (localCount < 1) {
      localCount = 1;
      localStorage.setItem('avt_visit_count', '1');
    }

    const renderCount = (targetVal) => {
      const target = Math.max(1, Number(targetVal) || 1);
      const formatted = target.toLocaleString();
      els.forEach(el => {
        el.textContent = formatted;
      });
    };

    renderCount(localCount);

    const host = window.location.hostname;
    if (!host || host === '127.0.0.1' || host === 'localhost') return;

    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 2500);
      const endpoint = alreadyCounted
        ? 'https://api.counterapi.dev/v1/bannu-xyz-thrinadh/visits'
        : 'https://api.counterapi.dev/v1/bannu-xyz-thrinadh/visits/up';
      const res = await fetch(endpoint, { signal: ctrl.signal });
      clearTimeout(timer);
      if (res.ok) {
        const data = await res.json();
        if (typeof data.count === 'number' && data.count > 0) {
          localStorage.setItem('avt_visit_count', String(data.count));
          renderCount(data.count);
        }
      }
    } catch {
      // Silently preserve local session count when offline
    }
  }

  // ---------------- HORIZONTAL RAIL ARROWS ----------------
  function initRailArrows() {
    $$('[data-rail-prev]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rail = $(`#${btn.dataset.railPrev}`);
        if (rail) rail.scrollBy({ left: -Math.max(280, rail.clientWidth * 0.72), behavior: 'smooth' });
      });
    });
    $$('[data-rail-next]').forEach(btn => {
      btn.addEventListener('click', () => {
        const rail = $(`#${btn.dataset.railNext}`);
        if (rail) rail.scrollBy({ left: Math.max(280, rail.clientWidth * 0.72), behavior: 'smooth' });
      });
    });
  }

  // ---------------- MODALS ----------------
  const modalBackdrop = $('#modal-backdrop');
  const modalBody = $('#modal-body');

  function openModal(html) {
    if (!modalBackdrop || !modalBody) return;
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    if (!modalBackdrop) return;
    modalBackdrop.hidden = true;
    document.body.classList.remove('modal-open');
    if (modalBody) modalBody.innerHTML = '';
  }

  function openProjectModal(id) {
    const p = ORIGINALS.find(x => x.id === id);
    if (!p) return;

    openModal(`
      <span class="eyebrow-crimson">${p.catLabel} &bull; ${p.year}</span>
      <h2 id="modal-title" class="display-heading" style="margin-top:6px;">${p.title}</h2>
      <p style="color:var(--text-soft); margin-top:10px;">${p.summary}</p>
      ${p.image ? `<img src="${p.image}" alt="${p.title} preview" class="modal-preview-img">` : ''}
      <div style="margin:14px 0;">
        <span class="meta-k">ARCHITECTURE &amp; HIGHLIGHTS</span>
        <ul class="sp-bullets" style="margin-top:8px;">
          ${p.highlights.map(h => `<li>${h}</li>`).join('')}
        </ul>
      </div>
      <div class="chip-row" style="margin:16px 0;">
        ${p.stack.map(s => `<span class="chip">${s}</span>`).join('')}
      </div>
      <div class="hero-cta-row" style="margin-top:18px;">
        ${p.live ? `<a class="btn-crimson" href="${p.live}" target="_blank" rel="noopener noreferrer">Open Live Deployment &#8599;</a>` : ''}
        ${p.github ? `<a class="btn-glass" href="${p.github}" target="_blank" rel="noopener noreferrer">View GitHub Source &#8599;</a>` : ''}
      </div>
    `);
  }

  function openCertModal(id) {
    const c = CERTIFICATIONS.find(x => x.id === id);
    if (!c) return;
    const previewImg = c.pdf ? c.pdf.replace(/\.pdf$/i, '.webp') : '';
    openModal(`
      <span class="eyebrow-crimson">${c.issuer} &bull; ${c.date}</span>
      <h2 id="modal-title" class="display-heading" style="margin-top:6px;">${c.name}</h2>
      <p style="color:var(--text-soft); margin-top:10px;">${c.details}</p>
      ${c.credentialId ? `<p style="font-family:var(--font-mono); font-size:0.8rem; color:var(--gold); margin-top:8px;">Credential / Roll ID: ${c.credentialId}</p>` : ''}
      <div class="hero-cta-row" style="margin-top:14px;">
        ${c.pdf ? `<a class="btn-crimson" href="${c.pdf}" target="_blank" rel="noopener noreferrer">Open Original PDF &#8599;</a>` : ''}
        ${c.pdf ? `<a class="btn-glass" href="${c.pdf}" download>&#8595; Download PDF</a>` : ''}
        ${c.verifyUrl ? `<a class="btn-glass" href="${c.verifyUrl}" target="_blank" rel="noopener noreferrer">Verify Online &#8599;</a>` : ''}
        <button type="button" class="btn-glass" onclick="document.getElementById('modal-close-btn').click()">Close</button>
      </div>
      ${previewImg ? `<img class="modal-cert-img" src="${previewImg}" alt="${c.name} Certificate Preview" loading="lazy">` : ''}
    `);
  }

  function openSkillModal(cat, skill) {
    if (!cat || !skill) return;
    openModal(`
      <span class="eyebrow-crimson">SKILL DETAILS &bull; ${cat.name}</span>
      <h2 id="modal-title" class="display-heading" style="margin-top:6px;">${skill.name}</h2>
      <p style="color:var(--text-soft); margin-top:12px;">Applied directly across verified builds and certifications:</p>
      <div style="margin-top:14px; padding:14px; border-radius:12px; border:1px solid var(--border); background:var(--bg-card); font-size:0.9rem; color:var(--text);">
        ${skill.xref}
      </div>
      <div class="hero-cta-row" style="margin-top:18px;">
        <button type="button" class="btn-crimson" id="skill-jump-proj">Explore Originals &#8599;</button>
        <button type="button" class="btn-glass" id="skill-jump-certs">Preview Certificates &#8599;</button>
      </div>
    `);
    $('#skill-jump-proj')?.addEventListener('click', () => {
      closeModal();
      navigateWithTransition('originals');
    });
    $('#skill-jump-certs')?.addEventListener('click', () => {
      closeModal();
      navigateWithTransition('moments');
    });
  }

  function openEpisodeModal(season, ep) {
    if (!ep) return;
    openModal(`
      <span class="eyebrow-crimson">${season.title} &bull; ${ep.code}</span>
      <h2 id="modal-title" class="display-heading" style="margin-top:6px;">${ep.title}</h2>
      <p style="font-family:var(--font-mono); font-size:0.78rem; color:var(--accent); margin-top:6px;">${ep.year}</p>
      <p style="color:var(--text-soft); margin-top:12px;">${ep.desc}</p>
      <div class="chip-row" style="margin:16px 0;">
        ${ep.tags.map(t => `<span class="chip">${t}</span>`).join('')}
      </div>
      <div class="hero-cta-row" style="margin-top:18px;">
        ${ep.action ? `<button type="button" class="btn-crimson" id="ep-open-proof">Open ${ep.action.type === 'cert' ? 'Certificate Preview' : 'Project Details'} &#8599;</button>` : ''}
        <button type="button" class="btn-glass" onclick="document.getElementById('modal-close-btn').click()">Close</button>
      </div>
    `);
    $('#ep-open-proof')?.addEventListener('click', () => {
      if (!ep.action) return;
      if (ep.action.type === 'cert') openCertModal(ep.action.id);
      else openProjectModal(ep.action.id);
    });
  }

  function openResumeModal() {
    openModal(`
      <span class="eyebrow-crimson">OFFICIAL CURRICULUM VITAE</span>
      <h2 id="modal-title" class="display-heading" style="margin-top:6px;">ADABALA VENKATA THRINADH &mdash; RESUME</h2>
      <div class="hero-cta-row" style="margin-top:10px;">
        <a class="btn-crimson" href="assets/docs/Adabala%20Venkata%20Thrinadh_Resume.pdf" download="Adabala_Venkata_Thrinadh_Resume.pdf">&#8595; Download PDF</a>
        <a class="btn-glass" href="assets/docs/Adabala%20Venkata%20Thrinadh_Resume.pdf" target="_blank" rel="noopener noreferrer">Open in New Tab &#8599;</a>
      </div>
      <iframe class="modal-pdf-frame" src="assets/docs/Adabala%20Venkata%20Thrinadh_Resume.pdf" title="Adabala Venkata Thrinadh Resume PDF"></iframe>
    `);
  }

  function openContactModal() {
    openModal(`
      <span class="eyebrow-crimson">START THE NEXT EPISODE</span>
      <h2 id="modal-title" class="display-heading" style="margin-top:6px;">LET'S BUILD TOGETHER</h2>
      <p style="color:var(--text-soft); margin-top:8px;">Open to Software Engineering, Full-Stack, Quantum &amp; AI collaborations.</p>

      <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-top:12px; padding:12px; border-radius:12px; border:1px solid var(--border); background:var(--bg-card);">
        <span style="font-family:var(--font-mono); font-size:0.84rem;">thrinadh2005@gmail.com</span>
        <button type="button" id="copy-email-btn" class="btn-glass-sm">Copy Email</button>
        <a href="https://wa.me/919663355000" target="_blank" rel="noopener noreferrer" class="btn-glass-sm">WhatsApp &#8599;</a>
      </div>

      <form id="modal-contact-form" class="contact-form">
        <input type="text" id="c-name" placeholder="Your Name" required>
        <input type="email" id="c-email" placeholder="Your Email" required>
        <textarea id="c-msg" rows="4" placeholder="Tell me about your role, project, or idea..." required></textarea>
        <button type="submit" class="btn-crimson w-full">Send via Email Client &#8599;</button>
      </form>
    `);

    $('#copy-email-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('thrinadh2005@gmail.com');
        showToast('Copied thrinadh2005@gmail.com to clipboard');
      } catch {
        showToast('Email: thrinadh2005@gmail.com');
      }
    });

    $('#modal-contact-form')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = $('#c-name').value.trim();
      const email = $('#c-email').value.trim();
      const msg = $('#c-msg').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${msg}`);
      window.location.href = `mailto:thrinadh2005@gmail.com?subject=${subject}&body=${body}`;
      showToast('Opening your email client with your message...');
      closeModal();
    });
  }

  function openPhotoModal(src = 'assets/images/mypic.webp', caption = 'ADABALA VENKATA THRINADH') {
    const cleanSrc = typeof src === 'string' ? src : 'assets/images/mypic.webp';
    const cleanCaption = typeof caption === 'string' ? caption : 'ADABALA VENKATA THRINADH';
    openModal(`
      <span class="eyebrow-crimson">STARRING</span>
      <h2 id="modal-title" class="display-heading" style="margin-top:6px;">${cleanCaption.toUpperCase()}</h2>
      <img src="${cleanSrc}" alt="${cleanCaption}" style="width:100%; max-height:70dvh; object-fit:contain; border-radius:14px; margin-top:12px;">
    `);
  }

  function initModals() {
    $('#modal-close-btn')?.addEventListener('click', closeModal);
    modalBackdrop?.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    $$('[data-open-resume]').forEach(b => b.addEventListener('click', () => {
      closeMobileDrawer();
      openResumeModal();
    }));
    $$('[data-open-contact], #open-contact-nav').forEach(b => b.addEventListener('click', () => {
      closeMobileDrawer();
      openContactModal();
    }));
    $$('[data-open-proj]').forEach(b => b.addEventListener('click', () => openProjectModal(b.dataset.openProj)));
    $$('[data-open-cert]').forEach(b => b.addEventListener('click', () => openCertModal(b.dataset.openCert)));
    $('#hero-photo-trigger')?.addEventListener('click', () => openPhotoModal('assets/images/mypic.webp', 'Adabala Venkata Thrinadh'));
  }

  // ---------------- SEARCH / COMMAND PALETTE ----------------
  function initSearch() {
    const overlay = $('#search-overlay');
    const input = $('#search-input');
    const results = $('#search-results');
    if (!overlay || !input || !results) return;

    const index = [
      ...ORIGINALS.map(p => ({ label: p.title, group: 'Original', run: () => openProjectModal(p.id) })),
      ...CERTIFICATIONS.map(c => ({ label: `${c.issuer} — ${c.name}`, group: 'Credential', run: () => openCertModal(c.id) })),
      { label: 'View PDF Resume', group: 'Action', run: openResumeModal },
      { label: 'Let\'s Build / Contact Thrinadh', group: 'Action', run: openContactModal },
      { label: 'Toggle Cinema Dark / Daylight Mode', group: 'Theme', run: () => $('#theme-toggle')?.click() },
      { label: 'Switch Viewer Profile', group: 'Profile', run: () => { $('#profile-gate').hidden = false; } },
      { label: 'Start Voice Portfolio Tour', group: 'Voice', run: () => window.startPortfolioTour?.() },
      { label: 'Play Cyber Matrix Breach Game', group: 'Special', run: () => navigateWithTransition('cyber-matrix', 'CYBER MATRIX') }
    ];

    function render(q) {
      const s = q.trim().toLowerCase();
      const filtered = (s ? index.filter(i => i.label.toLowerCase().includes(s) || i.group.toLowerCase().includes(s)) : index).slice(0, 12);
      results.innerHTML = filtered.map((it, idx) => `
        <button type="button" class="search-item${idx === 0 ? ' active' : ''}" data-sr-idx="${idx}">
          <span>${it.label}</span>
          <span class="search-item-group">${it.group}</span>
        </button>
      `).join('');

      $$('.search-item', results).forEach((btn, idx) => {
        btn.addEventListener('click', () => {
          closeSearch();
          filtered[idx].run();
        });
      });
    }

    function openSearch() {
      overlay.hidden = false;
      input.value = '';
      render('');
      setTimeout(() => input.focus(), 10);
    }

    function closeSearch() {
      overlay.hidden = true;
    }

    $('#search-trigger')?.addEventListener('click', openSearch);
    $('#search-close-btn')?.addEventListener('click', closeSearch);
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeSearch();
    });
    input.addEventListener('input', () => render(input.value));

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (overlay.hidden) openSearch(); else closeSearch();
      } else if (e.key === 'Escape') {
        if (!overlay.hidden) closeSearch();
        else if (!modalBackdrop?.hidden) closeModal();
        else closeMobileDrawer();
      }
    });
  }

  // ---------------- CYBER MATRIX BREACH GAME ----------------
  function initCyberMatrix() {
    const cells = $$('.matrix-cell');
    const levelEl = $('#game-level');
    const bestEl = $('#game-highscore');
    const rankEl = $('#game-rank');
    const msgEl = $('#game-message');
    const startBtn = $('#start-game');
    if (!cells.length || !startBtn) return;

    let sequence = [];
    let userSeq = [];
    let level = 1;
    let best = Number(localStorage.getItem('matrix_best') || '0');
    let playing = false;
    let accepting = false;

    if (bestEl) bestEl.textContent = String(best);

    function rankFor(lvl) {
      if (lvl >= 7) return 'RED TEAM';
      if (lvl >= 5) return 'EXPLOIT';
      if (lvl >= 3) return 'ANALYST';
      return 'RECON';
    }

    async function playSeq() {
      accepting = false;
      if (msgEl) msgEl.textContent = 'Memorizing telemetry nodes...';
      for (const idx of sequence) {
        await new Promise(r => setTimeout(r, 460));
        cells[idx]?.classList.add('active');
        setTimeout(() => cells[idx]?.classList.remove('active'), 320);
      }
      await new Promise(r => setTimeout(r, 220));
      accepting = true;
      if (msgEl) msgEl.textContent = 'Your turn — replicate breach sequence!';
    }

    cells.forEach(cell => {
      cell.addEventListener('click', () => {
        if (!playing || !accepting) return;
        const idx = Number(cell.dataset.index);
        userSeq.push(idx);
        cell.classList.add('active');
        setTimeout(() => cell.classList.remove('active'), 180);

        if (userSeq[userSeq.length - 1] !== sequence[userSeq.length - 1]) {
          accepting = false;
          playing = false;
          const score = level - 1;
          if (score > best) {
            best = score;
            localStorage.setItem('matrix_best', String(best));
            if (bestEl) bestEl.textContent = String(best);
          }
          if (msgEl) msgEl.textContent = `Firewall locked at Level ${level}! Score: ${score}`;
          cells.forEach(c => c.classList.add('error'));
          setTimeout(() => {
            cells.forEach(c => c.classList.remove('error'));
            startBtn.hidden = false;
            startBtn.textContent = 'Restart Breach';
          }, 700);
          return;
        }

        if (userSeq.length === sequence.length) {
          accepting = false;
          level++;
          if (levelEl) levelEl.textContent = String(level);
          if (rankEl) rankEl.textContent = rankFor(level);
          userSeq = [];
          sequence.push(Math.floor(Math.random() * 16));
          if (msgEl) msgEl.textContent = 'Layer bypassed! Escalating...';
          setTimeout(playSeq, 750);
        }
      });
    });

    startBtn.addEventListener('click', () => {
      level = 1;
      sequence = [Math.floor(Math.random() * 16), Math.floor(Math.random() * 16)];
      userSeq = [];
      playing = true;
      if (levelEl) levelEl.textContent = '1';
      if (rankEl) rankEl.textContent = 'RECON';
      startBtn.hidden = true;
      playSeq();
    });
  }

  // ---------------- SCROLL REVEAL & WATCH PROGRESS ----------------
  function initScrollTracking() {
    const progressBar = $('#top-progress-bar');

    if ('IntersectionObserver' in window) {
      const sectionObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          entry.target.classList.toggle('section-in-view', entry.isIntersecting);
          if (!entry.isIntersecting) return;
          const id = entry.target.dataset.sectionId;
          if (!id) return;

          state.watched.add(id);
          sessionStorage.setItem('watched_eps', JSON.stringify(Array.from(state.watched)));
          const cardBar = $(`.continue-card[data-ep-id="${id}"] .continue-bar > span`);
          if (cardBar) cardBar.style.width = '100%';

          $$('[data-nav-target]').forEach(a => {
            a.classList.toggle('active', a.dataset.navTarget === id);
          });
        });
      }, { rootMargin: '-24% 0px -36% 0px', threshold: 0 });

      $$('section[data-section-id]').forEach(sec => sectionObs.observe(sec));

      const revealObs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        });
      }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

      $$('[data-reveal]').forEach((el, i) => {
        el.style.setProperty('--reveal-delay', `${Math.min(i % 3, 2) * 65}ms`);
        if (prefersReducedMotion()) el.classList.add('is-visible');
        else revealObs.observe(el);
      });
    } else {
      // Never leave meaningful page content hidden when observers are unavailable.
      $$('[data-reveal]').forEach(el => el.classList.add('is-visible'));
      $$('section[data-section-id]').forEach(sec => sec.classList.add('section-in-view'));
    }

    window.addEventListener('scroll', () => {
      if (!progressBar) return;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docH > 0 ? (window.scrollY / docH) * 100 : 0;
      progressBar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    }, { passive: true });
  }

  // ---------------- AMBIENT BACKGROUND MUSIC (WEB AUDIO) ----------------
  function initBackgroundMusic() {
    const toggleBtn = $('#music-toggle');
    if (!toggleBtn) return;

    let ctx = null;
    let masterGain = null;
    let chordTimer = null;
    let playing = false;
    let chordStep = 0;

    // Soft ambient Cmaj9 -> Am9 -> Fmaj7 -> G6 chords
    const chords = [
      [130.81, 196.0, 246.94, 293.66],
      [110.0, 164.81, 220.0, 246.94],
      [87.31, 130.81, 164.81, 220.0],
      [98.0, 146.83, 196.0, 246.94]
    ];

    function syncBtn() {
      toggleBtn.classList.toggle('is-playing', playing);
      toggleBtn.setAttribute('aria-pressed', String(playing));
    }

    function playChord(freqs) {
      if (!ctx || !masterGain || !playing) return;
      const now = ctx.currentTime;
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 460;
      filter.connect(masterGain);

      freqs.forEach(freq => {
        const osc = ctx.createOscillator();
        const env = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        env.gain.setValueAtTime(0.0001, now);
        env.gain.linearRampToValueAtTime(0.16, now + 1.8);
        env.gain.linearRampToValueAtTime(0.0001, now + 5.6);
        osc.connect(env);
        env.connect(filter);
        osc.start(now);
        osc.stop(now + 5.8);
      });
    }

    function startMusic(silent = false) {
      if (playing || navigator.webdriver) return;
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!ctx) {
          ctx = new AudioCtx();
          masterGain = ctx.createGain();
          masterGain.gain.value = 0.045;
          masterGain.connect(ctx.destination);
        }
        if (ctx.state === 'suspended') ctx.resume();
        playing = true;
        localStorage.setItem('portfolio_music', 'on');
        syncBtn();
        playChord(chords[chordStep++ % chords.length]);
        chordTimer = setInterval(() => playChord(chords[chordStep++ % chords.length]), 5200);
        if (!silent) showToast('Ambient background music playing');
      } catch {
        playing = false;
        syncBtn();
      }
    }

    function stopMusic(silent = false) {
      playing = false;
      clearInterval(chordTimer);
      chordTimer = null;
      localStorage.setItem('portfolio_music', 'off');
      syncBtn();
      if (!silent) showToast('Background music paused');
    }

    toggleBtn.addEventListener('click', () => {
      if (playing) stopMusic(false);
      else startMusic(false);
    });

    // Auto-start ambient chords on intro/profile entry (skip #hero-play-btn so Play Intro voice speaks clearly)
    if (localStorage.getItem('portfolio_music') !== 'off') {
      ['#skip-intro-btn'].forEach(sel => {
        $(sel)?.addEventListener('click', () => startMusic(true), { once: true });
      });
      $$('.profile-tile').forEach(btn => {
        btn.addEventListener('click', () => startMusic(true), { once: true });
      });
    }
  }

  // ---------------- VOICE ASSISTANT (PREVIOUS GIT MODEL, ALIGNED TO CURRENT PORTFOLIO) ----------------
  function initVoiceControl() {
    const btn = $('#voice-toggle');
    if (!btn) return;
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const synth = window.speechSynthesis;
    let active = false;
    let recognition = null;
    let tts = localStorage.getItem('voice_tts') !== 'false';

    let feedbackEl = document.querySelector('.voice-feedback');
    if (!feedbackEl) {
      feedbackEl = document.createElement('div');
      feedbackEl.className = 'voice-feedback';
      feedbackEl.setAttribute('role', 'status');
      feedbackEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(feedbackEl);
    }

    function showVoiceFeedback(msg) {
      feedbackEl.textContent = msg;
      feedbackEl.classList.add('show');
    }

    function hideVoiceFeedback(delay = 900) {
      setTimeout(() => feedbackEl.classList.remove('show'), delay);
    }

    function speakText(text) {
      if (!tts || !synth || !text) return;
      try {
        synth.cancel();
        const u = new SpeechSynthesisUtterance(text);
        const voices = synth.getVoices();
        const v = voices.find(x => /en/i.test(x.lang) && /(natural|neural|google|aria|guy|jenny)/i.test(x.name))
          || voices.find(x => /^en/i.test(x.lang));
        if (v) u.voice = v;
        u.lang = 'en-US';
        u.rate = 0.94;
        u.pitch = 1.0;
        u.onstart = () => showVoiceFeedback('Speaking...');
        u.onend = () => hideVoiceFeedback(600);
        u.onerror = () => hideVoiceFeedback(400);
        synth.speak(u);
      } catch {}
    }

    function handleCommand(raw) {
      const c = raw.toLowerCase().trim();
      if (!c) return;
      showVoiceFeedback(`"${c}"`);
      hideVoiceFeedback(1800);

      if (c.includes('start tour') || c.includes('play intro') || c.includes('show me around') || c.includes('introduce yourself')) {
        if (recognition && active) { active = false; try { recognition.stop(); } catch {} btn.classList.remove('is-listening'); btn.setAttribute('aria-pressed', 'false'); }
        window.startPortfolioTour?.();
        return;
      }
      if (c.includes('who is thrinadh') || c.includes('about thrinadh') || c.includes('tell me about thrinadh')) {
        navigateWithTransition('about');
        speakText('Adabala Venkata Thrinadh is a third year B.Tech Computer Science student at GMRIT with a 9.37 CGPA, focused on Cybersecurity, full stack web engineering, and AI systems. He is an Infosys Springboard Intern and Google Student Ambassador.');
        return;
      }
      if (c.includes('explain projects') || c.includes('originals') || c.includes('show projects')) {
        navigateWithTransition('originals');
        speakText('Thrinadh has 7 featured Originals: GreenFleet Quantum, FetalGuard AI, ClipMind AI, Sri Lalitamba Nursery POS, GMRIT Academic Portal serving 2,721 users, GMRIT CSE Teachers Day Platform, and STEPCONE 2027 Portal.');
        return;
      }
      if (c.includes('explain skills') || c.includes('skills')) {
        navigateWithTransition('skills');
        speakText('Thrinadh specializes in Cybersecurity fundamentals, Python and Java, React serverless PWAs, MongoDB, MySQL, AWS Cloud Foundations, Generative AI, and Quantum Machine Learning.');
        return;
      }
      if (c.includes('explain education') || c.includes('experience') || c.includes('full story')) {
        navigateWithTransition('full-story');
        speakText('He holds a 9.37 CGPA in B.Tech CSE at GMRIT, scored 97.6 percent in Intermediate MPC, interned at Infosys Springboard 7.0 building ClipMind AI, and serves as Google Student Ambassador.');
        return;
      }
      if (c.includes('explain certifications') || c.includes('achievements') || c.includes('moments') || c.includes('credentials')) {
        navigateWithTransition('moments');
        speakText('His honors include 1st Prize at Innovation Ideathon GVPCE, NPTEL Elite Silver 81 percent at IIT Guwahati, all 4 NPTEL certifications, Google and IBM Cybersecurity, AWS Cloud Foundations, and ISRO BAH.');
        return;
      }
      if (c.includes('open resume') || c.includes('view resume')) {
        openResumeModal();
        speakText('Opening PDF resume.');
        return;
      }
      if (c.includes('close')) {
        closeModal();
        speakText('Closed.');
        return;
      }
      if (c.includes('dark mode')) {
        if (document.documentElement.classList.contains('daylight')) $('#theme-toggle')?.click();
        speakText('Cinema Dark theme active.');
        return;
      }
      if (c.includes('light mode') || c.includes('daylight') || c.includes('toggle theme')) {
        $('#theme-toggle')?.click();
        return;
      }
      if (c.includes('filter quantum')) {
        $$('#project-filters .pill-btn').find(b => b.dataset.projCat === 'quantum-research')?.click();
        navigateWithTransition('originals');
        speakText('Showing Quantum and AI builds.');
        return;
      }
      if (c.includes('filter full') || c.includes('filter web')) {
        $$('#project-filters .pill-btn').find(b => b.dataset.projCat === 'fullstack')?.click();
        navigateWithTransition('originals');
        speakText('Showing Full-Stack builds.');
        return;
      }
      if (c.includes('filter all')) {
        $$('#project-filters .pill-btn').find(b => b.dataset.projCat === 'all')?.click();
        navigateWithTransition('originals');
        speakText('Showing all 7 Originals.');
        return;
      }
      if (c.includes('open github')) {
        window.open('https://github.com/thrinadh2005', '_blank', 'noopener,noreferrer');
        speakText('Opening GitHub.');
        return;
      }
      if (c.includes('open linkedin')) {
        window.open('https://www.linkedin.com/in/venkatathrinadh', '_blank', 'noopener,noreferrer');
        speakText('Opening LinkedIn.');
        return;
      }
      if (c.includes('open project')) {
        const name = c.replace(/^.*open project\s*/, '').trim();
        const found = ORIGINALS.find(o => o.title.toLowerCase().includes(name) || o.id.includes(name));
        if (found) {
          openProjectModal(found.id);
          speakText('Opening ' + found.title);
        } else {
          speakText('Project not found.');
        }
        return;
      }
      const secMap = {
        home: 'hero', hero: 'hero', resume: 'full-story', story: 'full-story',
        moments: 'moments', skills: 'skills', originals: 'originals',
        projects: 'originals', about: 'about', journey: 'journey',
        picks: 'top-picks', interactive: 'cyber-matrix', matrix: 'cyber-matrix'
      };
      const secKey = Object.keys(secMap).find(k => c.includes(k));
      if (secKey) {
        navigateWithTransition(secMap[secKey]);
        speakText('Opening ' + secKey);
        return;
      }
      if (c.includes('mute')) { tts = false; localStorage.setItem('voice_tts', 'false'); showToast('Voice speech muted'); return; }
      if (c.includes('unmute')) { tts = true; localStorage.setItem('voice_tts', 'true'); speakText('Voice enabled.'); return; }
      if (c.includes('stop listening') || c.includes('stop voice')) { btn.click(); return; }
      if (c.includes('help')) {
        speakText('Try saying start tour, tell me about Thrinadh, explain projects, explain skills, explain certifications, open resume, or dark mode.');
      }
    }

    if (Recognition) {
      recognition = new Recognition();
      recognition.continuous = true;
      recognition.interimResults = false;
      recognition.lang = 'en-US';
      recognition.onresult = (e) => {
        const transcript = e.results[e.results.length - 1]?.[0]?.transcript || '';
        handleCommand(transcript);
      };
      recognition.onerror = () => {
        active = false;
        btn.classList.remove('is-listening');
        btn.setAttribute('aria-pressed', 'false');
        hideVoiceFeedback(300);
      };
      recognition.onend = () => {
        if (active) {
          try { recognition.start(); } catch { active = false; btn.classList.remove('is-listening'); }
        }
      };
    }

    btn.addEventListener('click', () => {
      if (!recognition) {
        // Fallback when SpeechRecognition is unavailable: launch voice-narrated walkthrough
        window.startPortfolioTour?.();
        return;
      }
      active = !active;
      btn.classList.toggle('is-listening', active);
      btn.setAttribute('aria-pressed', String(active));
      if (active) {
        try {
          recognition.start();
          showVoiceFeedback('Listening...');
          speakText('Voice control activated. Say start tour, explain projects, or open resume.');
        } catch {
          active = false;
          btn.classList.remove('is-listening');
        }
      } else {
        try { recognition.stop(); } catch {}
        try { synth?.cancel(); } catch {}
        hideVoiceFeedback(200);
        showToast('Voice assistant paused');
      }
    });
  }

  // ---------------- SCOPED 3D WIREFRAME TERRAIN CANVAS (#skills ONLY) ----------------
  function initSkillsMesh() {
    const section = $('#skills');
    const canvas = $('#skills-mesh-canvas');
    if (!section || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = null;
    let isVisible = false;
    let width = 0;
    let height = 0;
    let t = 0;

    function resize() {
      const rect = section.getBoundingClientRect();
      width = Math.max(1, Math.round(rect.width));
      height = Math.max(1, Math.round(rect.height));
      const isMobile = width <= 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (prefersReducedMotion()) drawFrame(0.6);
    }

    function drawFrame(time) {
      ctx.clearRect(0, 0, width, height);
      const isDaylight = document.documentElement.classList.contains('daylight');
      const isMobile = width <= 768;
      const cols = isMobile ? 22 : 42;
      const rows = isMobile ? 14 : 22;

      const fov = Math.min(width, height) * 0.92;
      const camY = 5.4;
      const camZ = 14.5;
      const spanX = 28;
      const spanZ = 22;

      const points = [];
      for (let r = 0; r < rows; r++) {
        const rowPts = [];
        const v = r / (rows - 1);
        const zWorld = (v - 0.5) * spanZ + camZ;
        for (let c = 0; c < cols; c++) {
          const u = c / (cols - 1);
          const xWorld = (u - 0.5) * spanX;
          const wave =
            Math.sin(xWorld * 0.36 + time * 0.85) * Math.cos(zWorld * 0.34 - time * 0.62) * 1.15 +
            Math.sin((xWorld + zWorld) * 0.22 + time * 0.48) * 0.52;
          const yWorld = wave - camY;
          const scale = fov / Math.max(2.4, zWorld);
          const sx = width * 0.5 + xWorld * scale;
          const sy = height * 0.57 - yWorld * scale * 0.68;
          rowPts.push({ x: sx, y: sy, wave, depth: v });
        }
        points.push(rowPts);
      }

      ctx.lineWidth = isMobile ? 0.85 : 1.0;

      // Draw transverse terrain ribs
      for (let r = 0; r < rows; r++) {
        const depthFade = Math.sin((r / (rows - 1)) * Math.PI);
        const alpha = (isDaylight ? 0.18 : 0.22) * (0.35 + depthFade * 0.65);
        ctx.strokeStyle = isDaylight
          ? `rgba(11, 19, 24, ${alpha.toFixed(3)})`
          : `rgba(243, 245, 247, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const pt = points[r][c];
          if (c === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Draw longitudinal wireframe meridians with subtle Mineral Teal crest highlights
      for (let c = 0; c < cols; c++) {
        const centerBias = 1 - Math.abs((c / (cols - 1)) - 0.5) * 1.5;
        const isAccentLine = c % 5 === 0;
        const baseAlpha = isAccentLine
          ? (isDaylight ? 0.26 : 0.3)
          : (isDaylight ? 0.1 : 0.11);
        const alpha = Math.max(0.03, baseAlpha * Math.max(0.25, centerBias));
        ctx.strokeStyle = isAccentLine
          ? (isDaylight ? `rgba(13, 148, 136, ${alpha.toFixed(3)})` : `rgba(20, 184, 166, ${alpha.toFixed(3)})`)
          : (isDaylight ? `rgba(11, 19, 24, ${alpha.toFixed(3)})` : `rgba(243, 245, 247, ${alpha.toFixed(3)})`);
        ctx.beginPath();
        for (let r = 0; r < rows; r++) {
          const pt = points[r][c];
          if (r === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }
    }

    function loop() {
      if (!isVisible || document.hidden || prefersReducedMotion()) {
        rafId = null;
        return;
      }
      t += 0.014;
      drawFrame(t);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (prefersReducedMotion()) {
        drawFrame(0.6);
        return;
      }
      if (!rafId && isVisible && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      }
    }

    function stop() {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    resize();
    if ('ResizeObserver' in window) {
      const ro = new ResizeObserver(resize);
      ro.observe(section);
    } else {
      window.addEventListener('resize', resize, { passive: true });
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        isVisible = entries[0]?.isIntersecting || false;
        if (isVisible) start();
        else stop();
      }, { rootMargin: '120px 0px', threshold: 0.01 });
      io.observe(section);
    } else {
      isVisible = true;
      start();
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else if (isVisible) start();
    });

    if ('MutationObserver' in window) {
      const mo = new MutationObserver(() => {
        if (prefersReducedMotion() || !rafId) drawFrame(t || 0.6);
      });
      mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }
  }

  // ---------------- SCROLL-SCRUBBED WORD REVEAL ----------------
  function initWordReveal() {
    const targets = $$('[data-word-reveal]');
    if (!targets.length) return;

    const groups = targets.map(el => {
      const text = (el.textContent || '').trim().replace(/\s+/g, ' ');
      const words = text.split(' ');
      el.innerHTML = words.map(w => `<span class="wr-word">${w}</span>`).join(' ');
      return { el, spans: $$('.wr-word', el) };
    });

    if (prefersReducedMotion()) {
      groups.forEach(g => g.spans.forEach(s => s.classList.add('is-lit')));
      return;
    }

    let ticking = false;
    const update = () => {
      ticking = false;
      const vh = window.innerHeight || 800;
      groups.forEach(({ el, spans }) => {
        const rect = el.getBoundingClientRect();
        const startY = vh * 0.94;
        const endY = vh * 0.42;
        const progress = Math.min(1, Math.max(0, (startY - rect.top) / Math.max(1, startY - endY)));
        const litCount = Math.round(progress * spans.length);
        spans.forEach((span, idx) => {
          span.classList.toggle('is-lit', idx < litCount);
        });
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  // ---------------- SCROLL-ACTIVE 3-BAND PRINCIPLES ----------------
  function initPrinciplesBands() {
    const wrap = $('#principles-bands');
    if (!wrap) return;
    const bands = $$('.principle-band', wrap);
    if (!bands.length) return;

    let hoverLocked = false;
    const setActive = (idx) => {
      bands.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    };

    bands.forEach((band, idx) => {
      band.addEventListener('click', () => setActive(idx));
      band.addEventListener('pointerenter', () => {
        hoverLocked = true;
        setActive(idx);
      });
    });

    wrap.addEventListener('pointerleave', () => {
      hoverLocked = false;
    });

    let ticking = false;
    const syncOnScroll = () => {
      ticking = false;
      if (hoverLocked) return;
      const rect = wrap.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      if (rect.bottom < 0 || rect.top > vh) return;

      const targetY = vh * 0.56;
      let bestIdx = 0;
      let bestDist = Infinity;
      bands.forEach((band, idx) => {
        const br = band.getBoundingClientRect();
        const center = br.top + br.height * 0.5;
        const dist = Math.abs(center - targetY);
        if (dist < bestDist) {
          bestDist = dist;
          bestIdx = idx;
        }
      });
      setActive(bestIdx);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(syncOnScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    syncOnScroll();
  }

  function initYear() {
    const yearEl = $('#year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initIntroAndGate();
    applyProfile('main', false);
    renderContinueRail();
    renderMomentsAndCerts();
    renderSkillUniverse();
    initOriginalsControls();
    renderOriginals();
    renderJourney();
    initJourneyAutoChange();
    renderTop10();
    initRailArrows();
    initMobileDrawer();
    initModals();
    initSearch();
    initCyberMatrix();
    initScrollTracking();
    attachSpotlightEffects();
    attachMagneticButtons();
    initNumberTickers();
    initPilotGallery();
    initSkillsMesh();
    initWordReveal();
    initPrinciplesBands();
    initVisitorCounter();
    initBackgroundMusic();
    initVoiceControl();
    initYear();
  });
})();
