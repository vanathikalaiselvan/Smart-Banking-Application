import { Component, OnInit } from '@angular/core';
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
    <h2>Check Balance</h2>

    <div class="form">
      <label>Account Number</label>

      <!-- ✅ FIXED DROPDOWN -->
      <select [(ngModel)]="accountNumber" class="select">
        <option value="" disabled selected>Select account number</option>
        <option *ngFor="let acc of accounts" [value]="acc">
          {{ acc }}
        </option>
      </select>

      <button class="btn" (click)="submit()" [disabled]="!accountNumber">Check</button>

      <p class="msg" [class.ok]="ok" [class.bad]="!ok" *ngIf="message">{{message}}</p>
      <p class="result" *ngIf="ok && balance !== null">
        Current Balance: <b>{{balance}}</b>
      </p>
    </div>
  </div>
  `,
  styles: [`
.card {
  background: rgba(0, 0, 0, 0);
  backdrop-filter: blur(14px);
  border-radius: 20px;
  padding: 30px;
  border: 1px solid rgba(255, 255, 255, 0.25);
}

.form { display:grid; gap:10px; max-width:460px; }

.select {
  background: #fff;
  border-radius: 12px;
  padding: 12px;
  width: 100%;
  color: #111;
}

.btn {
  background:#111827;
  color:#fff;
  border:0;
  padding:10px 14px;
  border-radius:12px;
  cursor:pointer;
  font-weight:900;
  width: fit-content;
}
  `]
})
export class BalanceComponent implements OnInit {

  accountNumber = '';
  message = '';
  ok = false;
  balance: any = null;

  accounts: string[] = [];   // ✅ IMPORTANT: string array

  constructor(
    private api: ApiService,
    private auth: AuthService,
    private router: Router
  ) {
    if (!auth.isLoggedIn()) this.router.navigateByUrl('/login');
  }

  ngOnInit() {
    const username = this.auth.getUsername();

    this.api.accountsByUser(username).subscribe({
      next: (res: any) => {
        this.accounts = res || [];   // ✅ directly assign
      },
      error: () => {
        this.accounts = [];
      }
    });
  }

  submit() {
    this.balance = null;

    this.api.balance(this.accountNumber).subscribe({
      next: (res: any) => {
        this.ok = !!res.ok;
        this.message = res.ok ? 'Balance fetched' : (res.message || 'Failed');
        this.balance = res.balance ?? null;
      },
      error: (err) => {
        this.ok = false;
        this.message = err?.error?.message || 'Server error';
      }
    });
  }
}
