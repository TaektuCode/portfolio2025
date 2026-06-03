import { Component } from '@angular/core';

const TECH_STACK = [
  'Angular', 'TypeScript',
  'RxJS', 'TailwindCSS',
] as const;

type TechStack = (typeof TECH_STACK)[number];

interface DeveloperProfile {
  readonly name: string;
  readonly role: 'Frontend Developer';
  readonly location: string;
  readonly stack: readonly TechStack[];
  readonly available: boolean;
}

const alex: DeveloperProfile = {
  name: 'Alex Russotto',
  role: 'Frontend Developer',
  location: 'Germany',
  stack: TECH_STACK,
  available: true,
};

@Component({
  selector: 'app-about-me-code',
  templateUrl: './about-me-code.html',
})
export class AboutMeCode {
  protected readonly profile = alex;
}
