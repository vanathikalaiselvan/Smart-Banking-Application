import { Component } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../services/auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
  <div class="card">
    <h2>Dashboard</h2>
    <p class="sub">Welcome, <b>{{username}}</b></p>

    <div class="grid">
      <a class="tile" routerLink="/create-account">Create Account</a>
      <a class="tile" routerLink="/deposit">Deposit</a>
      <a class="tile" routerLink="/withdraw">Withdraw</a>
      <a class="tile" routerLink="/balance">Check Balance</a>
      <a class="tile" routerLink="/transfer">Transfer</a>
      <a class="tile" routerLink="/transactions">Transaction History</a>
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
    .sub { opacity:.75; margin-top:6px; }
    .grid { display:grid; grid-template-columns:repeat(3,1fr); gap:12px; margin-top:16px; }
    .tile { background:#111827; color:#fff; border-radius:14px; padding:14px; text-decoration:none; font-weight:900; text-align:center; }
    .tile:hover { opacity:.92; }
    @media (max-width: 760px){ .grid{grid-template-columns:1fr;} }
  `]
})
export class DashboardComponent {
  username = '';
  constructor(private auth: AuthService, private router: Router) {
    this.username = auth.getUsername();
    if (!auth.isLoggedIn()) this.router.navigateByUrl('/login');
  }
}
