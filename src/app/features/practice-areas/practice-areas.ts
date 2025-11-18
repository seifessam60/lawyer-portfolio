import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';

interface PracticeArea {
  id: number;
  title: string;
  icon: string;
  description: string;
  services: string[];
  details: string;
}
@Component({
  selector: 'app-practice-areas',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './practice-areas.html',
  styleUrl: './practice-areas.scss',
})
export class PracticeAreas implements OnInit {
  practiceAreas: PracticeArea[] = [
    {
      id: 1,
      title: 'Criminal Defense',
      icon: '⚖️',
      description:
        'Aggressive defense for all criminal charges with a proven track record of success.',
      services: [
        'DUI/DWI Defense',
        'Drug Crimes',
        'Assault & Battery',
        'Theft & Robbery',
        'White Collar Crimes',
        'Domestic Violence',
        'Federal Crimes',
        'Expungement Services',
      ],
      details:
        'Our criminal defense team has successfully defended hundreds of clients against serious charges. We provide aggressive representation while ensuring your rights are protected throughout the legal process.',
    },
    {
      id: 2,
      title: 'Family Law',
      icon: '👨‍👩‍👧',
      description: 'Compassionate guidance through family matters with personalized attention.',
      services: [
        'Divorce & Separation',
        'Child Custody',
        'Child Support',
        'Alimony/Spousal Support',
        'Adoption Services',
        'Prenuptial Agreements',
        'Paternity Cases',
        'Modification of Orders',
      ],
      details:
        'We understand that family law matters are deeply personal. Our team provides compassionate support while aggressively protecting your interests and those of your children.',
    },
    {
      id: 3,
      title: 'Personal Injury',
      icon: '🏥',
      description: 'Fighting for maximum compensation for injury victims.',
      services: [
        'Car Accidents',
        'Truck Accidents',
        'Motorcycle Accidents',
        'Slip and Fall',
        'Medical Malpractice',
        'Wrongful Death',
        'Product Liability',
        'Workplace Injuries',
      ],
      details:
        "If you've been injured due to someone else's negligence, we'll fight to get you the compensation you deserve. We handle all types of personal injury cases on a contingency fee basis.",
    },
    {
      id: 4,
      title: 'Business Law',
      icon: '🏢',
      description: 'Protecting your business interests and facilitating growth.',
      services: [
        'Business Formation',
        'Contract Drafting & Review',
        'Business Disputes',
        'Employment Law',
        'Intellectual Property',
        'Mergers & Acquisitions',
        'Corporate Governance',
        'Commercial Litigation',
      ],
      details:
        "Whether you're starting a new business or managing an established enterprise, we provide comprehensive legal solutions to protect and grow your business.",
    },
    {
      id: 5,
      title: 'Real Estate Law',
      icon: '🏠',
      description: 'Expert guidance for all your property-related legal needs.',
      services: [
        'Residential Transactions',
        'Commercial Real Estate',
        'Title Issues',
        'Landlord-Tenant Disputes',
        'Zoning & Land Use',
        'Foreclosure Defense',
        'Property Disputes',
        'Real Estate Litigation',
      ],
      details:
        'From residential purchases to complex commercial transactions, we handle all aspects of real estate law to ensure your property interests are protected.',
    },
    {
      id: 6,
      title: 'Immigration Law',
      icon: '🌍',
      description: 'Helping families navigate the complex immigration system.',
      services: [
        'Family-Based Immigration',
        'Employment-Based Visas',
        'Green Card Applications',
        'Citizenship & Naturalization',
        'Deportation Defense',
        'Asylum Applications',
        'DACA & TPS',
        'Visa Extensions',
      ],
      details:
        'Immigration law is complex and constantly changing. Our experienced team stays current with all regulations to help you achieve your immigration goals.',
    },
  ];
  selectedArea: PracticeArea | null = null;
  constructor(private meta: Meta, private title: Title) {}
  ngOnInit(): void {
    this.title.setTitle('Practice Areas - Comprehensive Legal Services | Law Firm');
    this.meta.addTags([
      {
        name: 'description',
        content:
          'Explore our comprehensive legal services including criminal defense, family law, personal injury, business law, real estate, and immigration.',
      },
      { name: 'keywords', content: 'legal services, practice areas, attorney services, law firm' },
    ]);
  }
  selectArea(area: PracticeArea): void {
    this.selectedArea = area;
  }
  closeModal(): void {
    this.selectedArea = null;
  }
}
