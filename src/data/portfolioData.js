// ============================================
// Portfolio Data - Edit all your info here
// ============================================

const portfolioData = {
  // Personal Info
  personal: {
    name: 'Kirollos Rafik',
    title: 'Software Engineer',
    subtitle: 'Backend Developer',
    email: 'kirollosrafik93@gmail.com',
    phone: '+20 128 846 4506',
    location: 'Cairo, Egypt · French, English, Arabic',
    github: 'https://github.com/kirollosR',
    githubUsername: 'kirollosR',
    linkedin: 'https://www.linkedin.com/in/kirollosrafik',
    resumeFile: '/cv/Kirollos_Rafik_CV.pdf',
    bio: "I'm a software engineer in Cairo, working on payment infrastructure and full-stack products. At Enza I build the Java services that connect payment systems to banks across card management, real-time payments and request-to-pay, along with the testing platform and tooling the team ships with. Since 2021 I've worked directly with clients as a freelance full-stack developer, building production apps for healthcare, hospitality and education with Node.js, React and SQL/NoSQL databases. I studied computer science and AI at Helwan University, where my final project was a GAN that generates missing MRI sequences. I work in French, English and Arabic, and I'm currently building kinz, an app for planning savings and tracking projected profit.",
  },

  // Navigation Links
  navLinks: [
    { id: 'about', label: 'about()' },
    { id: 'skills', label: 'skills()' },
    { id: 'experience', label: 'experience()' },
    { id: 'projects', label: 'projects()' },
    { id: 'contact', label: 'contact()' },
  ],

  // Skills
  skills: {
    languages: {
      title: 'Languages',
      items: ['Java', 'Python', 'JavaScript', 'Scala', 'PHP', 'SQL'],
    },
    backend: {
      title: 'Backend',
      items: ['Spring Boot', 'FastAPI', 'Node.js', 'Express', 'REST APIs'],
    },
    frontend: {
      title: 'Frontend',
      items: ['React', 'Tailwind CSS', 'HTML5', 'CSS3'],
    },
    databases: {
      title: 'Databases',
      items: ['MySQL', 'MongoDB', 'Redis', 'SQLite', 'NoSQL'],
    },
    devops: {
      title: 'DevOps & Tools',
      items: ['Docker', 'Microservices', 'Git', 'CI/CD', 'Linux', 'Jira'],
    },
    fintech: {
      title: 'Fintech',
      items: ['Card Systems (CMS)', 'RTP', 'Request-to-Pay'],
    },
    ai: {
      title: 'AI & ML',
      items: ['TensorFlow', 'GANs', 'Squeeze-Attention U-Net'],
    },
    spokenLanguages: {
      title: 'Spoken languages',
      items: ['French (C2)', 'English', 'Arabic'],
    },
  },

  // All skill names for the globe visualization
  allSkills: [
    'Java', 'Python', 'JavaScript', 'Scala', 'PHP', 'SQL',
    'Spring Boot', 'FastAPI', 'Node.js', 'Express', 'REST APIs',
    'React', 'Tailwind CSS', 'HTML5', 'CSS3',
    'MySQL', 'MongoDB', 'Redis', 'SQLite', 'NoSQL',
    'Docker', 'Microservices', 'Git', 'CI/CD', 'Linux', 'Jira',
    'Card Systems (CMS)', 'RTP', 'Request-to-Pay',
    'TensorFlow', 'GANs', 'Squeeze-Attention U-Net',
    'French (C2)', 'English', 'Arabic',
  ],

  // Experience
  experience: [
    {
      company: 'Enza',
      role: 'Software Integration & Implementation Specialist',
      period: 'Dec 2025 - Present',
      location: 'Cairo, Egypt',
      description: [
        'Developed Java integration services bridging payment systems with banking partners, covering Card Management Systems (CMS), Real-Time Payments (RTP) and Request-to-Pay (R2P) rails.',
        "Engineered the company's first automated transaction testing platform, integrating core systems and enabling dynamic parameter configuration to speed up multi-platform test cycles.",
        'Architected a standardized Java development framework with automated testing instructions, documentation generation, PR templates and Git versioning to streamline module creation across the team.',
        'Configured issuer-side fraud and risk rules and ran complex SQL queries against production databases to extract operational metrics and resolve critical production issues.',
        'Built internal AI plugins and automated workflow agents to streamline Jira issue lifecycles and speed up technical documentation retrieval.',
      ],
    },
    {
      company: 'Independent Software Consultant / Freelance',
      role: 'Full-Stack Software Engineer',
      period: '2021 - Present',
      location: 'Remote',
      description: [
        'Architected and deployed production web applications for healthcare, hospitality and education clients using Node.js, React and relational/NoSQL databases.',
        'Engineered an automated pediatric clinic system with SMS and WhatsApp vaccination reminders that cut missed appointments.',
        'Developed a multi-tenant school operations platform handling student records and automated tuition accounting with role-based access control.',
      ],
    },
    {
      company: 'VOIS (Vodafone Intelligent Solutions)',
      role: 'Backend Engineering Intern',
      period: 'Aug 2023 - Sep 2023',
      location: 'Cairo, Egypt',
      description: [
        'Engineered core modules of the "Learning Hub" collaborative platform with Java Spring Boot, SQLite and Hibernate in an Agile/Scrum team.',
        'Authored standardized REST API documentation in OpenAPI/Swagger and wrote automated unit test suites with JUnit and Mockito to protect code coverage.',
      ],
    },
  ],

  // Education
  education: [
    {
      school: 'Helwan University, Cairo, Egypt',
      degree: 'Bachelor of Computer Science and Artificial Intelligence',
      period: '2020 – 2024',
      details: 'GPA: 3.55 | Grade: Excellent with Honor | Major: CS | Minor: IS',
    },
    {
      school: 'College De La Salle School, Cairo, Egypt',
      degree: 'French High School Diploma',
      period: '2006 – 2020',
      details: 'Grade: Excellent',
    },
  ],

  // Portfolio Projects (live / demo projects)
  portfolioProjects: [
    {
      title: 'kinz - Savings & Profit Planner',
      description: 'Web app for planning monthly savings and tracking projected profit. Map salary, raises, one-off payouts and deposits, get profit compounded by exact days at your own annual rate, clone what-if scenarios, and share a plan with your partner in a private household.',
      tech: ['React', 'Supabase'],
      github: null,
      live: 'https://kinz.kirollosrafik.dev',
      featured: true,
    },
    {
      title: 'Finance Tracker',
      description: 'Full-stack business finance management platform for freelancers and small businesses. Features client management, project tracking, payment recording, interactive timeline, and real-time dashboard analytics with visual charts.',
      tech: ['React', 'Node.js', 'Express.js', 'MySQL', 'Tailwind CSS'],
      github: 'https://github.com/kirollosR',
      live: 'https://projects-finance-tracker.vercel.app/',
      featured: true,
    },
    {
      title: 'Nile Logistics',
      description: 'Corporate website for a leading Egyptian logistics company with 16+ years of experience, 100+ employees, and 200+ clients. Features services showcase including customs clearance, warehousing (9,000m²), and freight solutions.',
      tech: ['React', 'Tailwind CSS', 'Node.js', 'ImageKit'],
      github: 'https://github.com/kirollosR',
      live: 'https://www.nilelogistics.com/',
      featured: true,
    },
    {
      title: 'Creo — Creative Studio Platform',
      description: 'Booking and showcase platform for a premium creative studio in New Cairo offering professional podcast studios, photography studios, coworking spaces, and meeting rooms for creators and businesses.',
      tech: ['React', 'Vite', 'Tailwind CSS'],
      github: 'https://github.com/kirollosR',
      live: 'https://creospot.vercel.app/',
      featured: true,
    },
    {
      title: 'Keen & Care — Cosmetics E-Commerce',
      description: 'Full-featured e-commerce platform for a cosmetics brand (Keen And Clean Cosmetics). Includes product catalog, category browsing, featured products, shopping experience, and admin management.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      github: 'https://github.com/kirollosR',
      live: 'https://keen-and-care.vercel.app/',
      featured: false,
    },
    {
      title: 'Lucent — Streetwear Brand',
      description: 'E-commerce platform for an Egyptian contemporary streetwear clothing brand known for its signature fluorescent printing technique. Features product catalog, brand story, and online shop.',
      tech: ['React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'ImageKit'],
      github: 'https://github.com/kirollosR',
      live: 'https://lucent-eg.vercel.app/',
      featured: true,
    },
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack E-Commerce application with admin dashboard for efficient product management. Built with microservices architecture using Docker, supporting both SQL and NoSQL databases.',
      tech: ['Node.js', 'Express.js', 'React', 'MySQL', 'MongoDB', 'Docker', 'Tailwind CSS'],
      github: 'https://github.com/kirollosR',
      live: null,
      featured: false,
    },
    {
      title: 'MRI Sequence Synthesis (GAN)',
      description: 'Deep learning solution to synthesize missing MRI sequences using a GAN and Squeeze Attention U-Net model. Trained on BraTS 2023 dataset to generate T1, T2, T1ce, and FLAIR sequences from a single input, reducing scanning time in clinical workflows.',
      tech: ['Python', 'TensorFlow', 'GANs', 'U-Net', 'FastAPI', 'BraTS 2023'],
      github: 'https://github.com/kirollosR/Synthesising_Missing_MRI_Sequences',
      live: null,
      featured: false,
    },
    {
      title: 'Kids Doctor System',
      description: 'Healthcare management system for pediatricians that automatically sends vaccination appointment reminders to parents.',
      tech: ['Python', 'FastAPI', 'MongoDB'],
      github: null,
      live: null,
      featured: false,
    },
    {
      title: 'Bus Subscription & Financial Management',
      description: 'Excel-based system to manage student bus subscriptions, track payments and outstanding balances, generate driver salary sheets with deductions, and monitor yearly net profit through an interactive financial dashboard.',
      tech: ['Excel', 'VBA', 'Data Analysis'],
      github: null,
      live: null,
      featured: false,
    },
    {
      title: 'Hotel Reservation System',
      description: 'Complete hotel reservation system featuring booking management and a comprehensive admin dashboard for staff.',
      tech: ['React', 'Node.js', 'MySQL'],
      github: null,
      live: null,
      featured: false,
    },
  ],

  // Projects (kept for backward compat)
  projects: [
    {
      title: 'E-Commerce Platform',
      description: 'Full-stack E-Commerce application with admin dashboard for product management and seamless user experience. Built with microservices architecture using Docker.',
      tech: ['Node.js', 'Express.js', 'React', 'MySQL', 'MongoDB', 'Docker', 'Tailwind CSS'],
      github: 'https://github.com/kirollosR/e-commerce',
      live: null,
      featured: true,
    },
    {
      title: 'Vodafone Learning Hub',
      description: 'E-learning platform built through rotational approach across documentation, backend development, testing, and implementation. Features comprehensive API documentation with OpenAPI.',
      tech: ['Java Spring Boot', 'Node.js', 'Express.js', 'SQLite', 'Hibernate', 'JUnit', 'Docker'],
      github: 'https://github.com/kirollosR/VodaLearningPlatform',
      live: null,
      featured: true,
    },
    {
      title: 'Kids Doctor System',
      description: 'Healthcare management system for pediatricians that automatically sends vaccination appointment reminders to parents.',
      tech: ['Python', 'FastAPI', 'MongoDB'],
      github: 'https://github.com/kirollosR',
      live: null,
      featured: false,
    },
    {
      title: 'Hotel Reservation System',
      description: 'Complete hotel reservation system featuring booking management and a comprehensive admin dashboard for staff.',
      tech: ['React', 'Node.js', 'MySQL'],
      github: 'https://github.com/kirollosR',
      live: null,
      featured: false,
    },
  ],

  // Terminal commands for the hero section
  terminalCommands: [
    { command: 'whoami', output: 'Kirollos Rafik' },
    { command: 'cat role.txt', output: 'Software Engineer | Backend Developer' },
    { command: 'cat location.txt', output: 'Cairo, Egypt' },
    { command: 'ls skills/', output: 'Python  Java  JavaScript  React  Docker  Spring-Boot  FastAPI  ...' },
  ],

  // EmailJS Config - Replace with your actual EmailJS credentials
  emailjs: {
    serviceId: 'service_ca7tmjb',
    templateId: 'template_u9epaji',
    publicKey: 'ITiXWTeFkGWsWcqwL',
  },
};

export default portfolioData;
