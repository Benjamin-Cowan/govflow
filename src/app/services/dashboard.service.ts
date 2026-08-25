import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';

import {
  GovRequest,
  RequestService
} from './request.service';

export interface DashboardStats {
  total: number;
  draft: number;
  submitted: number;
  underReview: number;
  approved: number;
  rejected: number;
  changesRequested: number;
  completed: number;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(
    private requestService: RequestService
  ) {}


  getStats(): Observable<DashboardStats> {

    return this.requestService
      .getRequests()
      .pipe(

        map(requests => {

          const draft =
            requests.filter(
              request =>
                request.status === 'Draft'
            ).length;

          const submitted =
            requests.filter(
              request =>
                request.status === 'Submitted'
            ).length;

          const underReview =
            requests.filter(
              request =>
                request.status === 'Under Review'
            ).length;

          const approved =
            requests.filter(
              request =>
                request.status === 'Approved'
            ).length;

          const rejected =
            requests.filter(
              request =>
                request.status === 'Rejected'
            ).length;

          const changesRequested =
            requests.filter(
              request =>
                request.status === 'Changes Requested'
            ).length;


          return {

            total:
              requests.length,

            draft,

            submitted,

            underReview,

            approved,

            rejected,

            changesRequested,

            completed:
              approved + rejected

          };

        })

      );

  }


  getRecentRequests(
    count = 5
  ): Observable<GovRequest[]> {

    return this.requestService
      .getRequests()
      .pipe(

        map(requests => {

          return [...requests]

            .sort((a, b) => {

              const first =
                a.submittedDate
                  ? new Date(
                      a.submittedDate
                    ).getTime()
                  : 0;

              const second =
                b.submittedDate
                  ? new Date(
                      b.submittedDate
                    ).getTime()
                  : 0;

              return second - first;

            })

            .slice(0, count);

        })

      );

  }


  getRequestsNeedingReview():
    Observable<GovRequest[]> {

    return this.requestService
      .getRequests()
      .pipe(

        map(requests =>

          requests.filter(
            request =>
              request.status ===
                'Submitted' ||
              request.status ===
                'Under Review'
          )

        )

      );

  }

}