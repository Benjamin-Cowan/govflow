import { CommonModule } from '@angular/common';
import {
  Component,
  OnInit
} from '@angular/core';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import {
  GovRequest,
  RequestService
} from '../../services/request.service';


interface WorkflowItem {
  title: string;
  description: string;
  user: string;
  date: string;

  completed: boolean;

  active?: boolean;
  rejected?: boolean;
  changesRequested?: boolean;
}


@Component({
  selector: 'app-request-details',

  standalone: true,

  imports: [
    CommonModule,
    RouterLink
  ],

  templateUrl:
    './request-details.html',

  styleUrl:
    './request-details.css'
})
export class RequestDetailsComponent
  implements OnInit {

  requestId = '';

  request?: GovRequest;

  workflow: WorkflowItem[] = [];


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private requestService: RequestService
  ) {}


  /* =========================
     INIT
  ========================= */

  ngOnInit(): void {

    /*
     * Subscribe instead of using
     * route.snapshot.
     *
     * This allows Angular to update
     * this component when navigating
     * from:
     *
     * /requests/REQ-2024-0142
     *
     * to:
     *
     * /requests/REQ-2024-0139
     *
     * without destroying and
     * recreating the component.
     */

    this.route.paramMap
      .subscribe(params => {

        this.requestId =
          params.get('id') ?? '';


        if (!this.requestId) {

          this.router.navigate([
            '/requests'
          ]);

          return;

        }


        this.loadRequest();

      });

  }


  /* =========================
     LOAD REQUEST
  ========================= */

  loadRequest(): void {

    this.requestService
      .getRequestById(
        this.requestId
      )
      .subscribe(request => {

        if (!request) {

          this.router.navigate([
            '/requests'
          ]);

          return;

        }


        this.request = request;


        /*
         * Rebuild workflow whenever
         * another request is loaded.
         */

        this.buildWorkflow();

      });

  }


  /* =========================
     WORKFLOW
  ========================= */

  buildWorkflow(): void {

    if (!this.request) {
      this.workflow = [];
      return;
    }


    const status =
      this.request.status;


    /*
     * Every request starts with
     * Request Created.
     */

    this.workflow = [
      {
        title:
          'Request Created',

        description:
          'Request was created.',

        user:
          this.request.owner,

        date:
          this.request.submittedDate
            || '',

        completed: true
      }
    ];


    /*
     * DRAFT
     */

    if (
      status === 'Draft'
    ) {

      this.workflow.push({
        title:
          'Submit Request',

        description:
          'Request has not yet been submitted.',

        user:
          this.request.owner,

        date: '',

        completed: false,

        active: true
      });


      return;

    }


    /*
     * Any non-draft request
     * has been submitted.
     */

    this.workflow.push({
      title:
        'Submitted',

      description:
        'Request was submitted for review.',

      user:
        this.request.owner,

      date:
        this.request.submittedDate,

      completed: true
    });


    /*
     * SUBMITTED
     */

    if (
      status === 'Submitted'
    ) {

      this.workflow.push({
        title:
          'Manager Review',

        description:
          'Waiting for a reviewer to begin review.',

        user:
          this.request.reviewer
          ?? 'Pending',

        date: '',

        completed: false,

        active: true
      });


      this.workflow.push({
        title:
          'Final Decision',

        description:
          'Awaiting review decision.',

        user:
          'Pending',

        date: '',

        completed: false
      });


      return;

    }


    /*
     * UNDER REVIEW
     */

    if (
      status === 'Under Review'
    ) {

      this.workflow.push({
        title:
          'Manager Review',

        description:
          'Request is currently being reviewed.',

        user:
          this.request.reviewer
          ?? 'Reviewer',

        date: '',

        completed: false,

        active: true
      });


      this.workflow.push({
        title:
          'Final Decision',

        description:
          'Awaiting review decision.',

        user:
          'Pending',

        date: '',

        completed: false
      });


      return;

    }


    /*
     * APPROVED
     */

    if (
      status === 'Approved'
    ) {

      this.workflow.push({
        title:
          'Manager Review',

        description:
          'Request review was completed.',

        user:
          this.request.reviewer
          ?? 'Reviewer',

        date: '',

        completed: true
      });


      this.workflow.push({
        title:
          'Approved',

        description:
          this.request.reviewComments
            || 'Request was approved.',

        user:
          this.request.reviewer
          ?? 'Reviewer',

        date: '',

        completed: true
      });


      return;

    }


    /*
     * REJECTED
     */

    if (
      status === 'Rejected'
    ) {

      this.workflow.push({
        title:
          'Manager Review',

        description:
          'Request review was completed.',

        user:
          this.request.reviewer
          ?? 'Reviewer',

        date: '',

        completed: true
      });


      this.workflow.push({
        title:
          'Rejected',

        description:
          this.request.reviewComments
            || 'Request was rejected.',

        user:
          this.request.reviewer
          ?? 'Reviewer',

        date: '',

        completed: false,

        rejected: true
      });


      return;

    }


    /*
     * CHANGES REQUESTED
     */

    if (
      status ===
      'Changes Requested'
    ) {

      this.workflow.push({
        title:
          'Manager Review',

        description:
          'The reviewer completed the initial review.',

        user:
          this.request.reviewer
          ?? 'Reviewer',

        date: '',

        completed: true
      });


      this.workflow.push({
        title:
          'Changes Requested',

        description:
          this.request.reviewComments
            ||
            'The requester must update and resubmit the request.',

        user:
          this.request.owner,

        date: '',

        completed: false,

        active: true,

        changesRequested: true
      });

    }

  }


  /* =========================
     REVIEW
  ========================= */

  reviewRequest(): void {

    if (!this.request) {
      return;
    }


    this.router.navigate([
      '/requests',
      this.request.id,
      'review'
    ]);

  }


  /* =========================
     STATUS CLASS
  ========================= */

  getStatusClass(
    status: string
  ): string {

    return status
      .toLowerCase()
      .replace(/\s+/g, '-');

  }

}