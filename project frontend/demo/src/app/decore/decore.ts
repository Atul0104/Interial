import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-decore',
  standalone: true,
  imports: [CommonModule, RouterModule, ReactiveFormsModule,HttpClientModule],
  templateUrl: './decore.html',
  styleUrls: ['./decore.css']
})
export class Decore implements OnInit{
 customizedForm!: FormGroup;
name: any;
email: any;
address: any;
phone: any;
messagee:any;
touchForm: any;

  decorItems = [
    {
      title: 'Wall Art',
      description: 'Add personality and depth to your walls with striking canvases and frames.',
      image: '/kitchen/kitchen-6.png'
    },
    {
      title: 'Designer Vases',
      description: 'Style your shelves and tables with timeless vase designs that stand out.',
      image: '/kitchen/kitchen-6.png'
    },
    {
      title: 'Elegant Rugs',
      description: 'Soft textures and rich patterns to tie your room together beautifully.',
      image: '/kitchen/kitchen-6.png'
    },
    {
      title: 'Lighting',
      description: 'Transform mood with creative light placements and smart fixtures.',
      image: '/kitchen/kitchen-6.png'
    },
    {
      title: 'Indoor Plants',
      description: 'Bring freshness and natural vibes indoors with potted greens and succulents.',
      image: '/kitchen/kitchen-6.png'
    },
    {
      title: 'Accent Furniture',
      description: 'Modern minimal furniture that’s stylish and space-saving for every room.',
      image: '/kitchen/kitchen-6.png'
    }
  ];

 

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