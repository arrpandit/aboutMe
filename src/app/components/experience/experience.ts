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
        `* Build backend applications using NestJS, Node.js, Express.js, and TypeScript.
* Develop secure and scalable REST APIs for web applications.
* Implement user authentication and authorization using Auth0, JWT, OAuth 2.0, and Role-Based Access Control (RBAC).
* Integrate Microsoft Entra ID with AWS to provide Single Sign-On (SSO) and centralized user management.
* Migrate existing AWS accounts to a new AWS environment and manage user access through Microsoft Entra ID.
* Use Terraform to create and manage Azure cloud resources such as databases and application services.
* Integrate Azure Key Vault with Terraform to securely store application secrets and configuration.
* Develop workflow features to control user access based on country and email domain.
* Work with frontend developers using Angular to build complete application features.
* Participate in code reviews, system design discussions, sprint planning, and Agile development.
* Improve application performance, fix bugs, and write clean, secure, and maintainable code.
`,
      period: 'Jul 2024 – Present',
      open: false,
      bold: true,
      techs : []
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
