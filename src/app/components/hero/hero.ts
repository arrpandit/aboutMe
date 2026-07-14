import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero {
  readonly showProjects = signal(false);
  readonly showAbout = signal(false);

  // Resume content
  readonly aboutData = {
    name: 'Alok Ranjan Pandit',
    title: 'Senior Software Engineer',
    location: 'Noida',
    phone: '+91-9784614366',
    email: 'alokranjanpandit005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/alok-ranjan-pandit/',
    leetcode: 'https://leetcode.com/u/arrpandit/',
    skills: [
      'JavaScript', 'TypeScript', 'NestJS', 'Node.js', 'Express.js', 'Angular', 'AWS', 'Azure', 'Terraform', 'Auth0', 'Entra ID', 'JWT', 'OAuth2', 'RBAC', 'PostgreSQL', 'MySQL', 'Docker', 'Kubernetes', 'Grafana', 'GitLab', 'SonarQube'
    ],
    achievements: [
      '250+ LeetCode problems', 'HackerRank 4★', 'Rank 49/866 - 3DS Code Quest', 'Spot on Team Award', 'Top Talent Rating'
    ],
    education: {
      degree: 'B.Tech CSE',
      college: 'Chandigarh Engineering College',
      years: '2016-2020'
    },
    summary: 'Senior Software Engineer with 5+ years of experience in NestJS, Node.js, AWS, Azure, Terraform, Auth0 and Microsoft Entra ID, specializing in secure enterprise backend systems, cloud infrastructure, REST APIs and microservices.'
  };

  readonly experience = [
    {
      role: 'Senior Software Engineer',
      company: 'Rohde & Schwarz',
      period: 'Jul 2024 – Present',
      bullets: [
        'Develop enterprise backend services using NestJS, Node.js and Express.js.',
        'Integrated Microsoft Entra ID with AWS for enterprise SSO.',
        'Migrated legacy AWS accounts and centralized identity management.',
        'Provisioned Azure infrastructure using Terraform.',
        'Integrated Azure Key Vault for automated secret management.',
        'Implemented Auth0, OAuth2, JWT and RBAC.',
        'Built workflow engine to restrict users by country and email domain.',
        'Collaborated with Angular teams and architecture reviews.'
      ]
    },
    {
      role: 'System Engineer',
      company: 'TCS',
      period: 'Apr 2021 – Jun 2024',
      bullets: [
        'Delivered solutions for Johnson & Johnson and PwC.',
        'Optimized 10+ middleware APIs (40% faster).',
        'Built Node.js REST APIs using MongoDB/MySQL.',
        'Worked with AWS Lambda, EC2, S3 and Angular.',
        'Achieved 90% unit-test coverage.'
      ]
    }
  ];

  readonly projects = [
    { name: 'E-Shop', description: 'Full-stack e-commerce platform using Angular, Node.js, Express.js and MongoDB with JWT authentication and RBAC.' },
    { name: 'URL Shortener', description: 'NestJS, Redis' },
    { name: 'Spotify Integration', description: 'Node.js, AWS' }
  ];

  toggleProjects() {
    this.showProjects.set(!this.showProjects());
    if (this.showProjects()) this.showAbout.set(false);
  }

  toggleAbout() {
    this.showAbout.set(!this.showAbout());
    if (this.showAbout()) this.showProjects.set(false);
  }
}
