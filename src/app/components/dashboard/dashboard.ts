import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit
} from '@angular/core';
import {
  Router,
  RouterLink
} from '@angular/router';

import {
  DashboardService,
  DashboardStats
} from '../../services/dashboard.service';

import {
  GovRequest
} from '../../services/request.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent
  implements OnInit {

  stats: DashboardStats = {
    total: 0,
    draft: 0,
    submitted: 0,
    underReview: 0,
    approved: 0,
    rejected: 0,
    changesRequested: 0,
    completed: 0
  };

  recentRequests: GovRequest[] = [];
  reviewRequests: GovRequest[] = [];

  constructor(
    private dashboardService: DashboardService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loadStats();
    this.loadRecentRequests();
    this.loadReviewRequests();
  }

  loadStats(): void {
    this.dashboardService
      .getStats()
      .subscribe(stats => {
        this.stats = stats;
      });
  }

  loadRecentRequests(): void {
    this.dashboardService
      .getRecentRequests(5)
      .subscribe(requests => {
        this.recentRequests = requests;
      });
  }

  loadReviewRequests(): void {
    this.dashboardService
      .getRequestsNeedingReview()
      .subscribe(requests => {
        this.reviewRequests = requests;
      });
  }

  createRequest(): void {
    this.router.navigate([
      '/requests/new'
    ]);
  }

  viewRequest(
    request: GovRequest
  ): void {
    this.router.navigate([
      '/requests',
      request.id
    ]);
  }

  reviewRequest(
    request: GovRequest
  ): void {
    this.router.navigate([
      '/requests',
      request.id,
      'review'
    ]);
  }

  getStatusClass(
    status: string
  ): string {
    return status
      .toLowerCase()
      .replace(/\s+/g, '-');
  }

  getPriorityClass(
    priority: string
  ): string {
    return priority
      .toLowerCase();
  }
}