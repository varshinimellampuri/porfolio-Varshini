
import React from 'react';
import { Skill, Project, Experience, EducationItem, Certification } from './types';
import { JavaIcon, ReactIcon, SQLIcon, HTMLIcon, CSSIcon, JSIcon, GitIcon, PythonIcon, FlaskIcon, DjangoIcon } from './components/icons/TechIcons';
import { MicrosoftIcon, InfosysIcon } from './components/icons/BrandIcons';

export const PERSONAL_INFO = {
  name: "Giri Varshini Mellam Puri",
  title: "Aspiring Software Developer",
  bio: "Passionate about building robust web applications and data-driven solutions with modern technologies. Eager to contribute my skills to a progressive organization's growth.",
  email: "girivarshinimellampuri@gmail.com",
  phone: "+91 7416430213",
  linkedin: "https://www.linkedin.com/in/giri-varshini-mellampuri-7363a3268",
};

export const SKILLS: Skill[] = [
  { name: 'Java', category: 'Backend', icon: <JavaIcon />, color: 'orange-500' },
  { name: 'Python', category: 'Backend', icon: <PythonIcon />, color: 'blue-500' },
  { name: 'React', category: 'Frontend', icon: <ReactIcon />, color: 'cyan-400' },
  { name: 'JavaScript', category: 'Frontend', icon: <JSIcon />, color: 'yellow-400' },
  { name: 'HTML5', category: 'Frontend', icon: <HTMLIcon />, color: 'red-500' },
  { name: 'CSS3', category: 'Frontend', icon: <CSSIcon />, color: 'blue-600' },
  { name: 'SQL', category: 'Database', icon: <SQLIcon />, color: 'indigo-400' },
  { name: 'Flask', category: 'Backend', icon: <FlaskIcon />, color: 'gray-400' },
  { name: 'Django', category: 'Backend', icon: <DjangoIcon />, color: 'green-700' },
  { name: 'Apex & LWC', category: 'Salesforce', icon: <GitIcon />, color: 'sky-400' },
];

export const PROJECTS: Project[] = [
  {
    title: 'AI YouTube Summarizer & Transcriber',
    date: 'APR 2025',
    description: 'An AI-powered system that automatically extracts audio from YouTube, transcribes it to text, and provides summaries in multiple languages using NLP models and Flask APIs.',
    imageUrl: 'https://picsum.photos/seed/youtubeai/400/300',
    technologies: ['Python', 'Machine Learning', 'NLP', 'Flask'],
  },
  {
    title: 'Pizza Bill Generator',
    date: 'AUG 2024',
    description: 'An interactive menu-driven Python application allowing users to select pizza sizes and toppings, calculating and displaying a detailed final bill.',
    imageUrl: 'https://picsum.photos/seed/pizza/400/300',
    technologies: ['Python'],
  },
  {
    title: 'Smart Traffic Management System',
    date: 'JUN 2023',
    description: 'Developed an IoT-enabled system to improve traffic flow using sensors that collect real-time data on vehicle movement and density to optimize traffic signal timing.',
    imageUrl: 'https://picsum.photos/seed/traffic/400/300',
    technologies: ['IoT', 'Sensors', 'Python'],
  },
    {
    title: 'Unified Artificial Intelligence Project',
    date: 'MAR 2024',
    description: 'A comprehensive 1-stop project encompassing all major components of AI development and deployment in a unified system, providing end-to-end solutions for the AI lifecycle.',
    imageUrl: 'https://picsum.photos/seed/ai/400/300',
    technologies: ['AI', 'Machine Learning', 'Python'],
  },
];

export const EXPERIENCES: Experience[] = [
  {
    role: 'Machine Learning Intern',
    company: 'BIST Technologies (Hybrid)',
    period: 'Jan 2025 - April 2025',
    description: [
      'Developed machine learning models using Python for data-driven solutions.',
      'Utilized Flask to deploy models as APIs for real-time predictions.',
      'Built a user-friendly web interface with Django to integrate and interact with the ML services.'
    ],
  },
];

export const EDUCATION: EducationItem[] = [
    {
        degree: 'Bachelor of Technology in CSE',
        institution: 'Gouthami Institute of Technology and Management for women, Proddatur',
        period: '2021 - 2025',
        details: 'CGPA: 8.6'
    },
    {
        degree: 'Intermediate (MPC)',
        institution: 'Narayana Junior College, Guntur',
        period: '2019 - 2021',
        details: 'Marks: 804'
    },
    {
        degree: 'High School',
        institution: 'Madhava Reddy High School, Giddalur',
        period: '2018 - 2019',
        details: 'CGPA: 9.0'
    }
];

export const CERTIFICATIONS: Certification[] = [
    { name: 'Python Programming and SQL', issuer: 'Excelr', icon: <PythonIcon />},
    { name: 'Front End Development HTML', issuer: 'Great learning', icon: <HTMLIcon /> },
    { name: 'Introduction of Android Development', issuer: 'Infosys Springboard', icon: <InfosysIcon /> },
    { name: 'Azure challenge', issuer: 'Microsoft', icon: <MicrosoftIcon /> },
    { name: 'Fundamental AI Concepts', issuer: 'Microsoft', icon: <MicrosoftIcon /> },
    { name: 'Fundamental of Machine Learning', issuer: 'Microsoft', icon: <MicrosoftIcon /> }
];

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];
