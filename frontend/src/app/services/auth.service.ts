import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  setUsername(username: string) { localStorage.setItem('username', username); }
  getUsername(): string { return localStorage.getItem('username') || ''; }
  // isLoggedIn(): boolean { return this.getUsername().length > 0; }
   isLoggedIn(): boolean {
    return !!localStorage.getItem('username');
  }
  logout() { localStorage.removeItem('username'); }
}
