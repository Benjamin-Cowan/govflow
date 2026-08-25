import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import {
  Router,
  RouterLink,
  RouterLinkActive
} from '@angular/router';

interface NavItem {
  label: string;
  icon: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css'
})
export class SidebarComponent {
@Input() collapsed = false;
  isOpen = false;

  mainNavItems: NavItem[] = [
    {
      label: 'Dashboard',
      icon: '▦',
      route: '/dashboard'
    },
    {
      label: 'Requests',
      icon: '▤',
      route: '/requests'
    }
  ];

  accountNavItems: NavItem[] = [
    {
      label: 'Profile',
      icon: '●',
      route: '/profile'
    },
    {
      label: 'Settings',
      icon: '⚙',
      route: '/settings'
    }
  ];

  constructor(private router: Router) {}

  toggleSidebar(): void {
    this.isOpen = !this.isOpen;
  }

  closeSidebar(): void {
    this.isOpen = false;
  }

  createRequest(): void {
    this.router.navigate(['/requests/new']);
    this.closeSidebar();
  }
}