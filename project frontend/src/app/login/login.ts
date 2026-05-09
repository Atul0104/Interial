import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit {
  isLogin: boolean = true;
  loginForm: FormGroup;
  signupForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router,
    private auth: AuthService   // ✅ inject AuthService
  ) {
    // Login form
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Signup form
    this.signupForm = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  ngOnInit(): void {}

  switchToSignUp(event: Event): void {
    event.preventDefault();
    this.isLogin = false;
  }

  switchToLogin(event: Event): void {
    event.preventDefault();
    this.isLogin = true;
  }

  // ✅ LOGIN METHOD
  onLogin(): void {
    if (this.loginForm.valid) {
      const loginData = this.loginForm.value;

      this.http.post('http://localhost:8089/api/login', loginData).subscribe({
        next: (res: any) => {
          // ✅ use token from backend OR fallback
          const token = res.token || 'myAuthToken';
          localStorage.setItem('token', token);

          // ✅ update AuthService
          this.auth.login(token);

          Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'Login successful!',
            showConfirmButton: false,
            timer: 1500
          });

          this.loginForm.reset();
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Error during login:', err);
          Swal.fire({
            icon: 'error',
            title: 'Login Failed',
            text: err.error?.message || 'Invalid username or password.'
          });
        }
      });
    } else {
      this.loginForm.markAllAsTouched();
    }
  }

  // ✅ SIGNUP METHOD
  onSignUp(): void {
    if (this.signupForm.valid) {
      const signupData = this.signupForm.value;

      this.http.post('http://localhost:8089/api/signup', signupData).subscribe({
        next: (res: any) => {
          const token = res.token || 'myAuthToken';
          localStorage.setItem('token', token);

          // ✅ update AuthService
          this.auth.login(token);

          Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'Sign up successful!'
          });

          this.signupForm.reset();
          this.router.navigate(['/home']);
        },
        error: (err) => {
          console.error('Error during signup:', err);
          Swal.fire({
            icon: 'error',
            title: 'Sign Up Failed',
            text: err.error?.message || 'Please try again later.'
          });
        }
      });
    } else {
      this.signupForm.markAllAsTouched();
    }
  }

  // ✅ LOGOUT METHOD
  onLogout(): void {
    this.auth.logout();
    Swal.fire({
      icon: 'info',
      title: 'Logged out',
      showConfirmButton: false,
      timer: 1200
    });
    this.router.navigate(['/login']);
  }
}
