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
  skills = [
    { name: 'JavaScript', icon: 'fa-brands fa-js' },
    { name: 'TypeScript', icon: 'fa-solid fa-code' },
    { name: 'Node.js', icon: 'fa-brands fa-node-js' },
    { name: 'Express.js', icon: 'fa-solid fa-server' },
    { name: 'NestJS', icon: 'fa-solid fa-layer-group' },
    { name: 'Angular', icon: 'fa-brands fa-angular' },
    { name: 'AWS', icon: 'fa-brands fa-aws' },
    { name: 'Azure', icon: 'fa-brands fa-microsoft' },
    { name: 'Terraform', icon: 'fa-solid fa-cubes' },
    { name: 'Auth0', icon: 'fa-brands fa-auth0' },
    { name: 'Entra ID', icon: 'fa-solid fa-user-shield' },
    { name: 'JWT', icon: 'fa-solid fa-key' },
    { name: 'OAuth2', icon: 'fa-solid fa-lock' },
    { name: 'RBAC', icon: 'fa-solid fa-user-shield' },
    { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
    { name: 'MySQL', icon: 'fa-solid fa-database' },
    { name: 'Docker', icon: 'fa-brands fa-docker' },
    { name: 'Kubernetes', icon: 'fa-brands fa-kubernetes' },
    { name: 'Grafana', icon: 'fa-brands fa-grafana' },
    { name: 'GitLab', icon: 'fa-brands fa-gitlab' },
    { name: 'SonarQube', icon: 'fa-solid fa-code-branch' }
  ];
}
