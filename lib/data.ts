import { University } from "lucide-react";

export const profile = {
  name: "R.Madhushalani",
  initials:"Madhushalani Ramasamy",
  title:
    "Health Information & Communication Technology Undergraduate | IT Enthusiast | Web Developer",
  tagline:
    "Dedicated and detail-oriented undergraduate focused on integrating ICT solutions into healthcare systems. Experienced in health information systems, web development, data management, and hospital IT environments.",
  phone: process.env.NEXT_PUBLIC_PHONE ,
  email: process.env.NEXT_PUBLIC_EMAIL ,
  address: "Bogawantalawa, Sri Lanka",
  github: process.env.NEXT_PUBLIC_GITHUB ,
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM ,
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM ,
  facebook: process.env.NEXT_PUBLIC_FACEBOOK ,
  facebookUrl: process.env.NEXT_PUBLIC_FACEBOOK ,
  linkedin: "madhu-shalini-557685367",
  linkedinUrl:process.env.NEXT_PUBLIC_LINKEDIN ,
  cvPath: process.env.NEXT_PUBLIC_CV ,
};

export const education = [
  {
    id: "BHSc",
    degree: "BHSc (Hons) — Health Information & Communication Technology",
    institution: "Gampaha Wickramarachchi University of Indigenous Medicine",
    period: "2020/2021 — Present",
    status: "Currently Pursuing",
    detail:
      "Undergraduate coursework spanning health information systems, ICT infrastructure, data management, medical terminology, e-health solutions, and health policy & ethics."
  },
  {
    id: "web-workshop",
    degree: "Professional Web Development Workshop",
    institution: "Workshop Participation",
    period: "2024",
    status: "Completed",
    detail:
      "Completed a professional web development workshop, strengthening practical skills in modern web development and implementation practices."
  },
  {
    id: "robotics-competition",
    degree: "Robotics Competition",
    institution: "Team Participation",
    period: "2024",
    status: "Participated",
    detail:
      "Participated in a robotics competition, demonstrating teamwork, technical skills, and problem-solving abilities."
  },
];

export const aboutSkills = [
  "Health Information Systems",
  "Data Management",
  "Medical Terminology",
  "E-Health Solutions",
  "Health Policy & Ethics"
];

export const technicalSkills = [
  { name: "Next.js", level: 78 },
  { name: "React.js", level: 80 },
  { name: "JavaScript", level: 82 },
  { name: "TypeScript", level: 70 },
  { name: "HTML / CSS", level: 88 },
  { name: "Tailwind CSS", level: 80 },
  { name: "Web Development", level: 82 },
  { name: "Database Management", level: 74 },
  { name: "Data Entry", level: 90 },
  { name: "Health Management Systems", level: 85 }
];

export const softSkills = [
  {
    name: "Teamwork",
    detail: "Collaborates smoothly across clinical, technical, and field teams."
  },
  {
    name: "Time Management",
    detail: "Balances coursework, internships, and field projects under deadlines."
  },
  {
    name: "Communication",
    detail: "Explains technical and health information clearly to varied audiences."
  },
  {
    name: "Problem Solving",
    detail: "Breaks down health-data and IT operational issues into workable fixes."
  }
];

export const experience = [
  {
    id: "jth",
    role: "Intern — IT Department",
    org: "Jaffna Teaching Hospital, Sri Lanka",
    period: "1 Month",
    description:
      "Worked in hospital IT operations and gained practical experience in healthcare technology environments.",
    tags: ["Hospital IT", "Systems Support", "Healthcare Tech"]
  },
  {
    id: "slbdc",
    role: "Project — Data Collection",
    org: "Sri Lanka Business Development Center (SLBDC)",
    period: "ADB-funded Health System Enhancement Project · Nuwara Eliya District",
    description:
      "Participated in healthcare data collection activities and contributed to improving health system processes through effective data management.",
    tags: ["Data Collection", "Health Systems", "Field Work"]
  }
];

export const projects = [
  {
    id: "blood-bank",
    title: "Blood Bank and Donor Management System",
    description:
      "A healthcare management system handling donor information, blood inventory tracking, and request workflows to support faster, safer blood-bank operations.",
    tags: ["Healthcare", "Database", "Management System"],
    image: "/images/blood.jpg",
    github: `${process.env.NEXT_PUBLIC_GITHUB}/blood-bank-donor-management`,
    demo: "#"
  },
  {
    id: "hotel-management",
    title: "Hotel Management System",
    description:
      "A room booking platform covering reservations, customer management, billing, and core database operations for day-to-day hotel administration.",
    tags: ["Booking System", "Billing", "Database"],
    image: "/images/hotel.jpg",
    github: `${process.env.NEXT_PUBLIC_GITHUB}/hotel-management`,
    demo: "#"
  },
  {
    id: "crafzen",
    title: "Crafzen Web Application",
    description:
      "A modern, responsive web application focused on a clean, user-friendly experience across devices.",
    tags: ["Web App", "Responsive UI", "Frontend"],
    image: "/images/craftzen.png",
    github: `${process.env.NEXT_PUBLIC_GITHUB}/crafzen`,
    demo: "#"
  }
];

export const languages = [
  { name: "English", level: "Conversational", value: 65 },
  { name: "Tamil", level: "Native Speaker", value: 100 },
  { name: "Sinhala", level: "Conversational", value: 60 }
];

export const extracurricular = {
  title: "CSR Project — Minuwangoda Heralders Home",
  activities: [
    "Elderly care activities",
    "Meal preparation and distribution",
    "Entertainment activities",
    "Donation activities"
  ],
  values: ["Empathy", "Teamwork", "Social Responsibility"]
};

export const reference = {
  name: "Dr. D.A.N.D Daranagama",
  role: "Head of Department and Senior Lecturer (Grade II)",
  institution: "Gampaha Wickramarachchi University of Indigenous Medicine"
};

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" }
];
