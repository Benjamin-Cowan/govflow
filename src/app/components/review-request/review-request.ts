import { CommonModule } from '@angular/common';

import {
  Component,
  OnInit
} from '@angular/core';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router,
  RouterLink
} from '@angular/router';

import {
  GovRequest,
  RequestService
} from '../../services/request.service';


type ReviewDecision =
  | 'Approve'
  | 'Reject'
  | 'Request Changes';


interface RequestDocument {
  name: string;
  size: string;
  uploaded: string;
}


@Component({
  selector: 'app-review-request',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterLink
  ],

  templateUrl:
    './review-request.html',

  styleUrl:
    './review-request.css'
})
export class ReviewRequestComponent
  implements OnInit {

  requestId = '';

  request?: GovRequest;

  reviewForm: FormGroup;

  submitted = false;

  selectedDecision:
    ReviewDecision | null = null;


  documents: RequestDocument[] = [
    {
      name:
        'travel-itinerary.pdf',

      size:
        '425 KB',

      uploaded:
        'May 14, 2024'
    },

    {
      name:
        'conference-registration.pdf',

      size:
        '218 KB',

      uploaded:
        'May 14, 2024'
    }
  ];


  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private requestService: RequestService
  ) {

    this.reviewForm =
      this.fb.group({

        comments: [
          '',
          [
            Validators.maxLength(
              1000
            )
          ]
        ]

      });

  }


  /* =========================
     INIT
  ========================= */

  ngOnInit(): void {

    /*
     * Subscribe to route changes.
     *
     * This fixes navigation between
     * different request IDs while
     * Angular reuses this component.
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


        /*
         * Reset review UI when
         * another request loads.
         */

        this.resetReview();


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


        this.request =
          request;

      });

  }


  /* =========================
     RESET REVIEW
  ========================= */

  resetReview(): void {

    this.selectedDecision = null;

    this.submitted = false;


    this.reviewForm.reset({
      comments: ''
    });

  }


  /* =========================
     COMMENTS
  ========================= */

  get comments() {

    return this.reviewForm
      .controls['comments'];

  }


  /* =========================
     DECISION
  ========================= */

  chooseDecision(
    decision: ReviewDecision
  ): void {

    this.selectedDecision =
      decision;

    this.submitted = false;


    /*
     * Remove only our custom
     * requiredForDecision error.
     *
     * Keep other validation errors,
     * such as maxlength.
     */

    const currentErrors =
      this.comments.errors;


    if (
      currentErrors?.[
        'requiredForDecision'
      ]
    ) {

      const newErrors = {
        ...currentErrors
      };


      delete newErrors[
        'requiredForDecision'
      ];


      this.comments.setErrors(
        Object.keys(
          newErrors
        ).length > 0
          ? newErrors
          : null
      );

    }

  }


  /* =========================
     SUBMIT DECISION
  ========================= */

  submitDecision(): void {

    this.submitted = true;


    if (
      !this.request ||
      !this.selectedDecision
    ) {
      return;
    }


    const commentValue =
      (
        this.comments.value
        ?? ''
      )
        .toString()
        .trim();


    /*
     * Comments are mandatory
     * for Reject and
     * Request Changes.
     */

    if (
      (
        this.selectedDecision ===
          'Reject'

        ||

        this.selectedDecision ===
          'Request Changes'
      )

      &&

      !commentValue
    ) {

      this.comments.setErrors({
        ...(this.comments.errors ?? {}),

        requiredForDecision: true
      });


      this.comments
        .markAsTouched();


      return;

    }


    if (
      this.reviewForm.invalid
    ) {
      return;
    }


    switch (
      this.selectedDecision
    ) {


      /* APPROVE */

      case 'Approve':

        this.requestService
          .approveRequest(
            this.request.id,
            commentValue
          )
          .subscribe(updated => {

            this.handleReviewComplete(
              updated
            );

          });

        break;


      /* REJECT */

      case 'Reject':

        this.requestService
          .rejectRequest(
            this.request.id,
            commentValue
          )
          .subscribe(updated => {

            this.handleReviewComplete(
              updated
            );

          });

        break;


      /* REQUEST CHANGES */

      case 'Request Changes':

        this.requestService
          .requestChanges(
            this.request.id,
            commentValue
          )
          .subscribe(updated => {

            this.handleReviewComplete(
              updated
            );

          });

        break;

    }

  }


  /* =========================
     REVIEW COMPLETE
  ========================= */

  private handleReviewComplete(
    request:
      GovRequest | undefined
  ): void {

    if (!request) {
      return;
    }


    /*
     * Navigate back to details.
     *
     * RequestDetailsComponent now
     * listens to paramMap, so it
     * will load the correct data.
     */

    this.router.navigate([
      '/requests',
      request.id
    ]);

  }


  /* =========================
     CANCEL
  ========================= */

  cancel(): void {

    if (!this.request) {

      this.router.navigate([
        '/requests'
      ]);

      return;

    }


    this.router.navigate([
      '/requests',
      this.request.id
    ]);

  }


  /* =========================
     DOCUMENTS
  ========================= */

  downloadDocument(
    document: RequestDocument
  ): void {

    console.log(
      'Download:',
      document.name
    );

  }

}