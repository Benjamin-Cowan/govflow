import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export type RequestStatus =
  | 'Draft'
  | 'Submitted'
  | 'Under Review'
  | 'Approved'
  | 'Rejected'
  | 'Changes Requested';

export type RequestPriority =
  | 'Low'
  | 'Normal'
  | 'High'
  | 'Urgent';

export interface GovRequest {
  id: string;

  title: string;
  type: string;

  description: string;
  justification: string;

  status: RequestStatus;
  priority: RequestPriority;

  department: string;
  owner: string;

  submittedDate: string;
  requestedDate: string;

  estimatedCost: number;

  reviewer?: string;
  reviewComments?: string;
}

export interface CreateGovRequest {
  title: string;
  type: string;

  description: string;
  justification: string;

  priority: RequestPriority;
  department: string;

  requestedDate: string;
  estimatedCost: number;
}

@Injectable({
  providedIn: 'root'
})
export class RequestService {

  private requests: GovRequest[] = [

    {
      id: 'REQ-2024-0142',
      title: 'Travel Authorization',
      type: 'Travel',

      description:
        'Travel authorization request for attendance at the Federal Technology Conference in Washington, DC.',

      justification:
        'Attendance will provide training and networking opportunities related to technology modernization initiatives.',

      status: 'Under Review',
      priority: 'Normal',

      department: 'Information Technology',
      owner: 'Benjamin Cowan',

      submittedDate: '2024-05-14',
      requestedDate: '2024-06-01',

      estimatedCost: 2450,

      reviewer: 'Jennifer Smith'
    },

    {
      id: 'REQ-2024-0141',
      title: 'Laptop Replacement',
      type: 'Equipment',

      description:
        'Request to replace an aging development laptop that no longer meets current application development requirements.',

      justification:
        'The existing device has reached the end of its supported lifecycle and is experiencing performance issues.',

      status: 'Approved',
      priority: 'Normal',

      department: 'Information Technology',
      owner: 'Michael Torres',

      submittedDate: '2024-05-12',
      requestedDate: '2024-05-30',

      estimatedCost: 1850,

      reviewer: 'Jennifer Smith',

      reviewComments:
        'Approved based on equipment replacement policy.'
    },

    {
      id: 'REQ-2024-0140',
      title: 'Software License Renewal',
      type: 'Software',

      description:
        'Annual renewal of development and collaboration software licenses.',

      justification:
        'The licenses are required for continued software development and project collaboration.',

      status: 'Submitted',
      priority: 'High',

      department: 'Information Technology',
      owner: 'Sarah Johnson',

      submittedDate: '2024-05-11',
      requestedDate: '2024-05-25',

      estimatedCost: 8750
    },

    {
      id: 'REQ-2024-0139',
      title: 'Cybersecurity Training',
      type: 'Training',

      description:
        'Request for advanced cybersecurity awareness and incident response training.',

      justification:
        'Training supports agency security requirements and improves incident response readiness.',

      status: 'Under Review',
      priority: 'High',

      department: 'Cybersecurity',
      owner: 'David Williams',

      submittedDate: '2024-05-10',
      requestedDate: '2024-06-15',

      estimatedCost: 3200,

      reviewer: 'Jennifer Smith'
    },

    {
      id: 'REQ-2024-0138',
      title: 'Cloud Infrastructure Expansion',
      type: 'Infrastructure',

      description:
        'Expand cloud infrastructure capacity for upcoming application deployments.',

      justification:
        'Additional capacity is required to support projected application workloads.',

      status: 'Approved',
      priority: 'Urgent',

      department: 'Information Technology',
      owner: 'Benjamin Cowan',

      submittedDate: '2024-05-08',
      requestedDate: '2024-05-20',

      estimatedCost: 12500,

      reviewer: 'Robert Davis',

      reviewComments:
        'Approved for implementation.'
    },

    {
      id: 'REQ-2024-0137',
      title: 'Office Equipment Purchase',
      type: 'Equipment',

      description:
        'Purchase additional monitors and docking stations for new employees.',

      justification:
        'Equipment is required to support recently onboarded staff.',

      status: 'Rejected',
      priority: 'Low',

      department: 'Operations',
      owner: 'Amanda Miller',

      submittedDate: '2024-05-06',
      requestedDate: '2024-05-18',

      estimatedCost: 4100,

      reviewer: 'Robert Davis',

      reviewComments:
        'Please resubmit under the approved equipment purchasing contract.'
    },

    {
      id: 'REQ-2024-0136',
      title: 'Accessibility Audit',
      type: 'Compliance',

      description:
        'Conduct an accessibility audit of the agency public-facing web applications.',

      justification:
        'The audit will identify accessibility issues and support Section 508 compliance.',

      status: 'Draft',
      priority: 'Normal',

      department: 'Digital Services',
      owner: 'Benjamin Cowan',

      submittedDate: '',
      requestedDate: '2024-07-01',

      estimatedCost: 6500
    }

  ];

  getRequests(): Observable<GovRequest[]> {

    return of([
      ...this.requests
    ]);

  }

  getRequestById(
    id: string
  ): Observable<GovRequest | undefined> {

    const request =
      this.requests.find(
        request =>
          request.id === id
      );

    return of(request);

  }

  createRequest(
    requestData: CreateGovRequest
  ): Observable<GovRequest> {

    const newRequest: GovRequest = {

      id:
        this.generateRequestId(),

      ...requestData,

      status:
        'Submitted',

      owner:
        'Benjamin Cowan',

      submittedDate:
        this.getCurrentDate()

    };

    this.requests.unshift(
      newRequest
    );

    return of({
      ...newRequest
    });

  }

  saveDraft(
    requestData: CreateGovRequest
  ): Observable<GovRequest> {

    const draft: GovRequest = {

      id:
        this.generateRequestId(),

      ...requestData,

      status:
        'Draft',

      owner:
        'Benjamin Cowan',

      submittedDate:
        ''

    };

    this.requests.unshift(
      draft
    );

    return of({
      ...draft
    });

  }

  updateRequest(
    id: string,
    updates: Partial<GovRequest>
  ): Observable<GovRequest | undefined> {

    const index =
      this.requests.findIndex(
        request =>
          request.id === id
      );

    if (index === -1) {

      return of(undefined);

    }

    const currentRequest =
      this.requests[index];

    const updatedRequest: GovRequest = {

      ...currentRequest,
      ...updates,

      id:
        currentRequest.id

    };

    this.requests[index] =
      updatedRequest;

    return of({
      ...updatedRequest
    });

  }

  submitDraft(
    id: string,
    updates?: Partial<GovRequest>
  ): Observable<GovRequest | undefined> {

    const index =
      this.requests.findIndex(
        request =>
          request.id === id
      );

    if (index === -1) {
      return of(undefined);
    }

    const currentRequest =
      this.requests[index];

    if (
      currentRequest.status !==
      'Draft'
    ) {

      return of(undefined);

    }

    const submittedRequest:
      GovRequest = {

      ...currentRequest,
      ...updates,

      id:
        currentRequest.id,

      status:
        'Submitted',

      submittedDate:
        this.getCurrentDate()

    };

    this.requests[index] =
      submittedRequest;

    return of({
      ...submittedRequest
    });

  }

  deleteRequest(
    id: string
  ): Observable<boolean> {

    const index =
      this.requests.findIndex(
        request =>
          request.id === id
      );

    if (index === -1) {

      return of(false);

    }

    this.requests.splice(
      index,
      1
    );

    return of(true);

  }

  approveRequest(
    id: string,
    comments: string
  ): Observable<GovRequest | undefined> {

    return this.reviewRequest(
      id,
      'Approved',
      comments
    );

  }

  rejectRequest(
    id: string,
    comments: string
  ): Observable<GovRequest | undefined> {

    return this.reviewRequest(
      id,
      'Rejected',
      comments
    );

  }

  requestChanges(
    id: string,
    comments: string
  ): Observable<GovRequest | undefined> {

    return this.reviewRequest(
      id,
      'Changes Requested',
      comments
    );

  }

  startReview(
    id: string
  ): Observable<GovRequest | undefined> {

    const request =
      this.requests.find(
        request =>
          request.id === id
      );

    if (!request) {

      return of(undefined);

    }

    request.status =
      'Under Review';

    return of({
      ...request
    });

  }

  private reviewRequest(
    id: string,
    status:
      | 'Approved'
      | 'Rejected'
      | 'Changes Requested',
    comments: string
  ): Observable<GovRequest | undefined> {

    const request =
      this.requests.find(
        request =>
          request.id === id
      );

    if (!request) {

      return of(undefined);

    }

    request.status =
      status;

    request.reviewComments =
      comments;

    request.reviewer =
      'Jennifer Smith';

    return of({
      ...request
    });

  }

  private generateRequestId(): string {

    const numbers =
      this.requests
        .map(request => {

          const lastPart =
            request.id
              .split('-')
              .pop();

          return Number(
            lastPart
          );

        })
        .filter(number =>
          !Number.isNaN(number)
        );

    const highest =
      numbers.length > 0
        ? Math.max(...numbers)
        : 0;

    const next =
      highest + 1;

    return (
      'REQ-2024-' +
      next
        .toString()
        .padStart(4, '0')
    );

  }

  private getCurrentDate(): string {

    return new Date()
      .toISOString()
      .split('T')[0];

  }

}