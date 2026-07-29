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
      title: 'E-Shop',
      description: 'Full-stack e-commerce platform using Angular, Node.js, Express.js and MongoDB with JWT authentication and RBAC.',
      tech: 'Angular, Node.js, Express.js, MongoDB, JWT'
    },
    {
      title: 'URL Shortener',
      description: 'A fast, secure URL shortening service built with NestJS, Redis, and container deployment support.',
      tech: 'NestJS, Redis, Docker'
    },
    {
      title: 'Spotify Integration',
      description: 'A music integration service that connects to Spotify APIs for playback, authentication, and personalized playlists.',
      tech: 'Node.js, AWS, Spotify API'
    }
  ];
}
