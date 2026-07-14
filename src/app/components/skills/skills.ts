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
    'Node.js',
    'NestJS',
    'TypeScript',
    'Angular',
    'MongoDB',
    'MySQL',
    'AWS',
    'Docker'
  ];
}
