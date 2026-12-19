import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './experience.html',
  styleUrl: './experience.scss',
})
export class Experience {
  experiences = [
    {
      title: 'Senior Software Engineer',
      company: 'Rohde & Schwarz',
      description:
        'Key contributor to enterprise Identity and Access Management, secure backend workflows, cloud infrastructure, and customer login experiences.',
      highlights: [
        'Managed IAM for company customers, ensuring seamless login experiences with complete role and feature capabilities.',
        'Used Copilot and Cursor AI with MCP integrations for GitLab, Grafana, and Auth0 to accelerate delivery and automate workflows.',
        'Built access restrictions by country and email domain through a configurable workflow engine.',
        'Migrated databases—including a 30GB+ PostgreSQL dataset—and cloud namespaces using PostgreSQL dumps with minimal disruption.',
        'Optimized downstream communication across applications, reducing provisioning time by 80%.',
        'Built SAP-integrated role approval workflows for automated revoke, grant, and pending approval notifications.',
        'Secured CR file downloads with AWS CloudFront and CloudFront Functions.',
        'Automated Azure Service Bus and database credential rotation into Vault using Terraform.',
      ],
      period: 'Jul 2024 – Present',
      open: true,
      techs: [
        'NestJS',
        'Node.js',
        'TypeScript',
        'Angular',
        'Auth0',
        'OSO',
        'AWS',
        'Azure',
        'CloudFront',
        'Terraform',
        'Service Bus',
        'PostgreSQL',
        'Grafana',
        'Cursor AI',
        'Copilot',
        'MCP',
      ],
    },
    {
      title: 'System Engineer',
      company: 'Tata Consultancy Services',
      description:
        'Built and maintained scalable server-side applications, REST integrations, authentication, and test-driven enterprise solutions.',
      highlights: [
        'Developed scalable Node.js applications with a focus on performance optimization, API integrations, and data processing.',
        'Implemented RESTful APIs for seamless communication between frontend and backend systems.',
        'Implemented JWT authentication to improve security, confidentiality, and data integrity.',
        'Practiced TDD and achieved 90% unit-test coverage using Chai, Mocha, and Node.js testing libraries.',
        'Integrated SonarQube for code coverage and quality monitoring.',
      ],
      period: 'Apr 2021 – Jun 2024',
      open: false,
      techs: [
        'Node.js',
        'JavaScript',
        'REST APIs',
        'JWT',
        'MongoDB',
        'MySQL',
        'Angular',
        'Chai',
        'Mocha',
        'SonarQube',
      ],
    },
  ];

  toggle(i: number) {
    this.experiences[i].open = !this.experiences[i].open;
  }
}
