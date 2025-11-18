import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

interface Stat {
  value: string;
  label: string;
}
interface PracticeAreaPreview {
  icon: string;
  title: string;
  description: string;
  link: string;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  lawyerName = 'John Doe';
  tagLine = 'Defending Your Rights With Excellence';
  yearsExperience = 15;
  cassesWon = 100;

  stats: Stat[] = [
    { value: '15+', label: 'Years Experience' },
    { value: '500+', label: 'Cases Won' },
    { value: '98%', label: 'Success Rate' },
    { value: '24/7', label: 'Availability' },
  ];
  practiceAreasPreview: PracticeAreaPreview[] = [
    {
      icon: '⚖️',
      title: 'Criminal Defense',
      description:
        'Expert defense for all criminal charges including DUI, theft, assault, and white-collar crimes.',
      link: '/practice-areas',
    },
    {
      icon: '👨‍👩‍👧',
      title: 'Family Law',
      description:
        'Compassionate representation in divorce, custody, and family-related legal matters.',
      link: '/practice-areas',
    },
    {
      icon: '🏢',
      title: 'Business Law',
      description: 'Comprehensive legal solutions for business formation, contracts, and disputes.',
      link: '/practice-areas',
    },
  ];
  constructor(private meta: Meta, private title: Title) {}

  ngOnInit(): void {
    this.title.setTitle(
      `${this.lawyerName} - Criminal Defense Attorney | Experienced Legal Representation`
    );
    this.meta.addTags([
      {
        name: 'description',
        content: `${this.lawyerName} provides expert legal representation with ${this.yearsExperience}+ years of experience. Contact us for a free consultation.`,
      },
      { name: 'keywords', content: 'lawyer, attorney, criminal defense, legal services, law firm' },
      { property: 'og:title', content: `${this.lawyerName} - Attorney at Law` },
      { property: 'og:description', content: 'Experienced legal representation you can trust' },
    ]);
  }
  scrollToSection(secionId: string): void {
    document.getElementById(secionId)?.scrollIntoView({ behavior: 'smooth' });
  }
}
