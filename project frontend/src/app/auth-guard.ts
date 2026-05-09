import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth-service';
import Swal from 'sweetalert2';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.auth.isLoggedIn()) return true;

   Swal.fire({
  icon: 'warning',
  title: 'Login Required',
  text: 'Please login to continue!',
  confirmButtonText: 'Login',
  showCloseButton: true,
  customClass: {
    closeButton: 'swal-close-left'
  }
}).then((result) => {
  if (result.isConfirmed) {
    this.router.navigate(['/login']);
  }
}
);
return false; 
} 
}
