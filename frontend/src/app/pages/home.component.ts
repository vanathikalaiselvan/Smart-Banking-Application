import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="card">
    <h1>Welcome to SmartBank</h1>
    <p class="sub">Simple. Smart. Easy.</p>

    <div class="grid">
      <div class="tile">
        <h3>Fast & Clean</h3>
        <p>Register/Login with clear messages.</p>
      </div>
      <div class="tile">
        <h3>Core Banking</h3>
        <p>Create account, deposit, withdraw, transfer and check balance.</p>
      </div>
      <div class="tile">
        <h3>Smart Dashboard</h3>
        <p>All features in one place + profile & logout.</p>
      </div>
    </div>

    <div class="actions">
      <a class="btn" routerLink="/register" *ngIf="!auth.isLoggedIn()">Register</a>
      <a class="btn" routerLink="/login" *ngIf="!auth.isLoggedIn()">Login</a>
      <a class="btn" routerLink="/dashboard" *ngIf="auth.isLoggedIn()">Go to Dashboard</a>
    </div>
  </div>
  `,
  styles: [`
    .card {
  background: rgba(0, 0, 0, 0);   /* transparent */
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);

  border-radius: 20px;
  padding: 30px;

  border: 1px solid rgba(255, 255, 255, 0.25);
  box-shadow: 0 20px 40px rgba(0,0,0,0.35);
}

    .sub { margin:0 0 18px; opacity:.75; }
    .grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin: 16px 0; }
    .tile { background: rgba(255, 255, 255, 0.15); ; border-radius:14px; padding:14px; }
    .actions { display:flex; gap:10px; margin-top:14px; flex-wrap:wrap; }
    .btn { display:inline-block; background:#111827; color:#fff; padding:10px 14px; border-radius:12px; text-decoration:none; font-weight:900; }
    @media (max-width: 760px){ .grid{grid-template-columns:1fr;} }
  `]
})
export class HomeComponent { constructor(public auth: AuthService) {} }
