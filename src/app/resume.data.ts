export const profile = {
  name: 'Sangram Behera',
  role: 'Software Developer',
  email: 'mail.sbsangram@gmail.com',
  location: 'Bhubaneswar, India',
  experience: '4 Years 2 Months',
  linkedin: 'https://www.linkedin.com/in/sangram-behera22',
  linkedinLabel: 'linkedin.com/in/sangram-behera22',
  summary:
    'Innovative and detail-oriented Full Stack Developer with over 4 years of experience in backend and full-stack web development, specializing in Node.js, Express.js, TypeScript, and JavaScript. Skilled in developing scalable web applications, designing RESTful APIs, and implementing Layered Architecture (Controller-Service-Model) to build maintainable and robust backend solutions. Experienced in database design, query optimization, and ORM technologies, including Sequelize, with hands-on experience in PostgreSQL, MySQL, and MongoDB. Proficient in implementing secure applications using JWT authentication, authorization, and role-based access control (RBAC). Experienced in frontend development using Angular, JavaScript, and TypeScript, along with application deployment using AWS, Linux, Docker, Nginx, and CI/CD pipelines.',
};

export const experience = [
  {
    role: 'Software Developer',
    company: 'SAIntellect Solutions',
    period: 'Nov 2023 - Present',
    points: [
      'Developed and deployed scalable backend services and RESTful APIs using Node.js, Express.js, Laravel, and TypeScript for high-concurrency web applications.',
      'Designed and optimized relational and NoSQL databases using PostgreSQL, MySQL, and MongoDB. Implemented Redis for session management and caching to improve API response times.',
      'Implemented API security mechanisms, including JWT authentication, OAuth 2.0, rate limiting, and Role-Based Access Control (RBAC).',
      'Developed unit test suites using Jest and created API documentation with OpenAPI/Swagger to improve code quality and integration efficiency.',
      'Managed and deployed applications on AWS using EC2, S3, and SQS. Worked with Docker and Linux environments, and configured GitHub Actions CI/CD pipelines, PM2, Apache, and Nginx for application deployment, process management, and web server configuration.',
    ],
  },
  {
    role: 'Junior Software Developer',
    company: 'SAIntellect Solutions',
    period: 'Nov 2022 - Nov 2023',
    points: [
      'Assisted in developing and maintaining RESTful APIs using Laravel and Node.js with Express.js.',
      'Worked on API routes, controllers, middleware, and business logic under the guidance of senior developers.',
      'Wrote and optimized database queries using MySQL, PostgreSQL, and MongoDB, working with Sequelize ORM and Laravel Eloquent ORM for efficient database operations.',
      'Performed API testing using Postman, fixed backend bugs, and resolved API integration issues.',
      'Participated in Agile team meetings, code reviews, and application deployment activities using GitHub Actions.',
    ],
  },
];

export const projects = [
  {
    name: 'Lynkxs',
    subtitle: 'B2B Marketplace',
    duration: '4 Months',
    points: [
      'Developed comprehensive RESTful APIs using Express.js to facilitate seamless marketplace operations.',
      'Implemented Role-Based Access Control (RBAC) to manage permissions for Admin, Buyers, Suppliers, and Agents.',
      'Engineered buyer and supplier management modules with distinct user access controls.',
      'Designed and executed an agent-based communication workflow, routing all buyer-supplier interactions through platform agents.',
      'Integrated WebSocket technology to enable real-time communication and instant updates.',
      'Created deal management workflows to monitor negotiation stages and finalize successful transactions.',
      'Developed commission management system to accurately record commissions upon deal completion.',
      'Designed and optimized MySQL database schemas and relationships leveraging Sequelize ORM for efficient data management.',
      'Collaborated closely with Next.js frontend developers to integrate backend APIs, ensuring robust and smooth application performance.',
    ],
  },
  {
    name: 'RingCompany',
    subtitle: 'E-Commerce Platform',
    duration: '4 Months',
    points: [
      'Developed REST APIs for generating STL files based on user-provided design details, integrating with a standalone STL generation program using shell scripts.',
      'Implemented AWS SQS to queue and process STL generation requests asynchronously, enhancing request handling and workload management.',
      'Integrated AWS S3 to store generated files and utilized CloudFront for efficient delivery to users.',
      'Contributed to frontend development using Angular and RxJS, managing asynchronous data for a seamless user experience.',
    ],
  },
  {
    name: 'ACCRM',
    subtitle: 'Retail CRM & Business Management Platform',
    duration: '4 Months',
    points: [
      'Designed database models and developed REST APIs for authentication, user management, inventory, quotations, and sales modules.',
      'Developed backend APIs to support business analytics and reporting.',
      'Implemented Role-Based Access Control (RBAC) to manage user permissions and enhance application security.',
      'Configured and maintained GitHub Actions CI/CD pipelines for backend application deployment on AWS EC2.',
    ],
  },
  {
    name: 'MyGoalZ',
    subtitle: 'Social Media Platform',
    duration: '6 Months',
    points: [
      'Developed RESTful APIs using Node.js and Express.js for user registration, onboarding, authentication, and social interactions.',
      'Implemented real-time one-to-one and group chat functionality using Socket.IO for instant messaging and communication.',
      'Designed and developed chat-related REST APIs using PostgreSQL and Sequelize ORM, with Redis caching to boost application performance.',
      'Developed unit tests using Jest to ensure API functionality, code quality, and reliability.',
      'Maintained OpenAPI/Swagger documentation to facilitate API integration and improve developer collaboration.',
    ],
  },
  {
    name: 'Orican System',
    subtitle: 'After-Sales Service Management CRM',
    duration: '5 Months',
    points: [
      'Developed robust backend RESTful APIs using Node.js and Express.js for a CRM application to streamline after-sales service management for printing machines.',
      'Engineered four core modules Admin, BPO, Engineer (Technician), and Supervisor with comprehensive role-based access control (RBAC) to ensure secure and tailored user experiences.',
      'Created and optimized APIs for inventory management, customer call tracking, and automated reminder call functionalities to enhance operational efficiency.',
      'Implemented dynamic technician assignment and reassignment workflows to effectively manage and track customer service requests.',
      'Designed and enforced admin approval and rejection workflows for validating submitted service reports, ensuring quality control and accountability.',
      'Architected and maintained MySQL databases using Sequelize ORM, developing efficient database models, associations, and complex query logic for optimal data integrity and performance.',
    ],
  },
];

export const skillGroups = [
  {
    title: 'Backend development',
    skills: [
      'Node.js',
      'Express.js',
      'Laravel',
      'TypeScript',
      'JavaScript',
      'RESTful APIs',
      'Layered Architecture',
      'Controllers & Middleware',
    ],
  },
  {
    title: 'Databases & caching',
    skills: [
      'MySQL',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Sequelize ORM',
      'Laravel Eloquent ORM',
      'Query Optimization',
      'Database Design',
    ],
  },
  {
    title: 'Cloud & infrastructure',
    skills: [
      'AWS',
      'EC2',
      'S3',
      'SQS',
      'CloudFront',
      'Docker',
      'Linux',
      'Nginx',
      'Apache',
      'PM2',
    ],
  },
  {
    title: 'Testing & delivery',
    skills: [
      'Git',
      'GitHub',
      'GitHub Actions',
      'CI/CD',
      'Unit Testing',
      'Jest',
      'Postman',
      'OpenAPI/Swagger',
      'Agile',
      'Code Reviews',
    ],
  },
  {
    title: 'Frontend development',
    skills: ['Angular', 'RxJS', 'JavaScript', 'TypeScript'],
  },
  {
    title: 'Security & access',
    skills: [
      'JWT Authentication',
      'OAuth 2.0',
      'RBAC',
      'Rate Limiting',
      'Authentication',
      'Authorization',
    ],
  },
  {
    title: 'Real-time & integrations',
    skills: ['WebSockets', 'Socket.IO', 'REST API Integration', 'Shell Scripts'],
  },
];
