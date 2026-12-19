import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  categories = [
    {
      title: 'Languages',
      items: [
        { name: 'JavaScript', icon: 'fa-brands fa-js' },
        { name: 'TypeScript', icon: 'fa-solid fa-code' },
        { name: 'HTML', icon: 'fa-brands fa-html5' },
        { name: 'CSS / SCSS', icon: 'fa-brands fa-css3-alt' }
      ]
    },
    {
      title: 'Backend & Frontend',
      items: [
        { name: 'Node.js', icon: 'fa-brands fa-node-js' },
        { name: 'NestJS', icon: 'fa-solid fa-layer-group' },
        { name: 'Express.js', icon: 'fa-solid fa-server' },
        { name: 'Angular', icon: 'fa-brands fa-angular' },
        { name: 'Microservices', icon: 'fa-solid fa-network-wired' },
        { name: 'REST APIs', icon: 'fa-solid fa-diagram-project' }
      ]
    },
    {
      title: 'Data & Databases',
      items: [
        { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
        { name: 'MySQL', icon: 'fa-solid fa-database' },
        { name: 'MongoDB', icon: 'fa-solid fa-leaf' },
        { name: 'DBeaver', icon: 'fa-solid fa-table' },
        { name: 'Redis', icon: 'fa-solid fa-bolt' }
      ]
    },
    {
      title: 'Cloud & DevOps',
      items: [
        { name: 'AWS', icon: 'fa-brands fa-aws' },
        { name: 'Azure', icon: 'fa-brands fa-microsoft' },
        { name: 'Cloudflare', icon: 'fa-solid fa-cloud' },
        { name: 'Terraform', icon: 'fa-solid fa-cubes' },
        { name: 'Docker', icon: 'fa-brands fa-docker' },
        { name: 'Kubernetes', icon: 'fa-solid fa-dharmachakra' },
        { name: 'GitHub', icon: 'fa-brands fa-github' },
        { name: 'GitLab', icon: 'fa-brands fa-gitlab' },
        { name: 'Bitbucket', icon: 'fa-brands fa-bitbucket' }
      ]
    },
    {
      title: 'Security, Quality & AI',
      items: [
        { name: 'Auth0', icon: 'fa-solid fa-fingerprint' },
        { name: 'OSO', icon: 'fa-solid fa-shield-halved' },
        { name: 'Microsoft Entra ID', icon: 'fa-solid fa-user-shield' },
        { name: 'JWT', icon: 'fa-solid fa-key' },
        { name: 'OAuth 2.0', icon: 'fa-solid fa-lock' },
        { name: 'SonarQube', icon: 'fa-solid fa-magnifying-glass-chart' },
        { name: 'Grafana', icon: 'fa-solid fa-chart-line' },
        { name: 'JIRA', icon: 'fa-brands fa-jira' },
        { name: 'GitHub Copilot', icon: 'fa-solid fa-wand-magic-sparkles' },
        { name: 'Cursor AI', icon: 'fa-solid fa-terminal' },
        { name: 'MCP', icon: 'fa-solid fa-plug' }
      ]
    }
  ];
}
