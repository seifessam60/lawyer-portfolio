import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  currentYear = new Date().getFullYear();

  quickLinks = [
    { label: 'Home', path: '/' },
    {
      label: 'About',
      path: '/about',
    },
    { label: 'Practice Areas', path: '/practice-areas' },
    {
      label: 'Contact',
      path: '/contact',
    },
  ];
  practiceAreas = [
    { label: 'Criminal Defense', path: '/practice-areas' },
    { label: 'Family Law', path: '/practice-areas' },
    { label: 'Personal Injury', path: '/practice-areas' },
    { label: 'Buisness Law', path: '/practice-areas' },
  ];
  socialLinks = [
    { icon: '📘', label: 'Facebook', url: 'https://facebook.com' },
    { icon: '🐦', label: 'Twitter', url: 'https://twitter.com' },
    { icon: '💼', label: 'LinkedIn', url: 'https://linkedin.com' },
    { icon: '📷', label: 'Instagram', url: 'https://instagram.com' },
  ];
}
