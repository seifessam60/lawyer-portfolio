import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about').then((m) => m.About),
  },
  {
    path: 'practice-areas',
    loadComponent: () =>
      import('./features/practice-areas/practice-areas').then((m) => m.PracticeAreas),
  },
  {
    path: 'testimonials',
    loadComponent: () => import('./features/testimonials/testimonials').then((m) => m.Testimonials),
  },
  {
    path: 'cases',
    loadComponent: () => import('./features/cases/cases').then((m) => m.Cases),
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact').then((m) => m.Contact),
  },
  {
    path: '**',
    redirectTo: '/',
  },
];
