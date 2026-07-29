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
      title: 'Senior Software Engineer — Rohde & Schwarz',
      description:
        `Develop enterprise backend services using NestJS, Node.js and Express.js. Integrated Microsoft Entra ID with AWS for enterprise SSO, migrated legacy AWS accounts, provisioned Azure infra using Terraform, integrated Azure Key Vault, implemented Auth0/OAuth2/JWT/RBAC, and built workflow engines to restrict users by country and email domain. Collaborated with Angular teams on architecture reviews.`,
      period: 'Jul 2024 – Present',
      open: false,
      bold: true,
    },
    {
      title: 'System Engineer — TCS',
      description:
        `Delivered solutions for Johnson & Johnson and PwC. Optimized 10+ middleware APIs (40% faster), built Node.js REST APIs using MongoDB/MySQL, worked with AWS Lambda/EC2/S3 and Angular, and achieved 90% unit-test coverage.`,
      period: 'Apr 2021 – Jun 2024',
      open: false,
      bold: false,
    },
  ];

  toggle(i: number) {
    this.experiences[i].open = !this.experiences[i].open;
  }
}
