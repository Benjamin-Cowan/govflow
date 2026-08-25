import { Routes } from '@angular/router';
import { AppLayout } from './components/layout/layout';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./components/login/login')
        .then(m => m.LoginComponent)
  },{
   path: '',

    component: AppLayout,

    children: [
{
  path: 'help',
  loadComponent: () =>
    import(
      './components/help/help'
    ).then(
      m => m.HelpComponent
    )
},
      
  {
    path: 'dashboard',
    loadComponent: () =>
      import('./components/dashboard/dashboard')
        .then(m => m.DashboardComponent)
  },
  {
    path: 'requests',
    loadComponent: () =>
      import('./components/requests/requests')
        .then(m => m.RequestsComponent)
  },
  {
    path: 'requests/new',
    loadComponent: () =>
      import('./components/create-request/create-request')
        .then(m => m.CreateRequestComponent)
  },
  {
    path: 'requests/:id',
    loadComponent: () =>
      import('./components/request-details/request-details')
        .then(m => m.RequestDetailsComponent)
  },
  {
    path: 'requests/:id/review',
    loadComponent: () =>
      import('./components/review-request/review-request')
        .then(m => m.ReviewRequestComponent)
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./components/profile/profile')
        .then(m => m.ProfileComponent)
  },
  {
    path: 'settings',
    loadComponent: () =>
      import('./components/settings/settings')
        .then(m => m.SettingsComponent)
  },
  {
    path: '**',
    redirectTo: 'login'
  }
    ]
  }
];