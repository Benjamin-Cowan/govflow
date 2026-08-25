import {
  CommonModule,
  isPlatformBrowser
} from '@angular/common';

import {
  Component,
  Inject,
  PLATFORM_ID
} from '@angular/core';

import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import {
  GovRequest,
  RequestService
} from '../../services/request.service';


interface GovFlowUser {
  name: string;
  email: string;
  role: string;
  department: string;
}


interface Notification {
  title: string;
  message: string;
  time: string;
  unread: boolean;
}


@Component({
  selector: 'app-topbar',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './topbar.html',

  styleUrl: './topbar.css'
})
export class TopbarComponent {

  searchTerm = '';

  searchResults: GovRequest[] = [];

  searchOpen = false;

  userMenuOpen = false;

  notificationMenuOpen = false;


  user: GovFlowUser = {
    name: 'Benjamin Cowan',
    email: 'benjamin.cowan@agency.gov',
    role: 'Request Manager',
    department: 'Information Technology'
  };


  notifications: Notification[] = [
    {
      title: 'Request approved',
      message:
        'REQ-2024-0138 has been approved.',
      time: '10 minutes ago',
      unread: true
    },

    {
      title: 'Review required',
      message:
        'REQ-2024-0142 requires your review.',
      time: '1 hour ago',
      unread: true
    },

    {
      title: 'Request updated',
      message:
        'REQ-2024-0135 was updated.',
      time: 'Yesterday',
      unread: false
    }
  ];


  constructor(
    private router: Router,

    private requestService:
      RequestService,

    @Inject(PLATFORM_ID)
    private platformId: object
  ) {

    this.loadUser();

  }


  /* =========================
     USER
  ========================= */

  loadUser(): void {

    if (
      !isPlatformBrowser(
        this.platformId
      )
    ) {
      return;
    }


    const storedUser =
      localStorage.getItem(
        'govflowUser'
      );


    if (!storedUser) {
      return;
    }


    try {

      this.user =
        JSON.parse(
          storedUser
        ) as GovFlowUser;

    } catch {

      console.error(
        'Unable to load GovFlow user.'
      );

    }

  }


  get initials(): string {

    const names =
      this.user.name
        .trim()
        .split(' ')
        .filter(Boolean);


    if (
      names.length === 0
    ) {
      return '';
    }


    if (
      names.length === 1
    ) {

      return names[0]
        .charAt(0)
        .toUpperCase();

    }


    return (
      names[0].charAt(0) +
      names[
        names.length - 1
      ].charAt(0)
    ).toUpperCase();

  }


  /* =========================
     SEARCH
  ========================= */

  searchRequests(): void {

    const search =
      this.searchTerm
        .trim()
        .toLowerCase();


    this.userMenuOpen = false;

    this.notificationMenuOpen = false;


    if (!search) {

      this.searchResults = [];

      this.searchOpen = false;

      return;

    }


    this.requestService
      .getRequests()
      .subscribe(requests => {

        this.searchResults =
          requests
            .filter(request => {

              return (

                request.id
                  .toLowerCase()
                  .includes(search)

                ||

                request.title
                  .toLowerCase()
                  .includes(search)

                ||

                request.type
                  .toLowerCase()
                  .includes(search)

                ||

                request.owner
                  .toLowerCase()
                  .includes(search)

                ||

                request.department
                  .toLowerCase()
                  .includes(search)

                ||

                request.status
                  .toLowerCase()
                  .includes(search)

              );

            })
            .slice(0, 6);


        this.searchOpen = true;

      });

  }


  selectSearchResult(
    request: GovRequest
  ): void {

    const requestId =
      request.id;


    this.searchTerm = '';

    this.searchResults = [];

    this.searchOpen = false;

    this.userMenuOpen = false;

    this.notificationMenuOpen = false;


    this.router.navigate([
      '/requests',
      requestId
    ]);

  }


  viewAllSearchResults(): void {

    const search =
      this.searchTerm.trim();


    this.searchOpen = false;

    this.userMenuOpen = false;

    this.notificationMenuOpen = false;


    this.router.navigate(
      ['/requests'],
      {
        queryParams: {
          search
        }
      }
    );

  }


  clearSearch(): void {

    this.searchTerm = '';

    this.searchResults = [];

    this.searchOpen = false;

  }


  getStatusClass(
    status: string
  ): string {

    return status
      .toLowerCase()
      .replace(/\s+/g, '-');

  }


  /* =========================
     NOTIFICATIONS
  ========================= */

  get unreadCount(): number {

    return this.notifications
      .filter(
        notification =>
          notification.unread
      )
      .length;

  }


  toggleNotifications(): void {

    this.notificationMenuOpen =
      !this.notificationMenuOpen;


    this.userMenuOpen = false;

    this.searchOpen = false;

  }


  /* =========================
     USER MENU
  ========================= */

  toggleUserMenu(): void {

    this.userMenuOpen =
      !this.userMenuOpen;


    this.notificationMenuOpen = false;

    this.searchOpen = false;

  }


  closeMenus(): void {

    this.userMenuOpen = false;

    this.notificationMenuOpen = false;

    this.searchOpen = false;

  }


  goToProfile(): void {

    this.closeMenus();

    this.router.navigate([
      '/profile'
    ]);

  }


  goToSettings(): void {

    this.closeMenus();

    this.router.navigate([
      '/settings'
    ]);

  }


  /* =========================
     LOGOUT
  ========================= */

  logout(): void {

    if (
      isPlatformBrowser(
        this.platformId
      )
    ) {

      localStorage.removeItem(
        'govflowUser'
      );

      localStorage.removeItem(
        'govflowLoggedIn'
      );

    }


    this.closeMenus();


    this.router.navigate([
      '/login'
    ]);

  }
goToHelp(): void {
  this.closeMenus();

  this.router.navigate([
    '/help'
  ]);
}
}