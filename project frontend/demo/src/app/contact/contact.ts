import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-contact',
  imports: [CommonModule,RouterModule,ReactiveFormsModule,HttpClientModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  standalone: true
})
export class Contact implements OnInit {
 customizedForm!: FormGroup;
name: any;
email: any;
phone: any;
messagee:any;
touchForm: any;

  constructor(private fb: FormBuilder, private http: HttpClient) {}

  ngOnInit(): void {
    this.customizedForm = this.fb.group({
      name: ['', [Validators.required, Validators.maxLength(40)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      address: ['', [Validators.required, Validators.maxLength(100)]],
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

