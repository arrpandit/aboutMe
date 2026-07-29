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
    { name: 'Node.js', icon: 'fa-brands fa-node-js' },
    { name: 'NestJS', icon: 'fa-solid fa-layer-group' },
    { name: 'TypeScript', icon: 'fa-brands fa-square-js' },
    { name: 'Angular', icon: 'fa-brands fa-angular' },
    { name: 'MongoDB', icon: 'fa-solid fa-database' },
    { name: 'MySQL', icon: 'fa-solid fa-database' },
    { name: 'AWS', icon: 'fa-brands fa-aws' },
    { name: 'Docker', icon: 'fa-brands fa-docker' }
  ];
}
