import { CommonModule, isPlatformBrowser } from '@angular/common';
import {
  Component,
  Inject,
  PLATFORM_ID
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router } from '@angular/router';

interface DemoUser {
  email: string;
  password: string;
  name: string;
  role: string;
  department: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule
  ],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginForm: FormGroup;

  submitted = false;
  showPassword = false;
  loginError = '';

  sampleUser: DemoUser = {
    email: 'benjamin.cowan@agency.gov',
    password: 'GovFlow123!',
    name: 'Benjamin Cowan',
    role: 'Request Manager',
    department: 'Information Technology'
  };

  constructor(
    private fb: FormBuilder,
    private router: Router,
    @Inject(PLATFORM_ID)
    private platformId: object
  ) {
    this.loginForm = this.fb.group({
      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],
      password: [
        '',
        Validators.required
      ]
    });
  }

  get f() {
    return this.loginForm.controls;
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  useDemoAccount(): void {
    this.loginForm.patchValue({
      email: this.sampleUser.email,
      password: this.sampleUser.password
    });

    this.submitted = false;
    this.loginError = '';
  }

  login(): void {
    this.submitted = true;
    this.loginError = '';

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const email =
      this.loginForm.get('email')?.value;

    const password =
      this.loginForm.get('password')?.value;

    if (
      email === this.sampleUser.email &&
      password === this.sampleUser.password
    ) {
      const loggedInUser = {
        name: this.sampleUser.name,
        email: this.sampleUser.email,
        role: this.sampleUser.role,
        department: this.sampleUser.department
      };

      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem(
          'govflowUser',
          JSON.stringify(loggedInUser)
        );

        localStorage.setItem(
          'govflowLoggedIn',
          'true'
        );
      }

      this.router.navigate(['/dashboard']);

      return;
    }

    this.loginError =
      'Invalid email or password. Use the demo credentials shown above.';
  }

  pivLogin(): void {
    this.loginError =
      'PIV / CAC authentication is not available in this demo.';
  }
}