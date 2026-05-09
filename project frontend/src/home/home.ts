import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [CommonModule ,RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {
  title = 'veda-living';
  image = '/logo.png';

  card=[
    {title:'soft sitting', img :'/image.webp'},
    {title:'soft sitting', img :'/image.webp'},
    {title:'soft sitting', img :'/image.webp'},
    {title:'soft sitting', img :'/image.webp'},
    {title:'soft sitting', img :'/image.webp'},
    {title:'soft sitting', img :'/image.webp'},
    {title:'soft sitting', img :'/image.webp'}

  ]

  
}
