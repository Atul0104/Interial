import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  setToken(token: string) {
    throw new Error('Method not implemented.');
  }
  private isUserLoggedIn = false;

  login(_token: any) {
    this.isUserLoggedIn = true;
  }

  logout() {
    this.isUserLoggedIn = false;
  }

  isLoggedIn(): boolean {
    return this.isUserLoggedIn;
  }
}