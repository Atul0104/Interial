import { CommonModule } from '@angular/common';
import { Component, OnInit, Renderer2 } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

declare var AOS: any;

@Component({
  selector: 'app-living',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule,HttpClientModule],
  templateUrl: './living.html',
  styleUrls: ['./living.css']
})
export class Living implements OnInit {

  isDay: boolean = true;
  customizedForm!: FormGroup;

  constructor(
    private renderer: Renderer2,
    private fb: FormBuilder,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    AOS.init();

    // Reactive form initialization
    this.customizedForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(15)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required, Validators.maxLength(30)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      messagee: ['', [Validators.required, Validators.maxLength(200)]],
    });
  }

  toggleMood(): void {
    const hero = document.getElementById('hero');
    if (hero) {
      const imageUrl = this.isDay 
        ? "url('/living/living-8.jpg')" 
        : "url('/living/living-4.jpg')";
      this.renderer.setStyle(hero, 'background-image', imageUrl);
      this.isDay = !this.isDay;
    }
  }

  toggleTheme(): void {
    const body = document.body;
    if (body.classList.contains('dark-mode')) {
      this.renderer.removeClass(body, 'dark-mode');
    } else {
      this.renderer.addClass(body, 'dark-mode');
    }
  }

  onSubmit(): void {
    if (this.customizedForm.valid) {
      const customizedData = this.customizedForm.value;

      this.http.post('http://localhost:8089/api/contact', customizedData).subscribe({
        next: () => {
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'submitted successfully',
            showConfirmButton: false,
            timer: 1500
          });
          this.customizedForm.reset();
        },
        error: (err) => {
          console.error('Error submitting data:', err);
          Swal.fire({
            icon: 'error',
            title: 'Submission Failed',
            text: 'Please try again later.'
          });
        },
      });
    } else {
      this.customizedForm.markAllAsTouched();
    }
  }
}
