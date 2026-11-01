import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/layout').then((m) => m.Layout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'nutrition' },
      {
        path: 'nutrition',
        loadComponent: () => import('./nutrition/nutrition').then((m) => m.Nutrition),
      },
    ],
  },
];
