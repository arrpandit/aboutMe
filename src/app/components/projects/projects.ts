import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects {
  projects = [
    {
      title: 'Azure Infrastructure as Code',
      icon: 'fa-solid fa-cloud',
      category: 'Cloud infrastructure automation',
      description: 'Terraform configuration that provisions an Azure resource group and Service Bus namespace with topics, subscriptions, delivery settings, tags, outputs, and environment variables.',
      highlights: ['Repeatable Azure provisioning', 'Standard SKU topic/subscription setup', 'GitLab CI validate, plan, and manual apply'],
      tech: ['Terraform', 'Azure', 'Azure Service Bus', 'GitLab CI', 'Azure RM'],
      link: 'https://gitlab.com/arrpandit/iac-azure'
    },
    {
      title: 'Notify SaaS',
      icon: 'fa-solid fa-bell',
      category: 'Multi-tenant notification platform',
      description: 'A multi-tenant notification SaaS platform built with NestJS, TypeScript, PostgreSQL, and Angular for organization management and notification creation.',
      highlights: ['Multi-tenant organization management', 'API-key authentication and authorization', 'Azure Service Bus workers with retry handling'],
      tech: ['NestJS', 'TypeScript', 'PostgreSQL', 'Azure Service Bus', 'Docker', 'GitLab CI', 'Angular'],
      link: 'https://gitlab.com/arrpandit/notification-saas'
    },
    {
      title: 'E-Shop Platform',
      icon: 'fa-solid fa-cart-shopping',
      category: 'Full-stack commerce',
      description: 'Full-stack e-commerce application with secure authentication, role-based access control, product management, and database-backed order workflows.',
      highlights: ['JWT authentication', 'RBAC authorization', 'RESTful API architecture'],
      tech: ['Angular', 'Node.js', 'Express.js', 'MongoDB', 'JWT']
    },
    {
      title: 'URL Shortener',
      icon: 'fa-solid fa-link',
      category: 'Backend & caching',
      description: 'Fast and reliable URL shortening service focused on low-latency lookups, cache performance, unique short codes, and container-ready deployment.',
      highlights: ['Redis caching', 'Docker-ready', 'Scalable short-code service'],
      tech: ['NestJS', 'Redis', 'Docker', 'REST API']
    },
    {
      title: 'Spotify Integration',
      icon: 'fa-brands fa-spotify',
      category: 'API integration',
      description: 'Music integration service connecting Spotify APIs for OAuth authorization, playback workflows, and personalized playlist experiences.',
      highlights: ['OAuth 2.0 flow', 'External API integration', 'User personalization'],
      tech: ['Node.js', 'AWS', 'Spotify API', 'OAuth 2.0']
    }
  ];
}
