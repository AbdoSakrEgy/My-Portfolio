import { Injectable } from '@angular/core';

export interface Project {
  name: string;
  description: string;
  tools: string[];
  projectImage: string;
  projectGithub: string;
  projectLink: string;
}

export interface Experience {
  date: string;
  title: string;
  company: string;
  certificate?: string;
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
  certificate: string;
}
export interface Skill {
  name: string;
  icon: string;
}
export interface AboutInfo {
  name: string;
  value: string;
}

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  getExperience(): Experience[] {
    return [
      {
        date: 'jan 2026 - present',
        title: 'Full Stack Developer',
        company: 'NIT',
      },
      {
        date: 'jul 2025 - des 2025',
        title: 'MEARN Developer Trainee',
        company: 'ITI',
      },
      {
        date: 'apr 2025 - nov 2025',
        title: 'NodeJS Developer Trainee',
        company: 'Route',
        certificate:
          'https://drive.google.com/file/d/1P6iSg2Qkb0jx8drt-8dUhBs1EWVnRi8_/view?usp=drive_link',
      },
      {
        date: 'mar 2021 - sep 2021',
        title: 'Frontend Developer Trainee',
        company: 'EBDAA',
        certificate:
          'https://drive.google.com/file/d/1P58YHFc3vq8D0Yyd5qAZo27yieHNY043/view?usp=drive_link',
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
        title: 'English Language (Beg 2)',
        org: 'GateWay',
        certificate:
          'https://drive.google.com/file/d/1GSgeNoQnYi3INg-JSjh22eUGsagAoJJL/view?usp=drive_link',
      },
      {
        year: '2025',
        title: 'Appout AI Vibes Hackathon',
        org: 'Appout',
        certificate:
          'https://drive.google.com/file/d/1HjSD-g9yHQDwWCC-KDDu1p-zthaCS_EU/view?usp=drive_link',
      },
      {
        year: '2025',
        title: 'Getting started as a freelancer (khamsat)',
        org: 'MaharaTech',
        certificate:
          'https://drive.google.com/file/d/1KqhA83cNSnUR_RGIFo9QEjHS2XSr-KgY/view',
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
        title: 'Getting started as a freelancer (Mostaql)',
        org: 'MaharaTech',
        certificate:
          'https://drive.google.com/open?id=1kELM6xanKhnt8v_bE0BKzdhgRj6N6n0l&usp=drive_fs',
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
          'https://drive.google.com/open?id=1r_mnQyN99IJh948nxZEZ82Ueuba9sUJI&usp=drive_fs',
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
        org: 'EBDAA company',
        certificate:
          'hthttps://drive.google.com/open?id=1P58YHFc3vq8D0Yyd5qAZo27yieHNY043&usp=drive_fs',
      },
    ];
  }

  getSkills(): Skill[] {
    return [
      { name: 'Angular', icon: 'ionLogoAngular' },
      { name: 'NgRx', icon: 'simpleNgrx' },
      { name: 'TailwindCSS', icon: 'simpleTailwindcss' },
      { name: 'React', icon: 'ionLogoReact' },
      { name: 'Nextjs', icon: 'simpleNextdotjs' },
      { name: 'Redux', icon: 'simpleRedux' },
      { name: 'React router', icon: 'simpleReactrouter' },
      { name: 'React hook form', icon: 'simpleReacthookform' },
      { name: 'DaisyUI', icon: 'simpleDaisyui' },
      { name: 'Bootstrap', icon: 'simpleBootstrap' },
      { name: 'i18next', icon: 'simpleI18next' },
      { name: 'NodeJS', icon: 'simpleNodedotjs' },
      { name: 'Express', icon: 'simpleExpress' },
      { name: 'Nest', icon: 'simpleNestjs' },
      { name: 'GrapQL', icon: 'simpleGraphql' },
      { name: 'MySQL', icon: 'simpleMysql' },
      { name: 'MongoDB', icon: 'simpleMongodb' },
      { name: 'Mongoose', icon: 'simpleMongoose' },
      { name: 'Sequelize', icon: 'simpleSequelize' },
      { name: 'Figma', icon: 'simpleFigma' },
      { name: 'AdobeXD', icon: 'hugeAdobeXd' },
      { name: 'Git', icon: 'bootstrapGit' },
      { name: 'Github', icon: 'simpleGithub' },
      { name: 'Postman', icon: 'simplePostman' },
      { name: 'CleverCloud', icon: 'simpleClevercloud' },
      { name: 'phpMyAdmin', icon: 'simplePhpmyadmin' },
      { name: 'Cloudinary', icon: 'simpleCloudinary' },
      { name: 'Moodle', icon: 'simpleMoodle' },
      { name: 'Generative AI for Web Developers', icon: 'simpleGooglegemini' },
      { name: 'Software Documentation', icon: 'simpleMdbook' },
    ];
  }

  getAboutMe() {
    return {
      description:
        "Frontend web developer with over 1 year in industry. Skilled in a variety of web technologies, including Angular, Reactjs, Tailwindcss, Redux ToolKit and more. Hold a Bachelor's degree in Computer Science from Tanta University. Trying to do my best.",
      info: [
        { name: 'Name', value: 'Abdulrahim Sakr' },
        { name: 'Experience', value: '+1 Year' },
        { name: 'Freelance', value: 'Available' },
        { name: 'Nationality', value: 'Egyptian' },
        { name: 'Phone', value: '(+20) 1007137667' },
        { name: 'Email', value: 'abdulrahimsakr01@gmail.com' },
        { name: 'Languages', value: 'Arabic, English' },
      ],
    };
  }

  getProjects(): Project[] {
    return [
      {
        name: 'ImaginoApp',
        description: 'Track product prices and get updates automatically.',
        tools: ['GenAI', 'NodeJS', 'Express', 'TS', 'MongoDB', 'Stripe'],
        projectImage: '../../../assets/ProjectsImage/ImaginoApp.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/ImaginoApp',
        projectLink: 'https://imagino-zeta.vercel.app/en',
      },
      {
        name: 'PriceTrackerApp',
        description: 'Track product prices and get updates automatically.',
        tools: ['GenAI', 'NodeJS', 'Express', 'TS', 'MongoDB'],
        projectImage: '../../../assets/ProjectsImage/NodeJS2.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/PriceTrackerApp',
        projectLink: 'https://github.com/AbdoSakrEgy/PriceTrackerApp',
      },
      {
        name: 'ECommerceApp',
        description:
          'An e-commerce backend where users manage orders and sellers handle',
        tools: [
          'NodeJS',
          'Express',
          'RESTful APIs',
          'MongoDB',
          'Mongoose',
          'Nodemailer',
          'Multer',
        ],
        projectImage: '../../../assets/ProjectsImage/NodeJS.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/ECommerceApp',
        projectLink: 'https://github.com/AbdoSakrEgy/ECommerceApp',
      },
      {
        name: 'MobileXpress',
        description: 'CST-ITI-G4 project for e-commerce website',
        tools: ['HTML', 'CSS', 'JS', 'Bootstrap'],
        projectImage: '../../../assets/ProjectsImage/MobileXpress.jpeg',
        projectGithub: 'https://github.com/AbdoSakrEgy/MobileXpress',
        projectLink: 'https://mobile-xpress.vercel.app/',
      },
      {
        name: 'ShopzyApp',
        description:
          'A scalable e-commerce app built with Node.js & NestJS, featuring products, carts,orders, and secure user management.',
        tools: [
          'NodeJS',
          'NestJS',
          'Express',
          'TypeScript',
          'MongoDB',
          'RESTful APIs',
        ],
        projectImage: '../../../assets/ProjectsImage/NodeJS2.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/ShopzyApp',
        projectLink: 'https://github.com/AbdoSakrEgy/ShopzyApp',
      },
      {
        name: 'SocialApp',
        description:
          'Scalable social media backend with Node.js, TypeScript, and MongoDB.',
        tools: [
          'NoedJS',
          'Express',
          'TypeScript',
          'MongoDB',
          'Socket.IO',
          'AWS',
          'Nodemailer',
        ],
        projectImage: '../../../assets/ProjectsImage/NodeJS.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/SocialApp',
        projectLink: 'https://github.com/AbdoSakrEgy/SocialApp',
      },
      {
        name: 'SarahaApp',
        description:
          'Backend implementation for a "Sarahah" style anonymous messaging application',
        tools: [
          'NoedJS',
          'Express',
          'RESTful APIs',
          'MongoDB',
          'NoSQL',
          'mongodb Driver',
          'Mongoose ODM',
        ],
        projectImage: '../../../assets/ProjectsImage/NodeJS2.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/Saraha',
        projectLink: 'https://github.com/AbdoSakrEgy/Saraha',
      },
      {
        name: 'hunters-ijdc',
        description: 'private app for ijdc company.',
        tools: ['ReactJS', 'NextJS', 'Tailwindcss', 'React suite'],
        projectImage: '../../../assets/ProjectsImage/hunters-ijdc.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/hunters-ijdc',
        projectLink: 'https://hunters-ijdc.vercel.app/',
      },
      {
        name: 'InfoViewer',
        description:
          'React responsive web page that allows the user to view and manage personal data, contact details and comments.',
        tools: ['React', 'ReactRouterDdom', 'Tailwindcss', 'React Suite'],
        projectImage: '../../../assets/ProjectsImage/user-dashboard.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/InfoViewer',
        projectLink: 'https://abdosakregy.github.io/InfoViewer/',
      },
      {
        name: 'abdulrahimSakr-personal-website',
        description: 'Portfolio design.',
        tools: ['React', 'ReactRouterDdom', 'Tailwindcss'],
        projectImage:
          '../../../assets/ProjectsImage/abdulrahimSakr-personal-website.png',
        projectGithub:
          'https://github.com/AbdoSakrEgy/abdulrahimSakr-personal-website',
        projectLink:
          'https://abdosakregy.github.io/abdulrahimSakr-personal-website/',
      },
      {
        name: 'BusinessManagement-admin',
        description: 'Dashboard for business management.',
        tools: ['Angular', 'AngularMaterial', 'Tailwindcss', 'ngx-charts'],
        projectImage:
          '../../../assets/ProjectsImage/BusinessManagement-admin.png',
        projectGithub:
          'https://github.com/AbdoSakrEgy/BusinessManagement-admin',
        projectLink: 'https://business-management-admin.vercel.app/dashboard',
      },
      {
        name: 'InfoViewer-2',
        description:
          'Angular Responsive Web Page for Viewing and Managing Personal Data, Contact Details, and Comments',
        tools: ['Angular', 'AngularMaterial', 'Tailwindcss'],
        projectImage: '../../../assets/ProjectsImage/user-info.png',
        projectGithub: 'https://github.com/AbdoSakrEgy/InfoViewer-2',
        projectLink: 'https://infoviewer-2.netlify.app',
      },
      {
        name: 'TawreedatGo',
        description:
          'A purchase request platform connecting customers with couriers, with price offers, order management, and delivery workflows.',
        tools: ['NodeJS', 'Express', 'TS', 'SQL', 'Prisma', 'NextJS'],
        projectImage: '../../../assets/ProjectsImage/TawreedatGo.webp',
        projectGithub:
          'https://play.google.com/store/apps/details?id=com.nit.tawreedat.go&hl=en_US',
        projectLink:
          'https://play.google.com/store/apps/details?id=com.nit.tawreedat.go&hl=en_US',
      },
      {
        name: 'EAAC',
        description:
          'An e-learning platform built on Moodle for managing courses, learners, assessments, and educational content.',
        tools: ['Moodle', 'PHP', 'Docker'],
        projectImage: '../../../assets/ProjectsImage/EAAC.png',
        projectGithub: '',
        projectLink: '',
      },
    ];
  }
}
