import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-kitchen',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterModule,HttpClientModule],
  templateUrl: './curtains.html',
  styleUrl:'./curtains.css'
})
export class Curtains{
  customizedForm!: FormGroup;
name: any;
email: any;
address: any;
phone: any;
messagee:any;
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