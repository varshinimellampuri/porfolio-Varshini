
import React from 'react';

export interface Skill {
  name: string;
  category: string;
  icon: React.ReactNode;
  color: string;
}

export interface Project {
  title: string;
  date: string;
  description: string;
  imageUrl: string;
  technologies: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface EducationItem {
    degree: string;
    institution: string;
    period: string;
    details: string;
}

export interface Certification {
    name: string;
    issuer: string;
    icon: React.ReactNode;
}
