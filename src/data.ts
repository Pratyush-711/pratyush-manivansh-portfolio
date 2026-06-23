import { Project, Experience, SkillCategory, Certification, Achievement, GithubStat } from './types';

export const portfolioData = {
  personalInfo: {
    name: 'Pratyush Manivansh',
    titles: [
      'Software Engineer',
      'Full Stack Developer',
      'Java Developer',
      'DevOps Enthusiast'
    ],
    tagline: 'Building scalable applications, modern web experiences, and cloud-native solutions with architectural elegance.',
    subheading: 'Specializing in Java, Spring Boot, React, and DevOps technologies to solve complex architectural challenges and build premium user interfaces.',
    email: 'pratyushmanivansh711@gmail.com',
    phone: '+91 9608042983',
    linkedin: 'https://linkedin.com/in/pratyushmanivansh-176a05278',
    github: 'https://github.com/Pratyush-711',
    address: 'Begusarai, Bihar, India',
    avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=400&h=400&fit=crop',
    resumeUrl: '#',
    statistics: [
      { id: 'proj', value: '18+', label: 'Projects Completed' },
      { id: 'intern', value: '3', label: 'Internships' },
      { id: 'tech', value: '12+', label: 'Technologies Mastering' },
      { id: 'hours', value: '800+', label: 'Coding Hours Logged' }
    ],
    objective: 'An entry-level software developer opportunity where I can apply my rigorous full-stack technical skills, gain rich industry exposure, and grow as an impactful developer while contributing meaningfully to dynamic organizations.',
    strengths: [
      { name: 'Problem Solving', desc: 'Analyzing complex requirements, debugging logic, and building clean optimizations.' },
      { name: 'Adaptability', desc: 'Thriving in fast-paced software environments and rapidly adopting new stack paradigms.' },
      { name: 'Team Player & Communicator', desc: 'Collaborating cross-functionally and translating requirements into feature components.' },
      { name: 'Strong Learning Will', desc: 'Deep-diving into DevOps, AI patterns, and modern framework lifecycles.' }
    ],
    weakness: {
      title: 'Meticulous Delivery Balance',
      desc: 'I sometimes dedicate extra cycles to perfecting code styling, layout fluidity, and clean comments. To maintain maximum velocity, I actively leverage structured agile schedules and prioritize core functional milestones first without sacrificing standard-setting polish.'
    },
    aboutStory: `I am a Computer Science and Engineering graduate (Class of 2026) with a passion for designing and building end-to-end full stack web platforms, secure microservices, and automated developer flows. Over the course of my academic journey and three technical internships, I have gained hands-on expertise with HTML, CSS, JavaScript, React.js, Node.js, Express.js, MongoDB, and MySQL.

My career vision centers around extreme performance at the systems level, coupled with pixel-perfect design elegance at the user frontier. I love configuring robust Java applications, integrating AI recommendation systems, managing structured database transactional blocks, and writing clean, highly testable code base configurations.`
  },

  education: {
    degree: 'Bachelor of Engineering (Completed)',
    major: 'Computer Science and Engineering',
    institution: 'Gnanamani College of Technology',
    location: 'Namakkal, Tamil Nadu, India',
    period: '2022 – 2026 (Graduated)',
    score: 'CGPA 7.688 / 10',
    highSchool: {
      name: "St. Jude's Vidyalaya",
      period: '2020 – 2022',
      score: 'HSC Percentage: 61.6%'
    },
    school: {
      name: 'Buddha Woodland School',
      period: '2019 – 2020',
      score: 'SSLC Percentage: 69.2%'
    }
  },

  experiences: [
    {
      id: 'exp1',
      role: 'Full Stack Web Developer Intern',
      company: 'CODTECH IT SOLUTIONS',
      location: 'Remote, India',
      period: 'July 18, 2025 – August 18, 2025',
      summary: 'Completed an intensive 1-month internship focused on end-to-end web product engineering, deploying highly scalable microservice architectures, and implementing secure database logic.',
      bullets: [
        'Developed interactive full-stack web applications utilizing HTML, CSS, JavaScript, React.js, and Node.js.',
        'Wrote custom, secure API integrations and managed lightweight chat architectures.',
        'Ensured responsive, mobile-first design, applying debugging and code auditing to improve performance and reliability.'
      ],
      certificateUrl: '#',
      skillsAcquired: ['React.js', 'Node.js', 'Express.js', 'API Integration', 'Responsive Web Design', 'Git']
    },
    {
      id: 'exp2',
      role: 'Java Developer Intern',
      company: 'HCTMM MEDTECH PRIVATE LIMITED',
      location: 'Remote, India',
      period: 'July 20, 2025 – August 20, 2025',
      summary: 'Focused on backend desktop and server-side Java application structures, clean code, object-oriented concepts, and robust storage engines.',
      bullets: [
        'Built 3+ solid enterprise Java mini-applications, including a comprehensive Student Management System.',
        'Integrated JPA/Hibernate backend structures with secure MySQL data persistence layers.',
        'Engineered modular, clean, and maintainable software with highly testable modules and clean separation of concerns.'
      ],
      certificateUrl: '#',
      skillsAcquired: ['Java', 'Core Java', 'JDBC', 'MySQL', 'OOP Design Patterns', 'IntelliJ IDEA']
    },
    {
      id: 'exp3',
      role: 'Full Stack Java Developer Intern',
      company: 'Gradtwin',
      location: 'Remote, India',
      period: '2025 (1 Month)',
      summary: 'Gained structured professional learning in deploying spring and react microservices, cloud deployments, and CI/CD pipelines.',
      bullets: [
        'Connected high-performance React frontends to Spring Boot enterprise backend application states.',
        'Wrote microservice architectural logic using Service Discovery and customized API Gateways.',
        'Configured lightweight container builds using Docker to achieve rapid deployment workflows.'
      ],
      certificateUrl: '#',
      skillsAcquired: ['Spring Boot', 'Spring Security', 'React.js', 'Docker', 'RESTful APIs', 'Hibernate']
    }
  ] as Experience[],

  skills: [
    {
      id: 'frontend',
      title: 'Frontend Architecture',
      icon: 'Layout',
      skills: [
        { name: 'React.js', level: 90, info: 'Hooks, Context, Custom animations' },
        { name: 'JavaScript (ES6+)', level: 88, info: 'Asynchronous UI, DOM manipulation' },
        { name: 'HTML5 & CSS3', level: 95, info: 'Semantic structures, keyframe animations' },
        { name: 'Tailwind CSS', level: 92, info: 'Responsive layouts, utility variables, grids' },
        { name: 'Bootstrap', level: 85, info: 'Grid framework, responsive templates' }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Engineering',
      icon: 'Cpu',
      skills: [
        { name: 'Java / Core Java', level: 92, info: 'Collections, Multithreading, OOP concepts' },
        { name: 'Spring Boot', level: 88, info: 'Spring MVC, Security, Hibernate ORM' },
        { name: 'Node.js & Express.js', level: 85, info: 'RESTful API servers, async middleware' },
        { name: 'RESTful APIs', level: 90, info: 'JWT auth, secure routes, pagination, filtration' },
        { name: 'JWT & Security', level: 85, info: 'Role-based access controls, password hashing' }
      ]
    },
    {
      id: 'database',
      title: 'Database Management',
      icon: 'Database',
      skills: [
        { name: 'MySQL', level: 88, info: 'Complex joins, transaction isolation, optimization' },
        { name: 'MongoDB', level: 84, info: 'NoSQL collections, document indexing' },
        { name: 'PostgreSQL', level: 80, info: 'Relational logic, relational integrity' },
        { name: 'JDBC & Hibernate', level: 86, info: 'Connection pooling, query caching' }
      ]
    },
    {
      id: 'devops',
      title: 'DevOps & Cloud',
      icon: 'Infinity',
      skills: [
        { name: 'Docker', level: 82, info: 'Multi-stage Dockerfiles, image optimization' },
        { name: 'Kubernetes', level: 75, info: 'Cluster configuration, service orchestration' },
        { name: 'GitHub Actions', level: 80, info: 'Automated CI/CD test and deploy pipelines' },
        { name: 'Git & GitHub', level: 90, info: 'Branching strategies, action workflows' },
        { name: 'Maven', level: 85, info: 'Maven lifecycle, dependency resolution' }
      ]
    },
    {
      id: 'ai_analytics',
      title: 'AI & Resume Analytics',
      icon: 'Brain',
      skills: [
        { name: 'Resume Analyzing & Parsing', level: 91, info: 'AI OCR text extraction, layout matching, similarity scores' },
        { name: 'Prompt Engineering', level: 89, info: 'Few-shot patterns, semantic routers, agent personas' },
        { name: 'AI Models Integration', level: 85, info: 'Gemini, OpenAI SDKs, REST vector embeddings integrations' },
        { name: 'LLM RAG Orchestration', level: 82, info: 'Semantic matching of applications to resume indices' }
      ]
    }
  ] as SkillCategory[],

  projects: [
    {
      id: 'proj1',
      title: 'CareerPilot AI',
      subtitle: 'AI-Powered Career Guidance & Planning Platform',
      description: 'An AI-driven career path recommendation engine that maps skills and goals to industry trajectories.',
      longDescription: 'CareerPilot AI is an advanced career advising portal that processes user competencies, academic achievements, and target interests to recommend highly customized training roadmaps, skills to acquire, and active learning resources using modern AI prompting techniques.',
      techStack: ['React.js', 'Vite', 'Tailwind CSS', 'AI Integration', 'Framer Motion'],
      features: [
        'Personalized career plans based on user-inputted goals, interests, and background skills.',
        'Interactive learning roadmaps mapping exactly which technologies/certificates to prioritize.',
        'High-contrast dashboard styling with responsive UI cards and stagger animation effects.',
        'Direct connection to simulated deep reasoning models for real-time skill matching.'
      ],
      githubUrl: 'https://github.com/Pratyush-711/CareerPilot-AI',
      liveUrl: 'https://careerpilotnova-ai.netlify.app',
      category: 'Full Stack',
      demoMock: {
        type: 'chat',
        data: {
          messages: [
            { sender: 'user', text: 'Analyze my skills: Java, Spring Boot, React, Git. What roles fit me best?' },
            { sender: 'bot', text: '🎯 Top recommendation: **Core Platform Engineer / Full-Stack Engineer**.\n\nHere is your 3-step action roadmap:\n1. Master **Spring Security & JWT** (high employer demand).\n2. Set up automated standard CI/CD pipelines via **Docker** & **GitHub Actions**.\n3. Build 2 production-ready microservice applets.' }
          ]
        }
      }
    },
    {
      id: 'proj2',
      title: 'Crowdsourced Local Problem Solver',
      subtitle: 'Civic Engagement & Issue Tracking Platform',
      description: 'A full-stack geographic civic reporting application for local community infrastructure improvement.',
      longDescription: 'A platform empowering citizens to log city-level problems (potholes, streetlights, waste management delays). It handles geographical mapping, crowdsourced upvoting, and tracking resolving agency timelines in real time.',
      techStack: ['React.js', 'React Router', 'Node.js', 'Express.js', 'MongoDB', 'RESTful API'],
      features: [
        'Real-time civic hazard reporting with photo uploading capabilities.',
        'Geographic tracking and community-wide upvoting/downvoting mechanics.',
        'RESTful API endpoints engineered with robust Express middleware routing.',
        'Authentication layer protecting reporter credit scores and system moderation panels.'
      ],
      githubUrl: 'https://github.com/Pratyush-711/Crowdsourced-Local-Problem-Solver',
      liveUrl: '#',
      category: 'Full Stack',
      demoMock: {
        type: 'dashboard',
        data: {
          issues: [
            { id: '1', title: 'Main Street Main Sewer Backup', votes: 142, status: 'In Progress' },
            { id: '2', title: 'Flickering Streetlight Near GCT Campus', votes: 89, status: 'Resolved' },
            { id: '3', title: 'Road Pothole Zone on National Highway 7', votes: 215, status: 'Reported' }
          ]
        }
      }
    },
    {
      id: 'proj3',
      title: 'NEXT-Tech Job Portal',
      subtitle: 'Complete Career Matching and IT Listing Hub',
      description: 'A full-scale IT employment board and application gateway with a custom recruitment workflow.',
      longDescription: 'An immersive full-stack recruitment portal enabling prospective developers to locate appropriate IT vacancies, upload details, transmit applications directly, and track hiring stages. Includes a fully realized admin activity panel.',
      techStack: ['Node.js', 'Express.js', 'MongoDB', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'Dual portal accounts: Job Seeker dashboard and Client recruiter workspace.',
        'Admin audit panel reviewing active listings, registration spikes, and custom system metrics.',
        'Search indices matching job categories, remote designations, and skill keywords.',
        'Secure password hashing protocols protecting core client databases.'
      ],
      githubUrl: 'https://github.com/Pratyush-711/NEXT-Tech-Website',
      liveUrl: '#',
      category: 'Full Stack',
      demoMock: {
        type: 'terminal',
        data: {
          logs: [
            'Initializing Next-Tech Database Service...',
            'OK: MySQL connection established on pool 0',
            'OK: MongoDB replica set active on loopbackport 27017',
            'POST /api/jobs/apply - Auth token valid [User ID: PM-4109]',
            'SUCCESS: Notification dispatch to recruiter: New Application for Full-Stack Role'
          ]
        }
      }
    },
    {
      id: 'proj4',
      title: 'Bookstore Management REST System',
      subtitle: 'Secure Spring Boot Microservice API Platform',
      description: 'A highly secure, role-based RESTful API backend managing digital cataloging, order logs, and users.',
      longDescription: 'Engineered as a robust Spring Boot enterprise service protecting critical API endpoints using Spring Security and JWT. Leverages pagination and advanced custom JPA query lookups for peak database operation performance.',
      techStack: ['Java', 'Spring Boot', 'MySQL', 'Spring Security', 'JWT Auth', 'Swagger UI'],
      features: [
        'JWT-based token authentications featuring custom role audits (USER/ADMIN hierarchies).',
        'Spring Data JPA structure incorporating deep-linked database joins.',
        'Strict entity data validations and custom global exception handling interceptors.',
        'Complete Swagger OpenAPI 3.0 specification schemas for developer-friendly onboarding.'
      ],
      githubUrl: 'https://github.com/Pratyush-711',
      liveUrl: '#',
      category: 'Java',
      demoMock: {
        type: 'terminal',
        data: {
          logs: [
            '2026-06-23 12:35:10.021 INFO  [BookstoreApplication] Starting Spring Boot Service...',
            '2026-06-23 12:35:11.890 INFO  [HiberatePersistence] Dialect mapped: SpringMySQL8Dialect',
            '2026-06-23 12:35:12.440 INFO  [SecurityFilterChain] JWT filters initialized successfully.',
            '2026-06-23 12:35:13.111 INFO  [TomcatEngine] Server binding active: HTTP port 8080',
            'GET /api/books?page=0&size=10 - Response Code: 200 OK (Execution Time: 8.2ms)'
          ]
        }
      }
    },
    {
      id: 'proj5',
      title: 'Full-Stack Interactive Quiz App',
      subtitle: 'Dynamic Live Exam and Performance Engine',
      description: 'An interactive quiz platform featuring instant server-authoritative score auditing.',
      longDescription: 'An engagement system utilizing React on the client coupled with a robust backend to cycle dynamic question sheets, restrict timer-cheat vectors, and issue cryptographic certificates on scoring milestones.',
      techStack: ['Spring Boot', 'MySQL', 'React.js', 'HTML', 'CSS', 'JavaScript'],
      features: [
        'Dynamic question banks delivering targeted questions.',
        'High-speed scoring engines evaluating responses instantly.',
        'Relational MySQL entity schema tracking student historical scores.',
        'Aesthetic interactive test panels styled with sleek timers and modern state visualizers.'
      ],
      githubUrl: 'https://github.com/Pratyush-711',
      liveUrl: '#',
      category: 'Full Stack',
      demoMock: {
        type: 'widget',
        data: {
          question: 'Which of the following describes the behavior of a thread-safe Singleton in Java?',
          options: [
            'Using static inner helper class (Bill Pugh Pattern)',
            'Direct unsynchronized lazy instantiation',
            'Declaring constructor public',
            'Replacing standard Class loader namespaces'
          ],
          correctIdx: 0,
          explanation: 'The Bill Pugh Singleton pattern uses a static helper class to guarantee thread safety and lazy loading without synchronizing overhead.'
        }
      }
    },
    {
      id: 'proj6',
      title: 'FileShare Hub',
      subtitle: 'Distributed Peer File Transmission System',
      description: 'A lightweight node transmission application built with secure authorization protocols.',
      longDescription: 'FileShare Hub facilitates clean peer-to-cloud file transfers. Employs token authorizations, bandwidth limit caps, and clean secure storage directory pipelines.',
      techStack: ['Node.js', 'React.js', 'Express.js', 'Multer', 'Tailwind CSS'],
      features: [
        'Drag-and-drop secure file loading.',
        'Self-expiring file link configurations.',
        'Intuitive graphical progression bars reporting transmission speeds.',
        'High-priority download encryption logic.'
      ],
      githubUrl: 'https://github.com/Pratyush-711',
      liveUrl: '#',
      category: 'Frontend',
      demoMock: {
        type: 'widget',
        data: {
          fileName: 'Spring_Boot_Microservices_Architecture_Design.pdf',
          fileSize: '4.8 MB',
          uploaded: '100%',
          downloadLimit: 5,
          activeDownloads: 2
        }
      }
    },
    {
      id: 'proj7',
      title: 'Weather Widget Dashboard',
      subtitle: 'Interactive Dynamic Location Ambient Meter',
      description: 'A responsive location-based weather visualizer fetching live global data with custom styling gradients.',
      longDescription: 'This application maps coordinates and location names to live weather telemetry APIs. The visual background adapts dynamically (e.g., starry aurora space during nights, bright blue-purple blends during clear days).',
      techStack: ['JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'OpenWeather API'],
      features: [
        'Live geolocation fetching.',
        'Dynamic styling themes referencing real-time environmental attributes.',
        '5-day meteorological charts.',
        'Optimized data cache minimizing outward API request volume.'
      ],
      githubUrl: 'https://github.com/Pratyush-711',
      liveUrl: '#',
      category: 'Frontend',
      demoMock: {
        type: 'widget',
        data: {
          temp: '28°C',
          condition: 'Clear Sky',
          humidity: '55%',
          wind: '14 km/h',
          location: 'Namakkal, TN'
        }
      }
    },
    {
      id: 'proj_resume_analyzer',
      title: 'ResuFit AI',
      subtitle: 'Intelligent AI Resume Parser & Similarity Scorer',
      description: 'An ecosystem engineered to ingest resumes, parse entity structures, detect skill gaps, and compute live job description matching indexes.',
      longDescription: 'ResuFit AI leverages advanced Natural Language Processing to read PDF structural data, catalog key technical profiles, flag missing required keywords against targeted roles, and report matching indices using fine-tuned prompt templates.',
      techStack: ['React.js', 'Tailwind CSS', 'Node.js', 'Express.js', 'NLP Parsers', 'AI Integration'],
      features: [
        'Interactive mock canvas dragging or selecting candidate resumes.',
        'Automated entity mapping parsing names, emails, academic highlights, and technical matrices.',
        'Instant relative similarity comparison against target Job Descriptions.',
        'Actionable prompt guidance specifying exactly which keyword additions boost matching ratings.'
      ],
      githubUrl: 'https://github.com/Pratyush-711',
      liveUrl: '#',
      category: 'Full Stack',
      demoMock: {
        type: 'widget',
        data: {
          resumes: [
            { name: 'Pratyush_Manivansh_Resume.pdf', role: 'Full Stack Developer', score: 94, skills: ['Java', 'Spring Boot', 'React', 'MongoDB'], missing: ['Kubernetes Configuration', 'System Design'] },
            { name: 'John_Doe_QA_Resume.pdf', role: 'QA Engineer', score: 76, skills: ['Selenium', 'JUnit', 'Manual Testing'], missing: ['API Test Automation', 'CI/CD Pipelines'] }
          ]
        }
      }
    },
    {
      id: 'proj8',
      title: 'Enterprise Student Management System',
      subtitle: 'High-Performance Java & DB Administrative Console',
      description: 'A structural command development suite facilitating clean student matriculations, fee accounting, and transcript storage.',
      longDescription: 'Built as a core terminal/applet integration demonstrating clean object-oriented design in Java. Interacts via modular JDBC connection buffers to a local MySQL schema maintaining data validations at the application frontier.',
      techStack: ['Java', 'Core Java', 'JDBC', 'MySQL', 'IntelliJ IDEA'],
      features: [
        'Secure multi-user logins protecting database write permissions directly.',
        'Transactional operations bundling student admissions with enrollment allocations.',
        'Structured tabular reporting listing metrics, pass filters, and class GPA integrations.',
        'Thread-safe database pooling minimizing system execution overhead.'
      ],
      githubUrl: 'https://github.com/Pratyush-711',
      liveUrl: '#',
      category: 'Java',
      demoMock: {
        type: 'terminal',
        data: {
          logs: [
            'Initializing HCTMM Student Management System...',
            'INFO - Loading mysql-connector-j-8.x.jar into classpath',
            'SUCCESS - JDBC connection driver established to db_gct_college',
            'SELECT * FROM students WHERE attendance_rate < 75.0',
            'SUCCESS - Loaded 12 records (Execution time: 4.1ms)',
            'INSERT INTO enrollments (student_id, course_id) VALUES (2026041, "CS-302")',
            'SUCCESS - Transaction committed. Row count altered: 1'
          ]
        }
      }
    }
  ] as Project[],

  github: {
    totalCommits: 312,
    prCount: 42,
    issuesClosed: 18,
    starsGained: 24,
    languages: [
      { name: 'Java', percentage: 48.5, color: '#b07219' },
      { name: 'JavaScript / React', percentage: 35.2, color: '#f1e05a' },
      { name: 'HTML / CSS', percentage: 11.3, color: '#e34c26' },
      { name: 'DevOps & Shell', percentage: 5.0, color: '#89e051' }
    ],
    activeRepos: [
      {
        name: 'CareerPilot-AI',
        description: 'AI-driven career path analysis and recommendation platform using React and Tailwind.',
        stars: 8,
        forks: 3,
        language: 'JavaScript / React',
        url: 'https://github.com/Pratyush-711/CareerPilot-AI'
      },
      {
        name: 'Crowdsourced-Local-Problem-Solver',
        description: 'Civic engagement issues reporter, tracker, and geographical visualizer with REST architecture.',
        stars: 6,
        forks: 2,
        language: 'JavaScript / Express',
        url: 'https://github.com/Pratyush-711/Crowdsourced-Local-Problem-Solver'
      },
      {
        name: 'NEXT-Tech-Website',
        description: 'Full-stack recruitment and employment database with user sessions and portal boards.',
        stars: 5,
        forks: 1,
        language: 'HTML & Node.js',
        url: 'https://github.com/Pratyush-711/NEXT-Tech-Website'
      }
    ]
  } as GithubStat,

  certifications: [
    {
      id: 'cert1',
      title: 'DSA with Java',
      issuer: 'Apna College',
      date: 'March 2025',
      credentialUrl: '#',
      badgeColor: 'from-blue-600 to-indigo-600',
      iconName: 'Code'
    },
    {
      id: 'cert2',
      title: 'MongoDB & AI Fundamentals',
      issuer: 'ICT Academy Learnathon',
      date: 'January 2025',
      credentialUrl: '#',
      badgeColor: 'from-emerald-600 to-teal-600',
      iconName: 'Database'
    },
    {
      id: 'cert3',
      title: 'Full Stack Web Developer Internship',
      issuer: 'CODTECH IT SOLUTIONS',
      date: 'August 2025',
      credentialUrl: '#',
      badgeColor: 'from-purple-600 to-pink-600',
      iconName: 'Award'
    },
    {
      id: 'cert4',
      title: 'Java Developer Internship',
      issuer: 'HCTMM MedTech Private Limited',
      date: 'August 2025',
      credentialUrl: '#',
      badgeColor: 'from-orange-600 to-amber-600',
      iconName: 'CupSoda'
    },
    {
      id: 'cert5',
      title: 'Learn to Protect, Secure and Maximize Your Innovations (L2PRO)',
      issuer: 'L2PRO (2025)',
      date: 'May 2025',
      credentialUrl: '#',
      badgeColor: 'from-cyan-600 to-blue-600',
      iconName: 'ShieldCheck'
    }
  ] as Certification[],

  achievements: [
    {
      id: 'ach1',
      title: 'Academic Distinction - GCT',
      description: 'Maintained an outstanding 7.688 / 10 CGPA throughout Computer Science Engineering Bachelor core pathways.',
      date: '2022 - Ongoing',
      metric: '7.688 CGPA',
      iconName: 'GraduationCap'
    },
    {
      id: 'ach2',
      title: 'Full Stack Integration',
      description: 'Designed and deployed 3+ operational responsive apps in a swift 30-day corporate window during early-career remote cycles.',
      date: 'July - Aug 2025',
      metric: '3+ Apps / 30 Days',
      iconName: 'Zap'
    },
    {
      id: 'ach3',
      title: 'Enterprise Java Project Architect',
      description: 'Programmed enterprise JPA connectivity engines with robust multi-layer entity separation patterns for student records matrices.',
      date: 'Aug 2025',
      metric: 'Core Java Micro-apps',
      iconName: 'Server'
    }
  ] as Achievement[]
};
