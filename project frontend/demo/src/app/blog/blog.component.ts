import { CommonModule } from '@angular/common';
import { AfterViewInit, Component } from '@angular/core';
import {  RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './blog.html',
  styleUrls: ['./blog.css']
})
export class BlogComponent implements AfterViewInit {
ngAfterViewInit(): void {
    for (let i = 1; i <= 6; i++) {
      let modal = document.getElementById(`blogModal${i}`);
      if (modal) {
        modal.addEventListener('hidden.bs.modal', function () {
          let iframe = document.getElementById(`video${i}`) as HTMLIFrameElement;
          if (iframe) {
            iframe.src = iframe.src;
          }
        });
      }
    }
  }
}





