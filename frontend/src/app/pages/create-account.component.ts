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
    <h2>Create Account</h2>

    <div class="form">
      <label>Account Holder Name</label>
      <input [(ngModel)]="holderName" placeholder="Enter holder name" />

      <label>Account Number</label>
      <input [(ngModel)]="accountNumber" placeholder="Auto-generated" readonly />

      <label>Initial Deposit Amount</label>
      <input [(ngModel)]="initialDeposit" type="number" placeholder="0" />

      <button class="btn" (click)="submit()">Create</button>

      <p class="msg" [class.ok]="ok" [class.bad]="!ok" *ngIf="message">{{message}}</p>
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
  `]
})
export class CreateAccountComponent {
  holderName = '';
  accountNumber = '';
  initialDeposit: any = 0;

  message = '';
  ok = false;

  constructor(private api: ApiService, private auth: AuthService, private router: Router) {
    if (!auth.isLoggedIn()) this.router.navigateByUrl('/login');

    // ✅ auto-generate when page opens
    this.accountNumber = this.generateAccountNumber();
  }

  // ✅ always returns 10-digit number
  private generateAccountNumber(): string {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
  }

  submit() {
    this.message = '';
    const body = {
      username: this.auth.getUsername(),
      holderName: this.holderName,
      accountNumber: this.accountNumber,
      initialDeposit: Number(this.initialDeposit || 0)
    };

    this.api.createAccount(body).subscribe({
      next: (res: any) => {
        this.ok = !!res.ok;
        this.message = res.message || 'Done';

        // ✅ if success, generate next new number
        if (this.ok) {
          this.holderName = '';
          this.initialDeposit = 0;
          this.accountNumber = this.generateAccountNumber();
        }
      },
      error: (err) => {
        this.ok = false;
        this.message = err?.error?.message || 'Server error';
      }
    });
  }
}
