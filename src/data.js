// All site content lives here. Edit this file to update the portfolio.

export const profile = {
  name: 'Akash Murumkar',
  firstName: 'Akash',
  headline: 'Senior .NET Developer & Solution Architect',
  roles: ['Senior .NET Developer', 'ASP.NET Core Engineer', 'Solution Architect', '.NET Full Stack Developer', 'Cloud & AI Engineer'],
  location: 'Pune, Maharashtra, India',
  workModes: 'On-site · Hybrid · Remote',
  email: 'er.akash.murumkar@gmail.com',
  phone: '+91 77438 69738',
  phoneHref: '+917743869738',
  whatsapp: 'https://wa.me/917743869738?text=' + encodeURIComponent("Hi Akash, I found your portfolio and I'd like to discuss a project."),
  linkedin: 'https://www.linkedin.com/in/akash-murumkar-aa521022a/',
  github: 'https://github.com/Er-AkashMurumkar',
  resume: '/akash-murumkar-resume.pdf',
  photo: '/images/akash-murumkar.webp',
  summary:
    'Senior .NET Developer and Solution Architect with 4+ years of experience designing and building scalable web applications, REST APIs and microservices. My core stack is C#, .NET, ASP.NET Core and React on Microsoft Azure; I also work with Java, Spring Boot and AWS, and build AI-powered products with LLMs from OpenAI, Anthropic Claude and Google Gemini. I have engineered platforms serving 50K+ users.',
};

export const stats = [
  { value: 4, suffix: '+', label: 'Years building production software' },
  { value: 10, suffix: '+', label: 'Languages, frameworks & cloud platforms' },
  { value: 50, suffix: 'K+', label: 'Users on a platform I engineered' },
  { value: 6, suffix: '', label: 'Major products & platforms delivered' },
];

export const marquee = ['C#', '.NET', 'ASP.NET Core', 'ASP.NET MVC', 'React.js', 'REST APIs', 'Microservices', 'Microsoft Azure', 'AWS', 'Docker', 'Redis', 'SQL Server', 'MySQL', 'MongoDB', 'Java', 'Spring Boot', 'OpenAI', 'Claude', 'Gemini', 'System Design'];

export const skills = [
  { title: 'Backend & Architecture', icon: 'server', wide: true, items: ['C#', '.NET', 'ASP.NET Core', 'ASP.NET MVC', 'REST APIs', 'Microservices', 'API Gateway', 'CQRS', 'MediatR', 'System Design', 'Java', 'Spring Boot'] },
  { title: 'AI & LLM Integration', icon: 'sparkles', items: ['OpenAI API', 'Anthropic Claude', 'Google Gemini', 'Prompt Engineering', 'RAG & AI Workflows', 'Batch & Async Processing'] },
  { title: 'Cloud & DevOps', icon: 'cloud', items: ['Microsoft Azure', 'AWS', 'Docker', 'CI/CD', 'Git', 'Linux / WSL'] },
  { title: 'Databases & Caching', icon: 'database', items: ['SQL Server', 'MySQL', 'PostgreSQL', 'MongoDB', 'Redis'] },
  { title: 'Frontend Development', icon: 'layout', items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'] },
  { title: 'Languages & Tools', icon: 'code', items: ['C#', 'Java', 'JavaScript', 'C++', 'Unit Testing', 'Postman', 'Jira'] },
];

export const experience = [
  {
    company: 'The Gamification Company',
    place: 'Pune, India',
    span: 'Feb 2025 — Nov 2026',
    roles: [
      { title: 'Technical Lead', dates: 'Apr 2026 — Nov 2026', points: ['Owned technical design and architecture decisions for scalable backend applications and services.', 'Defined coding standards and reviewed code to improve quality, performance and maintainability.', 'Architected AI-powered e-learning products using LLM APIs, prompt engineering and asynchronous processing.'] },
      { title: 'Senior Software Developer', dates: 'Aug 2025 — Apr 2026', points: ['Built scalable backend applications with ASP.NET Core, C#, MySQL, Redis and Microsoft Azure.', 'Designed a modular architecture using Controller, Service and Repository patterns.', 'Built reusable custom libraries and RESTful APIs with API Gateway integration.', 'Implemented Redis caching, Azure Blob Storage and microservices-based components; containerized services with Docker.'] },
      { title: 'Software Developer', dates: 'Feb 2025 — Aug 2025', points: ['Developed backend services and web applications using ASP.NET MVC and C#.', 'Built RESTful APIs, business logic and features from functional requirements; managed MySQL databases.'] },
    ],
  },
  {
    company: 'Rockwell Automation',
    place: 'Pune, India',
    span: 'May 2024 — Oct 2024',
    roles: [
      { title: 'Fresh Graduate Trainee', dates: 'May 2024 — Oct 2024', points: ['Developed and enhanced RESTful APIs with ASP.NET Core and C# for the Plex Asset Performance Management platform.', 'Implemented request validation and business logic using the CQRS pattern with MediatR.', 'Managed asset data in MongoDB and resolved API defects and production queries to improve reliability.'] },
    ],
  },
  {
    company: 'Devcons Software Solutions Pvt. Ltd.',
    place: 'Pune, India',
    span: 'Jul 2022 — Apr 2024',
    roles: [
      { title: '.NET Full Stack Developer', dates: 'Jan 2023 — Apr 2024', points: ['Developed and maintained web applications using C#, ASP.NET Core, ASP.NET MVC and RESTful APIs.', 'Built responsive user interfaces with HTML, CSS, JavaScript and Bootstrap; designed and managed SQL Server databases.'] },
      { title: 'Full Stack Developer Intern', dates: 'Jul 2022 — Dec 2022', points: ['Developed web application features using C#, ASP.NET MVC, HTML, CSS and JavaScript; tested, debugged and maintained functionality.'] },
    ],
  },
];

export const projectFilters = ['All', 'AI', 'Platforms', 'Enterprise'];

export const projects = [
  {
    name: 'TGC AI Content Studio',
    tagline: 'AI-powered e-learning development framework',
    company: 'The Gamification Company',
    category: 'AI',
    accent: 'lime',
    summary: 'A framework that turns learning requirements into structured storyboards and course content with the Claude API.',
    points: ['Content Map generation for structured storyboards and RISE prompts', 'Configurable prompt workflows by language, tone, audience and content needs', 'Batch and asynchronous processing for large-scale AI generation', 'Azure Blob Storage for prompts, processing and generated artifacts'],
    stack: ['Claude API', 'ASP.NET Core', 'Azure Blob Storage', 'Async processing'],
  },
  {
    name: 'Skillmuni Content Studio',
    tagline: 'AI content generation platform',
    company: 'The Gamification Company',
    category: 'AI',
    accent: 'violet',
    summary: 'A Gemini-powered micro-learning brief generator with a Category → Subcategory → Brief hierarchy.',
    points: ['Auto-generates learning content, real-world examples, contextual AI images and MCQs', 'Automated safety and uniqueness checks, difficulty levels and publish workflows', 'Configurable bulk and scheduled generation with image regeneration', 'Brand-aware prompt workflows and YouTube API integration'],
    stack: ['Gemini API', 'Prompt engineering', 'YouTube API', 'ASP.NET Core'],
  },
  {
    name: 'Skillmuni',
    tagline: 'Gamified skills development platform · 50K+ users',
    company: 'The Gamification Company',
    category: 'Platforms',
    accent: 'cyan',
    summary: 'Backend services for a gamified learning platform used by more than 50,000 learners.',
    points: ['Modular architecture and reusable libraries for maintainable development', 'RESTful APIs, API Gateway and service-to-service integrations', 'Redis caching and Azure Blob Storage for performance and asset management', 'Unit tests for reliability and regression prevention'],
    stack: ['ASP.NET Core', 'C#', 'Redis', 'Microsoft Azure'],
  },
  {
    name: 'Plex Asset Performance Management',
    tagline: 'Industrial asset monitoring platform',
    company: 'Rockwell Automation',
    category: 'Platforms',
    accent: 'amber',
    summary: 'API development and validation work for an enterprise asset performance management platform.',
    points: ['Developed and enhanced RESTful APIs with ASP.NET Core and C#', 'Request validation and business logic with CQRS and MediatR', 'Asset data storage and management in MongoDB', 'Resolved API defects and production queries'],
    stack: ['ASP.NET Core', 'CQRS', 'MediatR', 'MongoDB'],
  },
  {
    name: 'Student Management Service',
    tagline: 'Academic records management application',
    company: 'Devcons Software Solutions',
    category: 'Enterprise',
    accent: 'cyan',
    summary: 'A student management system covering registration, enrollment, attendance and academic records.',
    points: ['Student registration, course enrollment and attendance tracking', 'Role-based access for administrators, faculty and students', 'RESTful APIs with a responsive Bootstrap UI'],
    stack: ['ASP.NET MVC', 'C#', 'SQL Server', 'Bootstrap'],
  },
  {
    name: 'Inventory Management System',
    tagline: 'Stock and order management application',
    company: 'Devcons Software Solutions',
    category: 'Enterprise',
    accent: 'lime',
    summary: 'Product, stock, supplier and purchase-order management with alerts and reporting.',
    points: ['Product, supplier and purchase order management', 'Stock updates, low-stock alerts and inventory reports', 'SQL Server schemas, stored procedures and optimized queries'],
    stack: ['ASP.NET Core', 'C#', 'SQL Server', 'REST APIs'],
  },
];

export const publications = [
  { title: 'Artificial Intelligence (AI) based Nutrition Advisor using an App', venue: '2023 International Conference on Sustainable Computing and Smart Systems (ICSCSS)', date: 'Jun 17, 2023', isoDate: '2023-06-17', summary: 'An AI-driven app that recommends personalised nutrition and diet plans for healthier lifestyles.' },
  { title: 'Review on AI Based Diet Advisor', venue: 'International Journal of All Research Education & Scientific Methods (IJARESM)', date: 'Jun 13, 2023', isoDate: '2023-06-13', summary: 'A review of AI techniques used to build diet advisory systems and personalised food recommendations.' },
];

export const education = {
  school: 'G. H. Raisoni College of Engineering & Management, Pune',
  degree: 'Bachelor of Technology (B.Tech) in Computer Engineering',
  dates: 'Sept 2019 — July 2023',
  grade: 'CGPA 8.42',
};

export const services = [
  { title: 'Web Applications & APIs', icon: 'code', text: 'Custom business applications, SaaS products, admin panels and secure REST APIs with .NET and ASP.NET Core (or Java/Spring Boot), with React frontends.', tags: ['.NET', 'ASP.NET Core', 'React'] },
  { title: 'AI & LLM Integrations', icon: 'sparkles', text: 'Add AI to your product with OpenAI, Claude or Gemini: chat assistants, content generation, document workflows and automation.', tags: ['OpenAI', 'Claude', 'Gemini'] },
  { title: 'Cloud Architecture & DevOps', icon: 'cloud', text: 'Design, deploy and scale on Microsoft Azure or AWS: containers, CI/CD pipelines, storage and cost-efficient infrastructure.', tags: ['Azure', 'AWS', 'Docker'] },
  { title: 'Architecture & Modernization', icon: 'gauge', text: 'System design reviews, microservices, performance tuning, caching and migrating legacy apps to modern stacks.', tags: ['System design', 'Redis', 'Microservices'] },
];

export const process = [
  { step: '01', title: 'Discover', text: 'A free call to understand your goals, users and constraints.' },
  { step: '02', title: 'Plan', text: 'Clear scope, architecture, milestones and a fixed or hourly quote.' },
  { step: '03', title: 'Build', text: 'Weekly demos and clean, tested code you fully own.' },
  { step: '04', title: 'Launch & support', text: 'Deployment, documentation and post-launch support.' },
];

export const faqs = [
  { q: 'Is Akash Murumkar available for full-time roles?', a: 'Yes. Akash is open to Senior .NET Developer, Senior Software Engineer and Solution Architect roles in Pune (on-site or hybrid) and remote roles worldwide.' },
  { q: 'Can I hire Akash as a freelance developer?', a: 'Yes. Akash takes on freelance projects built primarily on .NET and ASP.NET Core, and also Java/Spring Boot, React, Azure and AWS, and AI integrations with OpenAI, Claude or Gemini.' },
  { q: 'What technologies does Akash work with?', a: 'C#, .NET, ASP.NET Core, ASP.NET MVC, React.js, Java, Spring Boot, REST APIs, microservices, AWS, Microsoft Azure, Docker, Redis, SQL Server, MySQL, PostgreSQL, MongoDB and LLM APIs.' },
  { q: 'Where is Akash based?', a: 'Pune, Maharashtra, India. He works with clients and teams across India and internationally, remotely.' },
];
