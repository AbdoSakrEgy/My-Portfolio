import { Injectable } from '@angular/core';

export interface Project {
  name: string;
  roles?: string[];
  description: string;
  tools: string[];
  projectImage: string;
  projectGithub: string;
  projectLink: string;
}

export interface Experience {
  date: string;
  title: string;
  companies: { name: string; url: string }[];
  certificate?: string;
}
export interface CareerProject {
  title: string;
  url: string;
  description: string;
  tools: string;
}
export interface Education {
  date: string;
  degree: string;
  school: string;
  certificates?: { name: string; url: string }[];
}
export interface Certification {
  year: string;
  title: string;
  org: string;
  certificate?: string;
}
export interface Skill {
  name: string;
  icon?: string;
}
export interface SkillGroup {
  name: string;
  skills: Skill[];
}
export interface AboutInfo {
  name: string;
  value: string;
}

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  readonly screenProfile = {
    name: 'Abdulrahim Sakr',
    title: 'Software Engineer',
  };

  getExperience(): Experience[] {
    return [
      {
        date: 'Jan 2026 – Present',
        title: 'Full Stack Developer / Full time',
        companies: [
          {
            name: 'The National Company For SW Engineering and Information Technology - NIT',
            url: 'https://www.nitg-eg.com/ar',
          },
        ],
      },
      {
        date: 'Jun 2026 – Oct 2026',
        title: 'Freelancer / Part time',
        companies: [
          {
            name: 'elkhomasiyamotors',
            url: 'https://www.elkhomasiyamotors.com/',
          },
        ],
      },
      {
        date: 'Nov 2026 – Present',
        title: 'Technical Content Creator / Part time',
        companies: [
          { name: 'YouTube', url: 'https://www.youtube.com/@devmode.tech.01' },
          { name: 'TikTok', url: 'https://www.tiktok.com/@devmode.tech.01' },
        ],
      },
    ];
  }

  getInternships(): Experience[] {
    return [
      {
        date: 'Oct 2026 – Present',
        title: 'Diploma / Advanced Back-end Node.js',
        companies: [
          {
            name: 'Elevate',
            url: 'https://www.linkedin.com/company/elevatecheg/posts/',
          },
        ],
      },
      {
        date: 'Jul 2025 – Dec 2025',
        title: 'Intensive Training Program / Full Stack MEARN Developer track',
        companies: [
          {
            name: 'Information Technology Institute (ITI), Tanta branch',
            url: 'https://iti.gov.eg/home',
          },
        ],
      },
      {
        date: 'Apr 2025 – Nov 2025',
        title: 'Diploma / Back-end Node.js',
        companies: [
          {
            name: 'Route IT Center',
            url: 'https://www.linkedin.com/company/routeacademy/posts/?feedView=all',
          },
        ],
      },
      {
        date: 'Mar 2021 – Sep 2021',
        title: 'Internship / Front-end React',
        companies: [
          {
            name: 'EBDAA Company',
            url: 'https://www.linkedin.com/company/mega-dev1/posts/?feedView=all',
          },
        ],
      },
    ];
  }

  getSelfStudy(): CareerProject[] {
    return [
      {
        title: 'hunters-ijdc',
        url: 'https://hunters-ijdc.vercel.app/home',
        description: 'A private app for IJDC.',
        tools: 'ReactJS, NextJS, Tailwind CSS, React Suite',
      },
      {
        title: 'InfoViewer',
        url: 'https://abdosakregy.github.io/InfoViewer/',
        description:
          'A responsive app for viewing and managing personal data and comments.',
        tools: 'ReactJS, Tailwind CSS, React Suite',
      },
      {
        title: 'abdulrahimSakr-personal-website',
        url: 'https://abdosakregy.github.io/abdulrahimSakr-personal-website/',
        description: 'A personal portfolio showcasing 10+ projects.',
        tools: 'ReactJS, Daisy UI, Tailwind CSS',
      },
      {
        title: 'BusinessManagement-admin',
        url: 'https://business-management-admin.vercel.app/dashboard',
        description: 'A business management dashboard.',
        tools: 'Angular, Angular Material, Tailwind CSS, RESTful APIs',
      },
      {
        title: 'My-Portfolio',
        url: 'https://my-portfolio-ten-mu-47.vercel.app/',
        description: 'A portfolio for personal projects.',
        tools: 'Angular, Angular Material, Tailwind CSS',
      },
      {
        title: 'InfoViewer-2',
        url: 'https://infoviewer-2.netlify.app/InfoViewer-2',
        description:
          'A responsive app for viewing and managing personal data and comments.',
        tools: 'Angular, Angular Material, Tailwind CSS',
      },
    ];
  }

  getEducation(): Education[] {
    return [
      {
        date: '2020 - 2023',
        degree: "Bachelor's degree",
        school: 'Computers and Informatics - Tanta University - Egypt',
        certificates: [
          {
            name: 'certificate',
            url: 'https://drive.google.com/file/d/1fCp-zR4yhHN8mEExUTHmAaQO5AjtZZqr/view?usp=drive_link',
          },
        ],
      },
      {
        date: '2017 - 2019',
        degree: 'High school diploma',
        school: 'ElShaheed Ahmed Nabil School- Egypt',
        certificates: [
          {
            name: 'certificate 1',
            url: 'https://drive.google.com/file/d/1dFxtH-zjZ4HBshs6sgvFS819AhQsW8aL/view?usp=drive_link',
          },
          {
            name: 'certificate 2',
            url: 'https://drive.google.com/file/d/18reSV3MomtVeHYHSHJ61MuYyP_bgJH_3/view?usp=drive_link',
          },
        ],
      },
      {
        date: '2014 - 2016',
        degree: 'Mid School degree',
        school: 'Major General AlAzab Saad School - Egypt',
      },
    ];
  }

  getCertifications(): Certification[] {
    return [
      {
        year: '2026',
        title: 'English Language Premed 1',
        org: 'GateWay',
        certificate:
          'https://drive.google.com/file/d/1N65qxuY8yTLQs6nSJZ7dg4EFlwIl3dp7/view?usp=sharing',
      },
      {
        year: '2026',
        title: 'English Language Beg 3',
        org: 'GateWay',
        certificate:
          'https://drive.google.com/file/d/1XzQ8CaVGX_0KgrI2DmTga64je6a4P_iP/view?usp=sharing',
      },
      {
        year: '2026',
        title: 'English Language Beg 2',
        org: 'GateWay',
        certificate:
          'https://drive.google.com/file/d/1GSgeNoQnYi3INg-JSjh22eUGsagAoJJL/view?usp=drive_link',
      },
      {
        year: '2025',
        title: 'Full Stack MEARN Developer',
        org: 'ITI',
      },
      {
        year: '2025',
        title: 'Back-end (Node JS) diploma',
        org: 'Route',
        certificate:
          'https://drive.google.com/file/d/1P6iSg2Qkb0jx8drt-8dUhBs1EWVnRi8_/view?usp=drive_link',
      },
      {
        year: '2025',
        title: 'Secure Software Development Lifecycle (SSDLC)',
        org: 'MaharaTech',
        certificate:
          'https://drive.google.com/file/d/1MR2wtC86Exf-tuc08SiPZq-pbb-AoE2J/view?usp=sharing',
      },
      {
        year: '2025',
        title: 'Getting started as a freelancer (Mostaql)',
        org: 'MaharaTech',
        certificate:
          'https://drive.google.com/open?id=1kELM6xanKhnt8v_bE0BKzdhgRj6N6n0l&usp=drive_fs',
      },
      {
        year: '2025',
        title: 'Getting started as a freelancer (khamsat)',
        org: 'MaharaTech',
        certificate:
          'https://drive.google.com/open?id=1KqhA83cNSnUR_RGIFo9QEjHS2XSr-KgY&usp=drive_fs',
      },
      {
        year: '2025',
        title: 'Getting started as a freelancer (Upwork)',
        org: 'MaharaTech',
        certificate:
          'https://drive.google.com/open?id=1CvO-ChVYbPIU-mxAjTFaCaW3gS01o31R&usp=drive_fs',
      },
      {
        year: '2025',
        title: 'Freelancing Basics',
        org: 'MaharaTech',
        certificate:
          'https://drive.google.com/file/d/1CxFLdSm6BWeojwROyR0CHvxuWj6u7EJy/view?usp=sharing',
      },
      {
        year: '2025',
        title: 'Angular',
        org: 'Sololearn',
        certificate:
          'https://drive.google.com/file/d/1r_mnQyN99IJh948nxZEZ82Ueuba9sUJI/view?usp=sharing',
      },
      {
        year: '2025',
        title: 'AI Vibes Hackathon',
        org: 'Appout',
        certificate:
          'https://drive.google.com/file/d/1HjSD-g9yHQDwWCC-KDDu1p-zthaCS_EU/view?usp=drive_link',
      },
      {
        year: '2021',
        title: 'ReactJS',
        org: 'MaharaTech',
        certificate:
          'https://drive.google.com/open?id=19mtmVYVRJ7JYPnUe9dEPEg1gD9-smnGR&usp=drive_fs',
      },
      {
        year: '2021',
        title: 'Frontend ReactJS',
        org: 'EBDAA',
        certificate:
          'https://drive.google.com/open?id=1P58YHFc3vq8D0Yyd5qAZo27yieHNY043&usp=drive_fs',
      },
    ];
  }

  getSkills(): SkillGroup[] {
    return [
      {
        name: 'Programming Basics',
        skills: [
          { name: 'Concept of Programming' },
          { name: 'OOP' },
          { name: 'Data Structure' },
          { name: 'Algorithm' },
          { name: 'Problem Solving' },
          { name: 'Design Pattern' },
        ],
      },
      {
        name: 'Backend',
        skills: [
          { name: 'TypeScript' },
          { name: 'NodeJS', icon: 'simpleNodedotjs' },
          { name: 'ExpressJS', icon: 'simpleExpress' },
          { name: 'NestJS', icon: 'simpleNestjs' },
          { name: 'RESTful APIs' },
          { name: 'GraphQL', icon: 'simpleGraphql' },
          { name: 'SQL' },
          { name: 'NoSQL' },
          { name: 'MongoDB', icon: 'simpleMongodb' },
          { name: 'MySQL', icon: 'simpleMysql' },
          { name: 'Sequelize ORM', icon: 'simpleSequelize' },
          { name: 'Prisma ORM' },
          { name: 'Mongoose ODM', icon: 'simpleMongoose' },
          { name: 'Nodemailer' },
          { name: 'Multer' },
          { name: 'Socket.IO' },
          { name: 'Redis' },
          { name: 'GenAI', icon: 'simpleGooglegemini' },
        ],
      },
      {
        name: 'Frontend',
        skills: [
          { name: 'HTML' },
          { name: 'CSS' },
          { name: 'JavaScript' },
          { name: 'ReactJS', icon: 'ionLogoReact' },
          { name: 'Redux Toolkit', icon: 'simpleRedux' },
          { name: 'NextJS', icon: 'simpleNextdotjs' },
          { name: 'Daisy UI', icon: 'simpleDaisyui' },
          { name: 'React Suite' },
          { name: 'Jasmine' },
          { name: 'Bootstrap', icon: 'simpleBootstrap' },
          { name: 'SASS' },
          { name: 'Tailwind CSS', icon: 'simpleTailwindcss' },
          { name: 'Angular', icon: 'ionLogoAngular' },
          { name: 'NGRX', icon: 'simpleNgrx' },
          { name: 'NGX-Translate' },
          { name: 'Angular Material' },
        ],
      },
      {
        name: 'Tools & Platforms',
        skills: [
          { name: 'Git', icon: 'bootstrapGit' },
          { name: 'GitHub', icon: 'simpleGithub' },
          { name: 'Docker' },
          { name: 'Postman', icon: 'simplePostman' },
          { name: 'AWS' },
          { name: 'Google Cloud Console' },
          { name: 'Cloudflare' },
          { name: 'CleverCloud', icon: 'simpleClevercloud' },
          { name: 'Cloudinary', icon: 'simpleCloudinary' },
          { name: 'Redis Cloud' },
          { name: 'Redis Insight' },
          { name: 'phpMyAdmin', icon: 'simplePhpmyadmin' },
          { name: 'MongoDB Compass' },
          { name: 'dbdiagram.io' },
          { name: 'Moodle (Open Source, PHP)', icon: 'simpleMoodle' },
          { name: 'VdoCipher' },
          { name: 'Jitsi' },
          { name: 'BroadNet' },
          { name: 'Stripe' },
          { name: 'Paymob' },
          { name: 'Kashier' },
          { name: 'Fawaterk' },
          { name: 'Google AI Studio' },
          {
            name: 'Generative AI for Web Developers',
            icon: 'simpleGooglegemini',
          },
          { name: 'Google Search Console' },
          { name: 'Bing Webmaster' },
          { name: 'OpenSEO' },
          { name: 'Figma', icon: 'simpleFigma' },
          { name: 'Adobe XD', icon: 'hugeAdobeXd' },
          { name: 'Notion' },
          { name: 'Jira' },
          { name: 'ClickUp' },
          { name: 'Slack' },
        ],
      },
      {
        name: 'Soft Skills',
        skills: [
          { name: 'Adaptability' },
          { name: 'Problem Solving' },
          { name: 'Collaboration' },
          { name: 'Communication' },
          { name: 'Software Documentation', icon: 'simpleMdbook' },
          { name: 'Business Analysis' },
        ],
      },
    ];
  }

  getAboutMe() {
    return {
      description:
        'Software Engineer specializing in NodeJS, NestJS, React, NextJS, Angular and Moodle, with a strong Backend focus. Experienced in building scalable APIs and secure applications. Use AI tools to improve development workflows.',
      info: [
        { name: 'Name', value: 'Abdulrahim Sakr' },
        { name: 'Nationality', value: 'Egyptian' },
        { name: 'Military Status', value: 'Completed' },
        { name: 'Languages', value: 'Arabic, English' },
        // { name: 'Experience', value: '+1 Year' },
        // { name: 'Freelance', value: 'Available' },
        { name: 'Phone', value: '(+20) 1007137667' },
        { name: 'Email', value: 'abdulrahimsakr01@gmail.com' },
      ],
    };
  }

  getProjects(): Project[] {
    return [
      {
        name: 'Nifala',
        roles: ['Frontend Development', 'Backend Development'],
        description:
          'An e-commerce platform allowing customers to browse products and track deliveries.',
        tools: ['NextJS', 'NodeJS', 'MySQL', 'GenAI'],
        projectImage: '../../../assets/ProjectsImage/Nifala.png',
        projectGithub: '',
        projectLink: 'https://nifala.com/ar',
      },
      {
        name: 'BENU',
        roles: [
          'Software Documentation',
          'UI/UX Design',
          'Frontend Development',
          'Backend Development',
        ],
        description:
          'An e-learning platform built on Moodle for managing courses, learners, and educational content.',
        tools: ['Moodle', 'MySQL'],
        projectImage: '../../../assets/ProjectsImage/Benu.png',
        projectGithub: '',
        projectLink: 'https://www.benueg.com/',
      },
      {
        name: 'London Academy for Excellence',
        roles: [
          'Software Documentation',
          'Frontend Development',
          'Backend Development',
        ],
        description:
          'An e-learning platform built on Moodle for managing courses, learners, and educational content.',
        tools: ['Moodle', 'MySQL', 'GenAI', 'Cloudflare'],
        projectImage: '../../../assets/ProjectsImage/LAE.png',
        projectGithub: '',
        projectLink: 'https://www.laeuk.com/',
      },
      {
        name: 'EAAC',
        roles: [
          'Software Documentation',
          'Frontend Development',
          'Backend Development',
        ],
        description:
          'An e-learning platform built on Moodle for managing courses, learners, and educational content.',
        tools: ['Moodle', 'MySQL', 'GenAI', 'Cloudflare'],
        projectImage: '../../../assets/ProjectsImage/EAAC.jpeg',
        projectGithub: '',
        projectLink: 'https://eaac-learning.com/',
      },
      {
        name: 'TawreedatGo',
        roles: [
          'Software Documentation',
          'UI/UX Design',
          'Frontend Development',
          'Backend Development',
        ],
        description:
          'A delivery platform connecting customers, merchants and couriers, offering delivery management.',
        tools: ['NextJS', 'NodeJS', 'MySQL'],
        projectImage: '../../../assets/ProjectsImage/TawreedatGo.webp',
        projectGithub: '',
        projectLink:
          'https://play.google.com/store/apps/details?id=com.nit.tawreedat.go',
      },
      {
        name: 'NIT Meet',
        roles: ['Frontend Development', 'Backend Development'],
        description:
          'A video conferencing platform designed for online meetings and real-time communication.',
        tools: ['NextJS', 'NodeJS', 'MySQL'],
        projectImage: '../../../assets/ProjectsImage/NIT Meet.png',
        projectGithub: '',
        projectLink:
          'https://play.google.com/store/apps/details?id=com.nit.meet&hl=ar',
      },
      {
        name: 'NIT portfolio site',
        roles: ['SEO Optimization', 'Frontend Development'],
        description: 'A company website showcasing its services and projects.',
        tools: [
          'NextJS',
          'Cloudflare',
          'Google Search Console',
          'Bing Webmaster',
          'OpenSEO',
        ],
        projectImage: '../../../assets/ProjectsImage/NIT Portfolio Site.png',
        projectGithub: '',
        projectLink: 'https://www.nitg-eg.com/ar',
      },
      {
        name: 'Elkhomasiya Motors',
        roles: [
          'Business Analysis',
          'Software Documentation',
          'UI/UX Design',
          'Frontend Development',
          'Backend Development',
        ],
        description:
          'An e-commerce platform allowing customers to browse products.',
        tools: ['NextJS', 'NodeJS', 'MongoDB'],
        projectImage: '../../../assets/ProjectsImage/elkhomasiyamotors.png',
        projectGithub: '',
        projectLink: 'https://www.elkhomasiyamotors.com/',
      },
      {
        name: 'ImaginoApp',
        roles: [
          'Business Analysis',
          'Software Documentation',
          'Backend Team Lead',
          'Backend Development',
        ],
        description:
          'AI-driven image generation and transformation with a simple, efficient workflow.',
        tools: ['NodeJS', 'MongoDB', 'GenAI'],
        projectImage: '../../../assets/ProjectsImage/ImaginoApp.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/ImaginoApp',
        projectLink: 'https://imagino-zeta.vercel.app/en',
      },
      {
        name: 'PriceTrackerApp',
        roles: [
          'Business Analysis',
          'Software Documentation',
          'Backend Team Lead',
          'Backend Development',
        ],
        description:
          'AI-powered product price history tracker for e-commerce apps.',
        tools: ['NodeJS', 'MongoDB', 'GenAI'],
        projectImage: '../../../assets/ProjectsImage/NodeJS2.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/PriceTrackerApp',
        projectLink: '',
      },
      {
        name: 'ECommerceApp',
        roles: ['Backend Development'],
        description:
          'An e-commerce backend where users manage orders and sellers handle.',
        tools: ['NodeJS', 'MongoDB'],
        projectImage: '../../../assets/ProjectsImage/NodeJS2.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/ECommerceApp',
        projectLink: '',
      },
      {
        name: 'MobileXpress',
        roles: ['Frontend Development'],
        description:
          'An e-commerce frontend where users manage orders and sellers handle.',
        tools: ['HTML', 'CSS', 'JS', 'Bootstrap'],
        projectImage: '../../../assets/ProjectsImage/MobileXpress.jpeg',
        projectGithub: 'https://github.com/AbdoSakrEgy/MobileXpress',
        projectLink: 'https://mobile-xpress.vercel.app/index.html',
      },
      {
        name: 'ShopzyApp',
        roles: ['Backend Development'],
        description:
          'A scalable e-commerce app for featuring products, carts, orders, and secure user management.',
        tools: ['NestJS', 'MongoDB'],
        projectImage: '../../../assets/ProjectsImage/NodeJS2.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/ShopzyApp',
        projectLink: '',
      },
      {
        name: 'SocialApp',
        roles: ['Backend Development'],
        description:
          'A social media backend featuring authentication, posts, comments, and real-time chat.',
        tools: ['NodeJS', 'MongoDB', 'GraphQL'],
        projectImage: '../../../assets/ProjectsImage/NodeJS2.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/SocialApp',
        projectLink: '',
      },
      {
        name: 'SarahaApp',
        roles: ['Backend Development'],
        description: '',
        tools: ['NodeJS', 'MongoDB'],
        projectImage: '../../../assets/ProjectsImage/NodeJS2.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/Saraha',
        projectLink: '',
      },
      {
        name: 'Diwan-nurse',
        roles: ['Frontend Development'],
        description:
          'A healthcare web app for managing appointments and patient records.',
        tools: ['ReactJS'],
        projectImage: '../../../assets/ProjectsImage/Diwan-nurse.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/Diwan-nurse',
        projectLink: '',
      },
      {
        name: 'UI/UX Projects',
        roles: ['UI/UX Design'],
        description: 'Completed 4+ UI/UX projects during my internship.',
        tools: ['AdobeXD'],
        projectImage: '',
        projectGithub: '',
        projectLink: '',
      },
      {
        name: 'hunters-ijdc',
        description: 'Developed a private app for IJDC company over 1 week.',
        tools: ['ReactJS', 'NextJS', 'Tailwind CSS', 'React suite'],
        projectImage: '../../../assets/ProjectsImage/hunters-ijdc.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/hunters-ijdc',
        projectLink: 'https://hunters-ijdc.vercel.app/home',
      },
      {
        name: 'InfoViewer',
        description:
          'A responsive single page for viewing and managing personal data, and comments.',
        tools: ['React', 'Tailwind CSS', 'React Suite'],
        projectImage: '../../../assets/ProjectsImage/user-dashboard.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/InfoViewer',
        projectLink: 'https://abdosakregy.github.io/InfoViewer/',
      },
      {
        name: 'abdulrahimSakr-personal-website',
        description: 'Developed a personal portfolio to showcase 10+ projects.',
        tools: ['React', 'Daisy UI', 'Tailwind CSS'],
        projectImage:
          '../../../assets/ProjectsImage/abdulrahimSakr-personal-website.png',
        projectGithub:
          'https://github.com/AbdoSakrEgy/abdulrahimSakr-personal-website',
        projectLink:
          'https://abdosakregy.github.io/abdulrahimSakr-personal-website/',
      },
      {
        name: 'BusinessManagement-admin',
        description:
          'Developed this business management dashboard over 2 weeks.',
        tools: ['Angular', 'Angular Material', 'Tailwind CSS', 'RESTful APIs'],
        projectImage:
          '../../../assets/ProjectsImage/BusinessManagement-admin.png',
        projectGithub:
          'https://github.com/AbdoSakrEgy/BusinessManagement-admin',
        projectLink: 'https://business-management-admin.vercel.app/dashboard',
      },
      {
        name: 'My-Portfolio',
        description: 'Portfolio to display my personal projects.',
        tools: ['Angular', 'Angular Material', 'Tailwind CSS'],
        projectImage: '../../../assets/ProjectsImage/My-Portfolio2.png',
        projectGithub: '',
        projectLink: 'https://my-portfolio-ten-mu-47.vercel.app/',
      },
      {
        name: 'InfoViewer-2',
        description:
          'A responsive single page for viewing and managing personal data, and comments.',
        tools: ['Angular', 'Angular Material', 'Tailwind CSS'],
        projectImage: '../../../assets/ProjectsImage/user-info.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/InfoViewer-2',
        projectLink: 'https://infoviewer-2.netlify.app/InfoViewer-2',
      },
    ];
  }
}
