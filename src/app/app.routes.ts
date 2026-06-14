import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./home/home').then((m) => m.Home),
  },
  {
    path: 'about',
    loadComponent: () => import('./about-page/about-page').then((m) => m.AboutPage),
  },
  {
    path: 'preferences',
    loadComponent: () =>
      import('./preferences-page/preferences-page').then((m) => m.PreferencesPage),
  },
  { path: '**', redirectTo: '' },
];
