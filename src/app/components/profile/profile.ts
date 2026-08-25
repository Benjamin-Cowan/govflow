import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent {
  isEditing = false;

  profileForm: FormGroup;

  user = {
    firstName: 'Benjamin',
    lastName: 'Cowan',
    email: 'benjamin.cowan@agency.gov',
    phone: '(703) 555-0194',
    role: 'Request Manager',
    department: 'Information Technology',
    employeeId: 'EMP-10428',
    location: 'Washington, DC',
    supervisor: 'Jennifer Smith'
  };

  constructor(private fb: FormBuilder) {
    this.profileForm = this.fb.group({
      firstName: [
        this.user.firstName,
        Validators.required
      ],
      lastName: [
        this.user.lastName,
        Validators.required
      ],
      email: [
        this.user.email,
        [
          Validators.required,
          Validators.email
        ]
      ],
      phone: [this.user.phone],
      location: [this.user.location],

      emailNotifications: [true],
      statusNotifications: [true],
      approvalNotifications: [true],
      weeklySummary: [false]
    });

    this.profileForm.disable();
  }

  get f() {
    return this.profileForm.controls;
  }

  editProfile(): void {
    this.isEditing = true;
    this.profileForm.enable();
  }

  cancelEdit(): void {
    this.isEditing = false;

    this.profileForm.reset({
      firstName: this.user.firstName,
      lastName: this.user.lastName,
      email: this.user.email,
      phone: this.user.phone,
      location: this.user.location,
      emailNotifications: true,
      statusNotifications: true,
      approvalNotifications: true,
      weeklySummary: false
    });

    this.profileForm.disable();
  }

  saveProfile(): void {
    if (this.profileForm.invalid) {
      this.profileForm.markAllAsTouched();
      return;
    }

    const values =
      this.profileForm.getRawValue();

    this.user.firstName =
      values.firstName;

    this.user.lastName =
      values.lastName;

    this.user.email =
      values.email;

    this.user.phone =
      values.phone;

    this.user.location =
      values.location;

    console.log(
      'Profile saved:',
      values
    );

    this.isEditing = false;
    this.profileForm.disable();
  }

  get initials(): string {
    return (
      this.user.firstName.charAt(0) +
      this.user.lastName.charAt(0)
    ).toUpperCase();
  }
}