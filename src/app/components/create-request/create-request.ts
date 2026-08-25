import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

import {
  CreateRequestData,
  CreateRequestService
} from '../../services/create-request.service';

import type {
  RequestPriority
} from '../../services/request.service';

@Component({
  selector: 'app-create-request',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './create-request.html',
  styleUrl: './create-request.css'
})
export class CreateRequestComponent {

  currentStep = 1;

  submitted = false;
  savingDraft = false;

  requestForm: FormGroup;

  requestTypes: string[] = [
    'Travel',
    'Software',
    'Equipment',
    'Training',
    'Infrastructure',
    'Compliance'
  ];

  priorities: RequestPriority[] = [
    'Low',
    'Normal',
    'High',
    'Urgent'
  ];

  departments: string[] = [
    'Information Technology',
    'Cybersecurity',
    'Digital Services',
    'Operations',
    'Finance',
    'Human Resources'
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private createRequestService: CreateRequestService
  ) {

    this.requestForm = this.fb.group({
      requestType: [
        '',
        Validators.required
      ],

      title: [
        '',
        [
          Validators.required,
          Validators.minLength(5)
        ]
      ],

      department: [
        '',
        Validators.required
      ],

      priority: [
        'Normal',
        Validators.required
      ],

      requestedDate: [
        '',
        Validators.required
      ],

      estimatedCost: [
        0,
        Validators.min(0)
      ],

      description: [
        '',
        [
          Validators.required,
          Validators.minLength(10)
        ]
      ],

      justification: [
        '',
        [
          Validators.required,
          Validators.minLength(10)
        ]
      ]
    });

  }

  get f() {
    return this.requestForm.controls;
  }

  nextStep(): void {

    if (this.currentStep === 1) {

      const requestType =
        this.f['requestType'];

      requestType.markAsTouched();

      if (requestType.invalid) {
        return;
      }

      this.currentStep = 2;
      return;
    }

    if (this.currentStep === 2) {

      const controls = [
        'title',
        'department',
        'priority',
        'requestedDate',
        'estimatedCost',
        'description',
        'justification'
      ];

      let valid = true;

      controls.forEach(controlName => {

        const control =
          this.f[controlName];

        control.markAsTouched();

        if (control.invalid) {
          valid = false;
        }

      });

      if (!valid) {
        return;
      }

      this.currentStep = 3;
    }

  }

  previousStep(): void {

    if (this.currentStep > 1) {
      this.currentStep--;
    }

  }

  goToStep(
    step: number
  ): void {

    if (step < this.currentStep) {
      this.currentStep = step;
    }

  }

  private getRequestData():
    CreateRequestData {

    const values =
      this.requestForm.getRawValue();

    return {
      title:
        values.title ?? '',

      type:
        values.requestType ?? '',

      department:
        values.department ?? '',

      priority:
        values.priority as RequestPriority,

      requestedDate:
        values.requestedDate ?? '',

      estimatedCost:
        Number(
          values.estimatedCost ?? 0
        ),

      description:
        values.description ?? '',

      justification:
        values.justification ?? ''
    };

  }

  saveDraft(): void {

    this.savingDraft = true;

    const data =
      this.getRequestData();

    this.createRequestService
      .saveDraft(data)
      .subscribe({

        next: request => {

          this.savingDraft = false;

          this.router.navigate([
            '/requests',
            request.id
          ]);

        },

        error: error => {

          this.savingDraft = false;

          console.error(
            'Unable to save draft:',
            error
          );

        }

      });

  }

  submitRequest(): void {

    this.submitted = true;

    if (this.requestForm.invalid) {

      this.requestForm
        .markAllAsTouched();

      if (
        this.f['requestType'].invalid
      ) {
        this.currentStep = 1;
      } else {
        this.currentStep = 2;
      }

      return;
    }

    const data =
      this.getRequestData();

    this.createRequestService
      .createRequest(data)
      .subscribe({

        next: request => {

          this.router.navigate([
            '/requests',
            request.id
          ]);

        },

        error: error => {

          console.error(
            'Unable to create request:',
            error
          );

        }

      });

  }

  cancel(): void {

    this.router.navigate([
      '/requests'
    ]);

  }

}