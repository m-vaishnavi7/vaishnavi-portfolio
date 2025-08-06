// seed.js
const mongoose = require('mongoose');
require('dotenv').config();

const Social = require('./models/Social');
const Project = require('./models/Project');
const Experience = require('./models/Experience');
const Education = require('./models/Education');
const Certification = require('./models/Certification');
const Skill    = require('./models/Skill');

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('✅ Connected to MongoDB for seeding');

  // Clear old data
  await Social.deleteMany();
  await Project.deleteMany();
  await Experience.deleteMany();
  await Education.deleteMany();
  await Certification.deleteMany();
  await Skill.deleteMany();

  // Seed Socials
  await Social.create({
    firstName: 'Vaishnavi',
    lastName: 'Madhavaram',
    github: 'https://github.com/vaishnavim',
    linkedin: 'https://linkedin.com/in/vaishnavim',
    resume: 'https://drive.google.com/file/d/1AJLFwW3kREqokkzEg3CEaZDPm6o5nM-S/view?usp=share_link'
  });

  // Seed Projects
  await Project.create([
    {
      title: 'Sentiment Analysis Dashboard',
      description: 'A full‑stack app that lets users submit text, view transformer‑based sentiment scores, and track historical analyses through interactive charts—all secured with JWT authentication and encrypted credentials.',
      techStack: [
        { name: 'React',       iconKey: 'FaReact'},
        { name: 'Node.js',    iconKey: 'FaNode'},
        { name: 'PostgreSQL', iconKey: 'BiLogoPostgresql' },
        {name: 'Hugging Face', iconKey:'SiHuggingface'}, 
      ],
      githubLink: 'https://github.com/vaishnavim/sentiment-dashboard',
      liveLink: 'https://sentiment-analysis-app.vercel.app'
    },
    {
      title: 'Multi‑Hop QA with Adaptive Retrieval',
      description: 'An advanced QA system that chains 3–4 reasoning hops via adaptive retrieval, entropy‑based pruning, and confidence‑driven early stopping—no model fine‑tuning required—boosting accuracy on MQuAKE benchmarks.',
      techStack: [
        { name: 'Python',     iconKey: 'FaPython'     }, 
        {name: 'OpenAI', iconKey: 'SiOpenai'},
        {name: 'Hugging Face', iconKey:'SiHuggingface'}
      ],
      githubLink: 'https://github.com/vaishnavim/political-event-forecasting',
      liveLink: ''
    },
    {
      title: 'Political Event Forecasting with GDELT & GPT',
      description: 'An LLM‑powered forecasting pipeline aggregating 300 days of GDELT data to generate weekly summaries and predict protests, strikes, and attacks with >93% precision, using prompt‑based methods with post‑hoc calibration.',
      techStack: [
        { name: 'Python',     iconKey: 'FaPython'     }, 
        {name: 'OpenAI', iconKey: 'SiOpenai'},
        { name: 'Pandas',       iconKey: 'SiPandas'}
      ],
      githubLink: 'https://github.com/vaishnavim/sentiment-dashboard',
      liveLink: 'https://sentiment-analysis-app.vercel.app'
    },
    {
      title: 'Multi‑Agent LLM Game Automation using CrewAI',
      description: 'A multi‑agent framework orchestrating GPT‑4 agents to automate 90% of a stealth‑action HTML5 card game’s development—from asset creation to UI design and gameplay logic—via prompt engineering and agent chaining.',
      techStack: [
        { name: 'JavaScript', iconKey: 'DiJavascript1'},
        { name: 'HTML',       iconKey: 'DiHtml5'      },
        {name: 'OpenAI', iconKey: 'SiOpenai'}
      ],
      githubLink: 'https://github.com/vaishnavim/political-event-forecasting',
      liveLink: ''
    },
    {
      title: 'AI Pathfinding – Bot and Aliens Maze',
      description: 'A maze simulator applying A* pathfinding on a 35×35 grid and a Bayesian Belief Network for decision‑making, achieving 85% rescue success while outpacing DFS/BFS by +40% accuracy.',
      techStack: [
        { name: 'Python',     iconKey: 'FaPython'     }
      ],
      githubLink: 'https://github.com/vaishnavim/sentiment-dashboard',
      liveLink: 'https://sentiment-analysis-app.vercel.app'
    },
    {
      title: 'Gamer Churn Predictor',
      description: 'An LSTM‑based model predicting player churn with 98.6% accuracy, accompanied by EDA (correlation analysis, t‑tests) and confusion‑matrix validation to surface key churn drivers.',
      techStack: [
        { name: 'Python',     iconKey: 'FaPython'     },
        {name: 'TensorFlow', iconKey: 'SiTensorflow'},
        { name: 'Pandas',       iconKey: 'SiPandas'}
      ],
      githubLink: 'https://github.com/vaishnavim/political-event-forecasting',
      liveLink: ''
    },
    {
      title: 'Abstractive Text Summarization',
      description: 'A Flask web app that generates concise summaries using Seq2Seq BLSTM/LSTM models with transfer learning, cutting manual editing by 70% and boosting ROUGE scores by 15%.',
      techStack: [
        { name: 'Python',     iconKey: 'FaPython'     },
        {name: 'TensorFlow', iconKey: 'SiTensorflow'},
        {name: 'Hugging Face', iconKey:'SiHuggingface'}
      ],
      githubLink: 'https://github.com/vaishnavim/political-event-forecasting',
      liveLink: ''
    },
    {
      title: 'Personal Portfolio Website',
      description: 'A fully‑dynamic, full‑stack portfolio that fetches all content (projects, experience, education, certifications, skills) from a MongoDB backend via a clean Express API, and features an interactive contact form powered by Nodemailer and JWT‑secured endpoints.',
      techStack: [
        { name: 'React',       iconKey: 'FaReact'}, 
        {name: 'Tailwind CSS', iconKey: 'SiTailwindcss'},
        { name: 'Node.js',    iconKey: 'FaNode'},
        { name: 'Express.js',  iconKey: 'SiExpress' },
        { name: 'MongoDB',    iconKey: 'SiMongodb'    },
      ],
      githubLink: 'https://github.com/m-vaishnavim/portfolio-website',
      liveLink: 'https://m-vaishnavim.vercel.app'
    }

  ]);

  // Seed Experience
  await Experience.create([

    {
      company: 'LTIMindtree',
      location: 'Hyderabad, India',
      position: 'Software Engineer Intern',
      duration: 'Aug 2021 – Oct 2021',
      description: [
        'Migrated a banking application database from Oracle to PostgreSQL, rewriting and indexing 100+ SQL queries using JPA and improved query performance by 40%.', 
        'Optimized 100+ slow-performing PostgreSQL queries, leading to a 20% reduction in average API response times.'
      ]
    },
    {
      company: 'LTIMindtree',
      location: 'Hyderabad, India',
      position: 'Senior Software Engineer',
      duration: 'Nov 2021 – Dec 2023',
      description: ['Modernized a banking platform by migrating legacy Java 6 to Java 11 and Spring Boot, improving code maintainability, system stability, and performance.',
            'Refactored 30+ Spring Batch jobs to reconcile daily financial transactions, improving accuracy & ensuring regulatory compliance.',
            'Migrated monolithic SOAP services into RESTful microservices using Java, Spring Boot, and Hibernate, reducing code complexityby 25% and enabling horizontal scalability.',
            'Led the containerization of microservices using Docker and orchestrated deployments on Kubernetes and Red Hat OpenShift, cutting deployment effort by 40% and simplifying rollbacks.',
            'Upgraded CI/CD processes using Jenkins and Git, shortening release cycles by 30% while maintaining build stability and test coverage using JUnit and SonarQube.',
            'Rebuilt 20+ JSP views using ReactJS, with enhanced frontend performance, code modularity, and reduced UI defects by 35%.',
            'Mentored junior developers through code reviews, pair programming, and technical guidance, fostering a culture of clean code and engineering best practices in a fast-paced Agile team of six.' 
        ]
    }
  ]);

  // Seed Education
  await Education.create([
    {
      institution: 'Rutgers University',
        location: 'New Brunswick, NJ, USA',
      degree: 'MS in Computer Science',
      duration: 'Jan 2024 – Dec 2025',
      description: 'Data Structures & Algorithms, Artificial Intelligence, Data Analytics, AI in Visual Computing, NLP'
    },
    {
      institution: 'MGIT, Hyderabad',
        location: 'Hyderabad, India',
      degree: 'B.Tech in Computer Science',
      duration: '2017 – 2021',
      description: 'Data Structures & Algorithms, Artificial Intelligence, Data Analytics, AI in Visual Computing, NLP'
    }
  ]);

  // Seed Certifications
  await Certification.create([
    {
      title: 'Oracle Certified Java Programmer',
      issuer: 'Oracle',
      issueDate: '2020-05',
      credentialLink: 'https://www.credly.com/oracle-java-cert'
    },
    {
      title: 'Machine Learning',
      issuer: 'Coursera – Andrew Ng',
      issueDate: '2021-03',
      credentialLink: 'https://coursera.org/certificate/ml-andrew-ng'
    }
  ]);

  await Skill.create([
  {
    category:   'Languages',
    skills: [
      { name: 'Java',       iconKey: 'FaJava'       },
      { name: 'C++',        iconKey: 'SiCplusplus'  },
      { name: 'Python',     iconKey: 'FaPython'     },
      { name: 'JavaScript', iconKey: 'DiJavascript1'},
      { name: 'HTML',       iconKey: 'DiHtml5'      },
    ],
  },
  {
    category:   'Frameworks & Libraries',
    skills: [
      { name: 'Spring Boot', iconKey: 'BiLogoSpringBoot'      },
      { name: 'Hibernate',   iconKey: 'SiHibernate'        }, // fallback
      { name: 'React',       iconKey: 'FaReact'       },
      { name: 'Express.js',  iconKey: 'SiExpress' },
      { name: 'TensorFlow',   iconKey: 'SiTensorflow'}, // fallback
      { name: 'PyTorch',      iconKey: 'SiPytorch'     }, // fallback
      { name: 'Bootstrap',    iconKey: 'FaBootstrap'  },
    ],
  },
  {
    category:   'Dev Tools',
    skills: [
      { name: 'Git',        iconKey: 'FaGit'        },
      { name: 'Kubernetes', iconKey: 'SiKubernetes' },
      { name: 'Docker',     iconKey: 'SiDocker'     },
      { name: 'AWS',        iconKey: 'FaAws'        },
      { name: 'MySQL',      iconKey: 'SiMysql'      },
      { name: 'PostgreSQL', iconKey: 'BiLogoPostgresql' },
      { name: 'MongoDB',    iconKey: 'SiMongodb'    },
      { name: 'Node.js',    iconKey: 'FaNode'},
    ],
  },
]);

  console.log('🌱 Dummy data seeded successfully!');
  mongoose.disconnect();
});

