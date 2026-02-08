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
    <h2>Transaction History</h2>

    <div class="form">
      <label>Account Number</label>

      <select [(ngModel)]="accountNumber" class="select">
        <option value="" disabled>Select account number</option>
        <option *ngFor="let acc of accounts" [value]="acc">{{ acc }}</option>
      </select>

      <button class="btn" (click)="load()" [disabled]="!accountNumber">View</button>

      <p class="msg" [class.ok]="ok" [class.bad]="!ok" *ngIf="message">{{message}}</p>

      <div *ngIf="ok && rows.length">
        <table class="tbl">
          <thead>
            <tr>
              <th>From</th>
              <th>To</th>
              <th>Amount</th>
              <th>DateTime</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let t of rows">
              <td>{{t.fromAccountNumber}}</td>
              <td>{{t.toAccountNumber}}</td>
              <td>{{t.transferredAmount}}</td>
              <td>{{t.dateTime}}</td>
            </tr>
          </tbody>
        </table>
      </div>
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
.form { display:grid; gap:10px; max-width:900px; }
.select {
  background: rgba(255,255,255,0.92);
  border-radius: 12px;
  border: none;
  padding: 12px;
  outline: none;
  color: #111;
  width: 340px;
}
.select option { color:#111; background:#fff; }

.btn { background:#111827; color:#fff; border:0; padding:10px 14px; border-radius:12px; cursor:pointer; font-weight:900; width: fit-content; }
.btn:disabled { opacity:.6; cursor:not-allowed; }

.msg { margin:6px 0 0; padding:10px 12px; border-radius:12px; width: fit-content; }
.ok { background:#dcfce7; color:#166534; }
.bad { background:#fee2e2; color:#991b1b; }

.tbl { width:100%; border-collapse:collapse; margin-top:10px; background: rgba(255,255,255,0.9); border-radius:12px; overflow:hidden; }
.tbl th, .tbl td { padding:10px; border-bottom:1px solid rgba(0,0,0,0.08); text-align:left; }
.tbl th { background: rgba(17,24,39,0.08); }
  `]
})
export class TransactionHistoryComponent implements OnInit {
  accountNumber = '';
  accounts: string[] = [];

  rows: any[] = [];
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

  load() {
    this.rows = [];
    this.message = '';

    this.api.transactionHistory(this.accountNumber).subscribe({
      next: (res: any) => {
        // if your backend returns array directly
        this.ok = true;
        this.message = 'Transactions fetched';
        this.rows = Array.isArray(res) ? res : (res?.transactions || []);
      },
      error: (err) => {
        this.ok = false;
        this.message = err?.error?.message || 'Server error';
      }
    });
  }
}
