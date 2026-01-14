import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: '/users', pathMatch: 'full' },
  { 
    path: 'dashboard', 
    loadComponent:()=> import("./components/dashboard/dashboard").then(m=>m.Dashboard)
  },
  { 
    path: 'users', 
    loadComponent: () => import('./components/users/users').then(m => m.Users),
  },
  { 
    path: 'reports', 
    loadComponent: () => import('./components/reports/reports').then(m => m.Reports)
  },
  { 
    path: 'emergency', 
    loadComponent: () => import('./components/emergency/emergency').then(m => m.Emergency),
  },
  { 
    path: 'complaints', 
    loadComponent: () => import('./components/complaints/complaints').then(m => m.Complaints),
  }
];