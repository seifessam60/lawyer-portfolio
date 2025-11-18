import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

interface Education {
  degree: string;
  institution: string;
  year: string;
}
interface Certification {
  title: string;
  organization: string;
  year: string;
}
interface Award {
  title: string;
  year: string;
  description: string;
}

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About implements OnInit {
  lawyerName = 'John Doe';
  biography = `With over 15 years of dedicated legal practice, John Doe has established himself as a trusted advocate for clients facing complex legal challenges. His commitment to justice and unwavering dedication to client success has earned him a reputation as one of the region's most effective attorneys.`;

  education: Education[] = [
    {
      degree: 'Juris Doctor (J.D.)',
      institution: 'Harvard Law School',
      year: '2008',
    },
    {
      degree: 'Bachelor of Arts in Political Science',
      institution: 'Yale University',
      year: '2005',
    },
  ];
  certifications: Certification[] = [
    {
      title: 'Bar Admission - New York',
      organization: 'New York State Bar',
      year: '2008',
    },
    {
      title: 'Bar Admission - New Jersey',
      organization: 'New Jersey State Bar',
      year: '2009',
    },
    {
      title: 'Certified Criminal Trial Attorney',
      organization: 'National Board of Trial Advocacy',
      year: '2012',
    },
  ];
  awards: Award[] = [
    {
      title: 'Super Lawyers Rising Star',
      year: '2015-2020',
      description: 'Recognized as one of the top attorneys under 40',
    },
    {
      title: 'Best Lawyers in America',
      year: '2021-2024',
      description: 'Peer-reviewed recognition for legal excellence',
    },
    {
      title: "Client's Choice Award",
      year: '2023',
      description: 'Awarded for outstanding client satisfaction',
    },
  ];
  values = [
    {
      icon: '⚖️',
      title: 'Integrity',
      description: 'We uphold the highest ethical standards in all our dealings',
    },
    {
      icon: '🤝',
      title: 'Commitment',
      description: 'Dedicated to achieving the best possible outcome for every client',
    },
    {
      icon: '💡',
      title: 'Excellence',
      description: 'Striving for excellence in every aspect of our practice',
    },
    {
      icon: '🛡️',
      title: 'Protection',
      description: "Fiercely protecting our clients' rights and interests",
    },
  ];

  constructor(private meta: Meta, private title: Title) {}

  ngOnInit(): void {
    this.title.setTitle(`About ${this.lawyerName} - Experienced Attorney | Law Firm`);
    this.meta.addTags([
      {
        name: 'description',
        content: `Learn about ${this.lawyerName}'s background, education, and commitment to providing exceptional legal representation.`,
      },
      { name: 'keywords', content: 'attorney bio, lawyer background, legal experience, education' },
    ]);
  }
}
