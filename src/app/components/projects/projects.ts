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
      title: 'URL Shortener',
      tech: 'NestJS, Redis'
    },
    {
      title: 'Spotify Integration',
      tech: 'Node.js, AWS'
    }
  ];
}
