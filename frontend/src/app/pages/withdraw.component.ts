import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
  <div class="card">
    <h2>Withdraw</h2>

    <div class="form">
      <label>Account Number</label>
      <input [(ngModel)]="accountNumber" placeholder="Enter account number" />

      <label>Amount to Withdraw</label>
      <input [(ngModel)]="amount" type="number" placeholder="Enter amount" />

      <button class="btn" (click)="submit()">Withdraw</button>

      <p class="msg" [class.ok]="ok" [class.bad]="!ok" *ngIf="message">{{message}}</p>
      <p class="small" *ngIf="balance !== null">Current Balance: <b>{{balance}}</b></p>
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
    .form { display:grid; gap:10px; max-width:460px; }
input {
  background: rgba(255,255,255,0.85);
  border-radius: 12px;
  border: none;
  padding: 12px;
  outline: none;
}
    .btn { background:#111827; color:#fff; border:0; padding:10px 14px; border-radius:12px; cursor:pointer; font-weight:900; width: fit-content; }
    .msg { margin:6px 0 0; padding:10px 12px; border-radius:12px; }
    .ok { background:#dcfce7; color:#166534; }
    .bad { background:#fee2e2; color:#991b1b; }
    .small { opacity:.85; margin-top:4px; }
  `]
})
export class WithdrawComponent {
  accountNumber = '';
  amount: any = '';
  message = '';
  ok = false;
  balance: any = null;

  constructor(private api: ApiService, private auth: AuthService, private router: Router) {
    if (!auth.isLoggedIn()) this.router.navigateByUrl('/login');
  }

  submit() {
    this.balance = null;
    this.api.withdraw({ accountNumber: this.accountNumber, amount: Number(this.amount) }).subscribe({
      next: (res: any) => {
        this.ok = !!res.ok;
        this.message = res.message || 'Done';
        this.balance = res.balance ?? null;
      },
      error: (err) => {
        this.ok = false;
        this.message = err?.error?.message || 'Server error';
      }
    });
  }
}
