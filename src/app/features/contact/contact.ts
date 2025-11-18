import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Meta, Title } from '@angular/platform-browser';
@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.scss',
})
export class Contact implements OnInit {
  contactForm!: FormGroup;
  isSubmitting = false;
  submitSuccess = false;
  submitError = false;
  errorMessage = 'Error Message';

  officeHours = [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 2:00 PM' },
    { day: 'Sunday', hours: 'Closed (Emergency calls only)' },
  ];
  constructor(private fb: FormBuilder, private meta: Meta, private title: Title) {}

  ngOnInit(): void {
    this.title.setTitle('Contact Us - Schedule Free Consultation | Law Firm');
    this.meta.addTags([
      {
        name: 'description',
        content:
          'Contact our law firm for a free consultation. Available 24/7 for emergencies. Call (555) 123-4567 or fill out our contact form.',
      },
      {
        name: 'keywords',
        content: 'contact lawyer, free consultation, legal advice, attorney contact',
      },
    ]);

    this.initForm();
  }

  initForm(): void {
    this.contactForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern(/^[\d\s\-\(\)]+$/)]],
      caseType: ['', Validators.required],
      urgency: ['normal', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]],
      consent: [false, Validators.requiredTrue],
    });
  }
  onSubmit(): void {
    if (this.contactForm.valid) {
      this.isSubmitting = true;
      this.submitError = false;
      this.errorMessage = '';

      setTimeout(() => {
        console.log('Form Data:', this.contactForm.value);
        this.isSubmitting = false;
        this.submitSuccess = true;
        this.contactForm.reset();
        this.contactForm.patchValue({ urgency: 'normal', consent: false });

        setTimeout(() => {
          this.submitSuccess = false;
        }, 10000);
      }, 2000);
    } else {
      Object.keys(this.contactForm.controls).forEach((key) => {
        this.contactForm.get(key)?.markAsTouched();
      });
      this.submitError = true;
      this.errorMessage = 'Please fill out all required fields correctly.';
    }
  }
  get f() {
    return this.contactForm.controls;
  }

  hasError(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!(field && field.invalid && field.touched);
  }

  getErrorMessage(fieldName: string): string {
    const field = this.contactForm.get(fieldName);

    if (field?.hasError('required')) {
      return 'This Field is required';
    }
    if (field?.hasError('email')) {
      return 'Please enter a valid email address';
    }
    if (field?.hasError('minLength')) {
      const minLength = field.errors?.['minLength'].requiredLength;
      return `Minimum ${minLength} characters required`;
    }
    if (field?.hasError('maxLength')) {
      const maxLength = field.errors?.['maxLength'].requiredLength;
      return `Maximum ${maxLength} characters allowed`;
    }
    if (field?.hasError('pattern')) {
      return 'Please enter a valid phone number';
    }
    return '';
  }
}
