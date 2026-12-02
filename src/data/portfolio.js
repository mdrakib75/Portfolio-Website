// ---------------------------------------------------------------------------
// All of the text on your portfolio lives in this one file.
// Edit the values below and the whole website updates.
// ---------------------------------------------------------------------------
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiNodedotjs,
  SiPostgresql,
  SiGit,
} from 'react-icons/si'

export const personal = {
  name: 'Md Obaedullah Rakib',
  title: 'Full-Stack Web Developer',
  tagline:
    'I build REST APIs, design databases and ship clean React interfaces on top of them.',
  email: 'mdobaedullahrakib@gmail.com',
  // WhatsApp number in international format, digits only (no "+", spaces or dashes).
  // Example: 8801712345678. Replace the placeholder below with your real number.
  whatsapp: '8801317706967',
  location: 'Mohammadpur Dhaka Bangladesh',
  // Files inside the "public" folder (no leading slash):
  profileImage: 'images/myImage.jpg',
  resume: 'resume.pdf',
  // Optional: paste a Formspree URL (https://formspree.io/f/xxxx) to receive form
  // messages by email. Leave it empty to open the visitor's email app instead.
  contactEndpoint: '',
}

// Shown in the hero "API response" panel.
export const heroStack = ['Node.js', 'TypeScript', 'React', 'PostgreSQL']

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const socialLinks = [
  { label: 'GitHub', href: 'https://github.com/mdrakib75', icon: FaGithub },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/md-obaedullah-rakib-95a99b388/', icon: FaLinkedinIn },
  {
    label: 'WhatsApp',
    href: `https://wa.me/${personal.whatsapp}`,
    icon: FaWhatsapp,
  },
]

export const about = {
  intro:
    "I'm a passionate Full-Stack Developer who enjoys building the logic behind web applications — from designing APIs and managing databases to creating seamless user experiences.",
  background: [
    'I started with HTML, CSS, and JavaScript, then expanded into TypeScript, React, and Tailwind CSS to build modern, responsive user interfaces. On the backend, I work with Node.js, Express.js, PostgreSQL, and Prisma to develop REST APIs, handle authentication, and manage databases.',
  ],
  goals: [
    'I aspire to become an AI-powered Software Engineer, combining my full-stack development skills with artificial intelligence to build intelligent, scalable, and impactful applications.',
  ],
}

export const skills = [
  { name: 'HTML', icon: SiHtml5, note: 'Semantic, accessible markup' },
  { name: 'CSS', icon: SiCss, note: 'Responsive layouts and modern CSS' },
  { name: 'JavaScript', icon: SiJavascript, note: 'ES6+, async code and the DOM' },
  { name: 'React', icon: SiReact, note: 'Components, hooks and state' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, note: 'Utility-first, consistent styling' },
  { name: 'Node.js', icon: SiNodedotjs, note: 'REST APIs with Express' },
  { name: 'PostgreSQL', icon: SiPostgresql, note: 'Schema design and queries' },
  { name: 'Git/GitHub', icon: SiGit, note: 'Branches, pull requests, deploys' },
]

// To add a project, copy one block, paste it below and change the values.
// Put the screenshot in public/images/projects/ and write its path in "image".
export const projects = [
  {
    title: 'FixItNow',
    description:
      'Backend for a home services marketplace that connects customers with technicians. Includes role-based access, a booking state machine and payment integration.',
    image: 'images/projects/fixitnow.png',
    tech: ['Node.js', 'Express', 'TypeScript', 'Prisma', 'PostgreSQL'],
    live: 'https://example.com',
    github: 'https://github.com/your-username/fixitnow',
  },
  {
    title: 'Subscription App',
    description:
      'A subscription service where users pick a plan and pay with Stripe. Webhooks keep each subscription status in sync with the database.',
    image: 'images/projects/subscription-app.png',
    tech: ['Express', 'TypeScript', 'Stripe', 'Prisma'],
    live: 'https://example.com',
    github: 'https://github.com/your-username/subscription-app',
  },
  {
    title: 'Developer Portfolio',
    description:
      'This website. A responsive, accessible portfolio built with React and Tailwind CSS, where all content comes from one data file.',
    image: 'images/projects/portfolio.png',
    tech: ['React', 'Tailwind CSS', 'Vite'],
    live: 'https://example.com',
    github: 'https://github.com/your-username/portfolio',
  },
]

// type is "experience" or "education". Newest first.
export const timeline = [
  {
    type: 'experience',
    org: 'Self-directed projects',
    role: 'Backend Developer',
    period: '2025 – Present',
    description:
      'Designing and building REST APIs with Node.js, Express, TypeScript and Prisma. Practising authentication, payments and database design on full projects.',
  },
  {
    type: 'education',
    org: 'Shyamoli Ideal Polytechnic Institute',
    role: 'Diploma in Engineering – Computer Science & Technology (CST)',
    period: '2023 – Present',
    description:
      'Studying Computer Science & Technology, with a focus on programming, database management, web development, and software engineering through hands-on projects.',
  },
  {
    type: 'education',
    org: 'Mission International College, Dhaka',
    role: 'Secondary School Certificate (Science)',
    period: '2020 – 2022',
    description: 'Completed science studies with a focus on mathematics and ICT.',
  },
]
