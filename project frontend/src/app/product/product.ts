import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product.html',
  styleUrls: ['./product.css']
})
export class ProductComponent {
  cards = [
    { id: 1, title: 'card 1', content: 'this is first card', price: 2000 },
    { id: 2, title: 'card 2', content: 'this is second card', price: 2000 },
    { id: 3, title: 'card 3', content: 'this is third card', price: 2000 },
    { id: 4, title: 'card 4', content: 'this is fourth card', price: 2000 },
    { id: 5, title: 'card 5', content: 'this is fifth card', price: 2000 },
    { id: 6, title: 'card 6', content: 'this is sixth card', price: 2000 },
    { id: 7, title: 'card 7', content: 'this is seventh card', price: 2000 },
    { id: 8, title: 'card 8', content: 'this is eighth card', price: 2000 },
    { id: 9, title: 'card 9', content: 'this is nineth card', price: 2000 },
    { id: 10, title: 'card 10', content: 'this is tenth card', price: 2000 },
  ];

  constructor(private router: Router) {}

  viewDetails(id: number) {
    this.router.navigate(['/product-details', id]);
  }
}
