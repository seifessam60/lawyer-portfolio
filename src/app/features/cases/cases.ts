import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

interface Case {
  id: number;
  title: string;
  category: string;
  result: string;
  description: string;
  icon: string;
  highlight: boolean;
}

@Component({
  selector: 'app-cases',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cases.html',
  styleUrl: './cases.scss',
})
export class Cases implements OnInit {
  selectedCategory: string = 'All';
  categories: string[] = ['All', 'Criminal Defense', 'Family Law', 'Personal Injury', 'Business Law'];
  cases: Case[] = [
    {
      id: 1,
      title: 'State v. Client - DUI Dismissal',
      category: 'Criminal Defense',
      result: 'Case Dismissed',
      description:
        'Successfully challenged breathalyzer results and field sobriety tests, resulting in complete dismissal of DUI charges.',
      icon: '⚖️',
      highlight: true,
    },
    {
      id: 2,
      title: 'Complex Custody Battle',
      category: 'Family Law',
      result: 'Primary Custody Awarded',
      description:
        'Secured primary custody for client in highly contested custody case involving interstate jurisdiction issues.',
      icon: '👨‍👩‍👧',
      highlight: true,
    },
    {
      id: 3,
      title: 'Multi-Vehicle Accident Settlement',
      category: 'Personal Injury',
      result: '$2.5M Settlement',
      description:
        'Negotiated substantial settlement for client injured in complex multi-vehicle accident on highway.',
      icon: '🏥',
      highlight: true,
    },
    {
      id: 4,
      title: 'Federal Drug Conspiracy Case',
      category: 'Criminal Defense',
      result: 'Reduced Charges',
      description:
        'Negotiated plea agreement reducing federal conspiracy charges, resulting in significantly reduced sentence.',
      icon: '⚖️',
      highlight: false,
    },
    {
      id: 5,
      title: 'Business Partnership Dissolution',
      category: 'Business Law',
      result: 'Favorable Settlement',
      description:
        "Successfully mediated complex partnership dissolution, protecting client's interests and business assets.",
      icon: '🏢',
      highlight: false,
    },
    {
      id: 6,
      title: 'Medical Malpractice Victory',
      category: 'Personal Injury',
      result: '$1.8M Verdict',
      description:
        'Won substantial verdict for client in medical malpractice case involving surgical error.',
      icon: '🏥',
      highlight: true,
    },
    {
      id: 7,
      title: 'Assault Charges - Not Guilty',
      category: 'Criminal Defense',
      result: 'Not Guilty Verdict',
      description:
        'Client acquitted of all assault charges after successful self-defense argument at trial.',
      icon: '⚖️',
      highlight: false,
    },
    {
      id: 8,
      title: 'High-Asset Divorce Settlement',
      category: 'Family Law',
      result: 'Equitable Distribution',
      description:
        'Achieved favorable property division in high-net-worth divorce with complex asset portfolio.',
      icon: '👨‍👩‍👧',
      highlight: false,
    },
    {
      id: 9,
      title: 'Wrongful Termination Suit',
      category: 'Business Law',
      result: '$500K Settlement',
      description:
        'Secured significant settlement for executive in wrongful termination and discrimination case.',
      icon: '🏢',
      highlight: false,
    },
  ];
  constructor(private meta: Meta, private title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Case Results - Proven Track Record of Success | Law Firm');
    this.meta.addTags([
      {
        name: 'description',
        content:
          "Review our successful case results and see how we've helped clients achieve favorable outcomes across various practice areas.",
      },
      {
        name: 'keywords',
        content: 'case results, legal victories, attorney success rate, law firm results',
      },
    ]);
  }
  filterByCategory(category: string): void {
    this.selectedCategory = category;
  }

  get filteredCases(): Case[] {
    if (this.selectedCategory === 'All') {
      return this.cases;
    }
    return this.cases.filter((c) => c.category === this.selectedCategory);
  }
}
