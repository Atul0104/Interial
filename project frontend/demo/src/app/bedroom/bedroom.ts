import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-bedroom',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule, HttpClientModule],
  templateUrl: './bedroom.html',
  styleUrls: ['./bedroom.css']
})
export class BedroomComponent {
  customizedForm!: FormGroup;

  moodImages: any = {
    morning: {
      image: '/bedroom/bedroom-5.jpg',
      text: 'Bright & Energizing Morning Bedroom'
    },
    evening: {
      image: '/bedroom/bedroom-1.jpg',
      text: 'Warm & Relaxing Evening Ambience'
    },
    night: {
      image: '/bedroom/bedroom-6.jpg',
      text: 'Cozy & Peaceful Night Setup'
    }
  };

  currentMood = {
    image: '/bedroom/bedroom-7.jpg',
    text: 'Select a mood to preview'
  };

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.customizedForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(15)]],
      email: ['', [Validators.required, Validators.email]],
      address: ['', [Validators.required, Validators.maxLength(30)]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      messagee: ['', [Validators.required, Validators.maxLength(200)]],
    });
  }

  changeMood(type: string): void {
    this.currentMood = this.moodImages[type];
  }

  onSubmit(): void {
    if (this.customizedForm.valid) {
      const customizedData = this.customizedForm.value;

      this.http.post('http://localhost:8089/api/contact', customizedData).subscribe({
        next: () => {
          Swal.fire({
            position: 'center',
            icon: 'success',
            title: 'Submitted successfully',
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
