export interface Job {
  role: string; company: string; place: string; period: string; points: string[];
}
export interface Project {
  name: string; period?: string; stack: string; summary: string; link?: string;
}

export const PROFILE = {
  name: 'Pravalika Chada',
  title: 'Full Stack Developer',
  location: 'Toronto, ON',
  email: 'pravalikareddy.chada@gmail.com',
  linkedin: 'https://www.linkedin.com/in/pravalikareddychada',
  github: 'https://github.com/pravalikagnits',
  intro:
    'Full-stack developer with 7.5+ years of experience building enterprise web applications using Java, Angular, SQL, Spring Boot and Hibernate.',
  about: [
    'My front-end work centres on Angular, TypeScript and SCSS. On the back end I use Java, Spring Boot and Hibernate, plus SQL and stored procedures for reporting features that clients rely on.',
    'I have shipped in Agile teams, mentored four junior developers, and led a database migration from Oracle to PostgreSQL. I speak English, Telugu and Hindi.',
  ],
};

export const SKILLS: { group: string; items: string[] }[] = [
  { group: 'Front end', items: ['Angular', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'SCSS'] },
  { group: 'Back end', items: ['Java', 'Spring Boot', 'Hibernate', 'REST APIs', 'JAX-RS', 'Kafka'] },
  { group: 'Languages', items: ['Java', 'Kotlin', 'C#', 'Python', 'SQL'] },
  { group: 'Databases', items: ['SQL Server', 'Oracle SQL', 'PostgreSQL', 'MongoDB'] },
  { group: 'Tools', items: ['Git', 'Bitbucket', 'IntelliJ', 'Eclipse', 'Visual Studio', 'VS Code'] },
  { group: 'Process', items: ['Agile', 'SDLC'] },
];

export const JOBS: Job[] = [
  {
    role: 'Software Engineer', company: 'Xello', place: 'Toronto, ON', period: 'Feb 2025 – Present',
    points: [
      'Currently contributing to the development of TacoDorado, Xello’s new front-end architecture, built with Bootstrap and aligned with Xello’s design standards.',
      'Build Angular features for the XTrack team using component-based architecture and reusable UI patterns.',
      'Use OnPush change detection and Signals to cut rendering delays.',
      'Help develop the state indicators reporting tool, which tracks education and career-readiness indicators across multiple U.S. states.',
      'Write and tune SQL Server queries and stored procedures for client-facing reports, including the Colorado report and student advisement reports.',
      'Design back-end APIs in ASP.NET for core features and third-party integrations.',
    ],
  },
  {
    role: 'Student Researcher & Developer', company: 'Wimtach', place: 'Toronto, ON', period: 'May 2023 – Jan 2025',
    points: [
      'Designed Angular features that improved student engagement in the Student Feed project.',
      'Connected Angular components to REST APIs for real-time data exchange.',
      'Contributed new features to the Real Game project in a cross-functional R&D team.',
    ],
  },
  {
    role: 'Senior Full Stack Developer / Junior Developer', company: 'ADP', place: 'Hyderabad, India', period: 'Jul 2017 – Dec 2022',
    points: [
      'Helped modernize the performance management UI on ADP’s React-based metadata framework and Java back end.',
      'Led a new anniversary review plan and supported New Hire, PIP, Annual and Disciplinary plans.',
      'Introduced a Spring Boot microservice architecture to improve scalability and performance.',
      'Led the migration of core databases from Oracle to PostgreSQL with minimal downtime.',
      'Added video interviews to the recruitment module and multiple compensation types to compensation management.',
      'Added video interviews to the recruitment module.',
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    name: 'Performance Management System', period: '2021 – 2022', stack: 'React metadata framework · Spring Boot',
    summary: 'Five review plans (New Hire, PIP, Annual, Disciplinary, Anniversary) that make employee evaluations more consistent.',
  },
  {
    name: 'Compensation Management System', period: '2017 – 2022', stack: 'Java · SQL · Spring Boot microservices',
    summary: 'Played a key role in implementing critical compensation features and providing production support and maintenance, alongside performance-driven compensation options and the migration to microservices and PostgreSQL.',
  },
  {
    name: 'Admin Tool: UAT Copy', period: '2019 – 2020', stack: 'Data transfer tooling',
    summary: 'Moves client data into UAT environments so testing runs on realistic data without losing integrity.',
  },
  {
    name: 'Ham or Spam Classifier', stack: 'Python · Naive Bayes · NLP',
    summary: 'Classifies YouTube comments as ham or spam to support comment moderation.',
    link: 'https://github.com/pravalikagnits/HAM-OR-SPAM',
  },
];

export const EDUCATION = [
  { title: 'Advanced Diploma, Artificial Intelligence', place: 'Centennial College, Toronto', period: '2023 – 2024', note: 'GPA 4.43 / 4.5' },
  { title: 'B.Tech, Computer Science and Engineering', place: 'GNITS, Hyderabad', period: '2013 – 2017', note: '' },
];

export const CERTIFICATIONS = [
  'Angular (Intermediate), HackerRank',
  'SQL (Intermediate), HackerRank',
  'Angular Deep Dive: Beginner to Advanced, Udemy',
];
