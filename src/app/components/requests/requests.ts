import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  Router,
  RouterLink
} from '@angular/router';

import {
  GovRequest,
  RequestService,
  RequestStatus
} from '../../services/request.service';

@Component({
  selector: 'app-requests',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],
  templateUrl: './requests.html',
  styleUrl: './requests.css'
})
export class RequestsComponent
  implements OnInit {

  requests: GovRequest[] = [];

  searchTerm = '';

  selectedStatus = 'All';
  selectedType = 'All';

  currentPage = 1;
  pageSize = 8;

  sortColumn: keyof GovRequest =
    'submittedDate';

  sortDirection:
    'asc' | 'desc' = 'desc';

  statuses = [
    'All',
    'Draft',
    'Submitted',
    'Under Review',
    'Approved',
    'Rejected',
    'Changes Requested'
  ];

  types: string[] = [
    'All'
  ];

  constructor(
    private requestService: RequestService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRequests();
  }


  /* =========================
     LOAD REQUESTS
  ========================= */

  loadRequests(): void {

    this.requestService
      .getRequests()
      .subscribe(requests => {

        this.requests = requests;

        this.buildTypeFilter();

      });

  }


  /* =========================
     TYPE FILTER
  ========================= */

  private buildTypeFilter(): void {

    const requestTypes =
      this.requests.map(
        request => request.type
      );

    const uniqueTypes =
      [...new Set(requestTypes)]
        .sort();

    this.types = [
      'All',
      ...uniqueTypes
    ];

  }


  /* =========================
     FILTERING
  ========================= */

  get filteredRequests():
    GovRequest[] {

    const search =
      this.searchTerm
        .trim()
        .toLowerCase();

    const filtered =
      this.requests.filter(
        request => {

          const matchesSearch =
            !search ||

            request.id
              .toLowerCase()
              .includes(search) ||

            request.title
              .toLowerCase()
              .includes(search) ||

            request.type
              .toLowerCase()
              .includes(search) ||

            request.owner
              .toLowerCase()
              .includes(search) ||

            request.department
              .toLowerCase()
              .includes(search) ||

            request.status
              .toLowerCase()
              .includes(search);


          const matchesStatus =
            this.selectedStatus ===
              'All' ||
            request.status ===
              this.selectedStatus;


          const matchesType =
            this.selectedType ===
              'All' ||
            request.type ===
              this.selectedType;


          return (
            matchesSearch &&
            matchesStatus &&
            matchesType
          );

        }
      );


    return filtered.sort(
      (a, b) => {

        const first =
          String(
            a[this.sortColumn] ?? ''
          ).toLowerCase();

        const second =
          String(
            b[this.sortColumn] ?? ''
          ).toLowerCase();

        const comparison =
          first.localeCompare(second);

        return this.sortDirection ===
          'asc'
          ? comparison
          : -comparison;

      }
    );

  }


  /* =========================
     PAGINATION
  ========================= */

  get paginatedRequests():
    GovRequest[] {

    const start =
      (this.currentPage - 1) *
      this.pageSize;

    return this.filteredRequests.slice(
      start,
      start + this.pageSize
    );

  }


  get totalPages(): number {

    const total =
      Math.ceil(
        this.filteredRequests.length /
        this.pageSize
      );

    return total || 1;

  }


  get pages(): number[] {

    return Array.from(
      {
        length: this.totalPages
      },
      (_, index) => index + 1
    );

  }


  get startResult(): number {

    if (
      this.filteredRequests.length === 0
    ) {
      return 0;
    }

    return (
      (this.currentPage - 1) *
      this.pageSize
    ) + 1;

  }


  get endResult(): number {

    return Math.min(
      this.currentPage *
        this.pageSize,

      this.filteredRequests.length
    );

  }


  applyFilters(): void {

    this.currentPage = 1;

  }


  clearFilters(): void {

    this.searchTerm = '';

    this.selectedStatus = 'All';

    this.selectedType = 'All';

    this.currentPage = 1;

  }


  goToPage(page: number): void {

    if (
      page < 1 ||
      page > this.totalPages
    ) {
      return;
    }

    this.currentPage = page;

  }


  previousPage(): void {

    this.goToPage(
      this.currentPage - 1
    );

  }


  nextPage(): void {

    this.goToPage(
      this.currentPage + 1
    );

  }


  /* =========================
     SORTING
  ========================= */

  sort(
    column: keyof GovRequest
  ): void {

    if (
      this.sortColumn === column
    ) {

      this.sortDirection =
        this.sortDirection === 'asc'
          ? 'desc'
          : 'asc';

      return;
    }

    this.sortColumn = column;

    this.sortDirection = 'asc';

  }


  sortIcon(
    column: keyof GovRequest
  ): string {

    if (
      this.sortColumn !== column
    ) {
      return '↕';
    }

    return (
      this.sortDirection === 'asc'
        ? '↑'
        : '↓'
    );

  }


  /* =========================
     NAVIGATION
  ========================= */

  viewRequest(
    request: GovRequest
  ): void {

    this.router.navigate([
      '/requests',
      request.id
    ]);

  }


  createRequest(): void {

    this.router.navigate([
      '/requests/new'
    ]);

  }


  /* =========================
     STATUS
  ========================= */

  getStatusClass(
    status: RequestStatus
  ): string {

    return status
      .toLowerCase()
      .replace(/\s+/g, '-');

  }

}