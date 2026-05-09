import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import Swal from 'sweetalert2';
// import { Form } from '../form/form'; // ✅ standalone form component




@Component({
  selector: 'app-lighting',
  standalone: true,
  imports: [CommonModule, RouterModule,ReactiveFormsModule,HttpClientModule],
  templateUrl: './lighting.html',
  styleUrls: ['./lighting.css'],
})
export class LightingComponent {
openFormPopup() {
throw new Error('Method not implemented.');
}
  customizedForm!: FormGroup;
name: any;
email: any;
address: any;
phone: any;
touchForm: any;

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

