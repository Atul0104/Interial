import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Product } from '../product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule,RouterModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css'
})
export class ProductDetails implements OnInit {
  item:any;
  constructor(private route :ActivatedRoute,
    private product:Product
  ){}

 ngOnInit():void{
  const id = Number(this.route.snapshot.paramMap.get('id'));
  this.item = this.product.getProductById(id);
 }

}
