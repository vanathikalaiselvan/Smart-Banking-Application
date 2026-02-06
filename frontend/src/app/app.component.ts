import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from './services/auth.service';
import { ApiService } from './services/api.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  template: `
  <div class="app">
    <header class="topbar">
      <div class="brand" routerLink="/">SmartBank</div>

      <nav class="nav">
        <a routerLink="/">Home</a>
        <a routerLink="/dashboard" *ngIf="auth.isLoggedIn()">Dashboard</a>
        <a routerLink="/register" *ngIf="!auth.isLoggedIn()">Register</a>
        <a routerLink="/login" *ngIf="!auth.isLoggedIn()">Login</a>

        <div class="profile" *ngIf="auth.isLoggedIn()">
          <button class="pill" (click)="toggleProfile()">
            {{auth.getUsername()}} ▾
          </button>
          <div class="menu" *ngIf="showProfile">
            <div class="menu-title">Profile</div>
            <div class="menu-row"><span>Username:</span> <b>{{profileUsername}}</b></div>
            <div class="menu-row"><span>Total Account:</span> <b>{{totalAccounts}}</b></div>
            <button class="logout" (click)="logout()">Logout</button>
          </div>
        </div>
      </nav>
    </header>

    <main class="container">
      <router-outlet></router-outlet>
    </main>
  </div>
  `,
  styles: [`
    .app {
  min-height:100vh;
  background:
    linear-gradient(rgba(0,0,0,.45), rgba(0,0,0,.45)),
    url('/assets/bank-bg.jpg');
  background-size: cover;
  background-position: center;
}

    .topbar { display:flex; align-items:center; justify-content:space-between; padding:14px 18px; background: rgba(255,255,255,.12); backdrop-filter: blur(8px); color:#fff; position:sticky; top:0; z-index:10; }
    .brand { font-weight:900; letter-spacing:.6px; cursor:pointer; }
    .nav { display:flex; gap:12px; align-items:center; }
    .nav a { color:#fff; text-decoration:none; opacity:.92; font-weight:700; }
    .nav a:hover { opacity:1; text-decoration:underline; }
    .container { max-width:900px; margin:18px auto; padding:0 14px; }

    .profile{position:relative}
    .pill{background:rgba(255,255,255,.95); border:0; padding:8px 12px; border-radius:999px; cursor:pointer; font-weight:900;}
    .menu{position:absolute; right:0; top:42px; width:220px; background:#fff; color:#111827; border-radius:14px; padding:12px; box-shadow:0 12px 28px rgba(0,0,0,.18)}
    .menu-title{font-weight:900; margin-bottom:8px}
    .menu-row{display:flex; justify-content:space-between; gap:8px; font-size:14px; margin-bottom:10px}
    .logout{width:100%; background:#ef4444; color:#fff; border:0; padding:10px 12px; border-radius:12px; cursor:pointer; font-weight:900;}
  `]
})
export class AppComponent {
  showProfile = false;
  profileUsername = '';
  totalAccounts = 0;

  constructor(public auth: AuthService, private api: ApiService) {}

  toggleProfile() {
    this.showProfile = !this.showProfile;
    if (this.showProfile) {
      const u = this.auth.getUsername();
      this.api.profile(u).subscribe({
        next: (res: any) => this.profileUsername = res?.username || u,
        error: () => this.profileUsername = this.auth.getUsername()
      });
    }
  }
  ngOnInit() {
    this.profileUsername = this.auth.getUsername();
    console.log("USERNAME:", this.profileUsername);
    this.api.countAccounts(this.profileUsername).subscribe((res: any)=>{
      console.log("TOTAL ACC:", res.count);
      this.totalAccounts = res.count;
    });
  }


  logout() {
    this.auth.logout();
    location.href = '/';
  }
}
