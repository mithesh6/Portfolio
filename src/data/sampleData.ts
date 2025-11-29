import { Project, Skill, Experience, Education, SocialLink, Testimonial, ContactInfo } from '../types';
import { Github, Linkedin, X, Instagram, Mail, Phone } from 'lucide-react';

export const personalInfo = {
  name: "Malineni Mithesh",
  title: "Full Stack  Developer",
  bio: "Passionate frontend developer with Internship experience of building modern web applications. I specialize in React, TypeScript, and creating beautiful user interfaces.",
  tagline: "Building digital experiences that matter",
  avatarUrl: "https://res.cloudinary.com/dk7obu60r/image/upload/v1764437463/WhatsApp_Image_2025-11-29_at_10.56.25_PM_om3wij.jpg",
  location: "Singarayakonda"
};

export const contactInfo: ContactInfo = {
  email: " mithesh_malineni@srmap.edu.in",
  phone: "9392404096",
  address: "Singarayakonda, Andhra Pradesh, India"
};

export const socialLinks: SocialLink[] = [
  {
    platform: "GitHub",
    url: "https://github.com/mithesh6",
    icon: "Github"
  },
  {
    platform: "LinkedIn",
    url: "https://www.linkedin.com/in/mithesh-malineni-87ba33258/",
    icon: "Linkedin"
  },
  
  {
    platform: "Instagram",
    url: "https://www.instagram.com/mitheshmalineni?igsh=MWRmaGpha21ydHdsZA%3D%3D&utm_source=qr",
    icon: "Instagram"
  }
];

export const skills: Skill[] = [
  { name: "HTML5", level: 95, category: 'frontend' },
  { name: "CSS3", level: 90, category: 'frontend' },
  { name: "JavaScript", level: 92, category: 'frontend' },
  { name: "TypeScript", level: 88, category: 'frontend' },
  { name: "React", level: 90, category: 'frontend' },
  { name: "Tailwind CSS", level: 85, category: 'frontend' },
  { name: "Node.js", level: 80, category: 'backend' },
  { name: "Express", level: 78, category: 'backend' },
  { name: "MongoDB", level: 75, category: 'backend' },
  { name: "UI/UX Design", level: 80, category: 'design' },
  { name: "Figma", level: 85, category: 'design' },
  { name: "Git", level: 88, category: 'other' },
  { name: "Agile/Scrum", level: 85, category: 'other' },
  { name: "Testing", level: 78, category: 'other' }
];

export const experiences: Experience[] = [
  {
    company: "Edunet Group Of Companies.",
    position: "Frontend Developer Intern",
    period: "Jun 2024 - Aug 2024",
    description: [
      "Contributed to the development and optimization of a Human Resources Management System, enhancing overall responsiveness and usability.",
      "Collaborated with designers of the interface and user experience to improve the user experience and ensure consistency across devices.",
      "Identified and resolved front-end performance bottlenecks, achieving a 30% reduction in page load times and improving application speed"
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS"]
  },

   {
    company: "DRDO",
    position: "Project Developer",
    period: "Jun 2024 - Aug 2024",
    description: [
     "Worked on the project on Radar Systems "    ],
    technologies: ["React", "TypeScript", "Tailwind CSS"]
  },
];


export const education: Education[] = [
  {
    institution: "SRM University AP",
    degree: "BTech - CSE",
    period: "2022 - 2026",
    description: "Focused on web technologies and user interface design. Graduated with honors."
  },
  {
    institution: "Narayana Junior College",
    degree: "Intermedite",
    period: "2020 - 2022",
    description: "MPC."
  }
];

export const projects: Project[] = [
  {
    id: "1",
    title: "LuxeStream - OTT Application",
    description: "Developed a user-friendly interface that simplifies content discovery and enhances user engagement.",
    category: "Website",
    technologies: ["React", "Node.js", "MongoDB", "Razorpay"],
    imageUrl: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    projectUrl: "https://luxestream1.vercel.app/",
    githubUrl: "https://github.com/mithesh6/luxestream.git",
    featured: true,
    date: "Mar 2025 - Apr 2025"
  },
  {
    id: "2",
    title: "Food Ordering System",
    description: "Designed and built an AI-driven platform to assist users with personalized food Ordering systems",
    category: "Website",
    technologies: ["React", "Node.js", "MongoDB", "Gemini"],
    imageUrl: "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    projectUrl: "https://fooddelivery-frontend-szy1.onrender.com/",
    githubUrl: "https://github.com/mithesh6/Food-Ordering-Systemr",
    featured: true,
    date: "Aug 2024 - Sep 2024"
  },
];