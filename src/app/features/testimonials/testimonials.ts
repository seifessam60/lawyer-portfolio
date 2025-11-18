import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

interface Testimonial {
  id: number;
  name: string;
  initial: string;
  location: string;
  rating: number;
  caseType: string;
  quote: string;
  date: string;
  featured: boolean;
}

@Component({
  selector: 'app-testimonials',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
})
export class Testimonials implements OnInit {
  testimonials: Testimonial[] = [
    {
      id: 1,
      name: 'Sarah M.',
      initial: 'S',
      location: 'New York, NY',
      rating: 5,
      caseType: 'Criminal Defense',
      quote:
        'John and his team were absolutely incredible. They fought tirelessly for my case and achieved an outcome I never thought possible. Their professionalism and dedication are unmatched. I cannot recommend them enough!',
      date: 'October 2024',
      featured: true,
    },
    {
      id: 2,
      name: 'Michael R.',
      initial: 'M',
      location: 'Brooklyn, NY',
      rating: 5,
      caseType: 'Family Law',
      quote:
        'Going through a divorce was the hardest time of my life, but John made the process so much easier. He was compassionate, understanding, and always available to answer my questions. Thanks to him, I got a fair custody arrangement.',
      date: 'September 2024',
      featured: true,
    },
    {
      id: 3,
      name: 'Jennifer L.',
      initial: 'J',
      location: 'Manhattan, NY',
      rating: 5,
      caseType: 'Personal Injury',
      quote:
        "After my accident, I didn't know where to turn. John took my case and secured a settlement that exceeded my expectations. He truly cares about his clients and fights for what's right.",
      date: 'August 2024',
      featured: true,
    },
    {
      id: 4,
      name: 'David K.',
      initial: 'D',
      location: 'Queens, NY',
      rating: 5,
      caseType: 'Criminal Defense',
      quote:
        "I was facing serious charges and was terrified. John's expertise and confidence put me at ease. He got my charges reduced significantly. Forever grateful!",
      date: 'July 2024',
      featured: false,
    },
    {
      id: 5,
      name: 'Lisa T.',
      initial: 'L',
      location: 'Bronx, NY',
      rating: 5,
      caseType: 'Business Law',
      quote:
        'John helped me with a complex business dispute. His strategic approach and attention to detail saved my company. Highly professional and results-driven.',
      date: 'June 2024',
      featured: false,
    },
    {
      id: 6,
      name: 'Robert P.',
      initial: 'R',
      location: 'Staten Island, NY',
      rating: 5,
      caseType: 'Family Law',
      quote:
        'The best family law attorney in New York. John handled my custody case with such care and professionalism. I have primary custody of my children thanks to him.',
      date: 'May 2024',
      featured: false,
    },
    {
      id: 7,
      name: 'Amanda S.',
      initial: 'A',
      location: 'New York, NY',
      rating: 5,
      caseType: 'Personal Injury',
      quote:
        'John fought for me when insurance companies tried to lowball my claim. His negotiation skills are exceptional. I received full compensation for my injuries.',
      date: 'April 2024',
      featured: false,
    },
    {
      id: 8,
      name: 'Thomas W.',
      initial: 'T',
      location: 'Brooklyn, NY',
      rating: 5,
      caseType: 'Criminal Defense',
      quote:
        'Not guilty verdict! John is a brilliant attorney who knows how to win in court. His preparation and courtroom presence are outstanding.',
      date: 'March 2024',
      featured: false,
    },
    {
      id: 9,
      name: 'Maria G.',
      initial: 'M',
      location: 'Manhattan, NY',
      rating: 5,
      caseType: 'Immigration Law',
      quote:
        "John helped my family with our immigration case. He was patient, knowledgeable, and made a complicated process much easier. We're now permanent residents!",
      date: 'February 2024',
      featured: false,
    },
  ];
  constructor(private meta: Meta, private title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Client Testimonials - What Our Clients Say | Law Firm');
    this.meta.addTags([
      {
        name: 'description',
        content:
          'Read reviews and testimonials from satisfied clients. See why people trust our law firm with their legal matters.',
      },
      {
        name: 'keywords',
        content: 'client reviews, testimonials, attorney reviews, law firm ratings',
      },
    ]);
  }
  getStarArray(rating: number): boolean[] {
    return Array(5)
      .fill(false)
      .map((_, index) => index < rating);
  }
  get averageRating(): number {
    const sum = this.testimonials.reduce((acc, curr) => acc + curr.rating, 0);
    return sum / this.testimonials.length;
  }

  get totalReviews(): number {
    return this.testimonials.length;
  }
}
