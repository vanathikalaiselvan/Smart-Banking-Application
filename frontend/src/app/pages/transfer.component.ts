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
    <h2>Transfer</h2>

    <div class="form">
      <label>From Account</label>
      <select [(ngModel)]="fromAccountNumber" class="select">
        <option value="" disabled>Select account number</option>
        <option *ngFor="let acc of accounts" [value]="acc">{{ acc }}</option>
      </select>

      <label>To Account</label>
      <input [(ngModel)]="toAccountNumber" placeholder="Enter receiver account number" />

      <label>Amount</label>
      <input [(ngModel)]="amount" type="number" placeholder="Enter amount" />

      <button class="btn" (click)="submit()" [disabled]="!fromAccountNumber || !toAccountNumber">Transfer</button>

      <p class="msg" [class.ok]="ok" [class.bad]="!ok" *ngIf="message">{{message}}</p>
    </div>
  </div>
  `,
  styles: [`
.card {
  background: rgba(0, 0, 0, 0);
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
.select {
  background: rgba(255,255,255,0.92);
  border-radius: 12px;
  border: none;
  padding: 12px;
  outline: none;
  color: #111;
  width: 100%;
}
.select option { color:#111; background:#fff; }

.btn { background:#111827; color:#fff; border:0; padding:10px 14px; border-radius:12px; cursor:pointer; font-weight:900; width: fit-content; }
.btn:disabled { opacity:.6; cursor:not-allowed; }

.msg { margin:6px 0 0; padding:10px 12px; border-radius:12px; }
.ok { background:#dcfce7; color:#166534; }
.bad { background:#fee2e2; color:#991b1b; }
  `]
})
export class TransferComponent implements OnInit {
  fromAccountNumber = '';
  toAccountNumber = '';
  amount: any = 0;

  accounts: string[] = [];

  message = '';
  ok = false;

  constructor(private api: ApiService, private auth: AuthService, private router: Router) {
    if (!auth.isLoggedIn()) this.router.navigateByUrl('/login');
  }

  ngOnInit() {
    const username = this.auth.getUsername();
    this.api.accountsByUser(username).subscribe({
      next: (res: any) => {
        this.accounts = Array.isArray(res) ? res : (res?.accounts || []);
      },
      error: () => this.accounts = []
    });
  }

  submit() {
    this.message = '';

    const body = {
      fromAccountNumber: this.fromAccountNumber,
      toAccountNumber: this.toAccountNumber,
      amount: Number(this.amount || 0)
    };

    this.api.transfer(body).subscribe({
      next: (res: any) => {
        this.ok = !!res.ok;
        this.message = res.message || 'Done';
      },
      error: (err) => {
        this.ok = false;
        this.message = err?.error?.message || 'Server error';
      }
    });
  }
}
