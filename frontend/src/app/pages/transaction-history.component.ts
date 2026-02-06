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
    <h2>Transaction History</h2>

    <div class="form">
      <label>Account Number</label>
      <input [(ngModel)]="accountNumber" placeholder="Enter account number" />

      <button class="btn" (click)="load()">View History</button>
       
      <p class="msg" *ngIf="message">{{message}}</p>
    </div>

    <div *ngIf="transactions.length > 0" class="tableWrap">
      <table>
        <thead>
          <tr>
            <th>From</th>
            <th>To</th>
            <th>Amount</th>
            <th>Date & Time</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let t of transactions">
            <td>{{t.fromAccountNumber}}</td>
            <td>{{t.toAccountNumber}}</td>
            <td>{{t.transferredAmount}}</td>
            <td>{{t.dateTime}}</td>
          </tr>
        </tbody>
      </table>
      
    </div>

    <button class="btn" (click)="exportCSV()" *ngIf="transactions.length>0">
    Download History
    </button>


    <p class="empty" *ngIf="loaded && transactions.length === 0">No transactions found.</p>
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

    .form { display:grid; gap:10px; max-width:520px; }
input {
  background: rgba(255,255,255,0.85);
  border-radius: 12px;
  border: none;
  padding: 12px;
  outline: none;
}
    .btn { background:#111827; color:#fff; border:0; padding:10px 14px; border-radius:12px; cursor:pointer; font-weight:900; width:fit-content; }
    .msg { margin:8px 0 0; opacity:.85; }
    .tableWrap { margin-top:16px; overflow:auto; }
    table { width:100%; border-collapse:collapse; min-width:650px; }
    th, td { padding:10px; border-bottom:1px solid #e5e7eb; text-align:left; }
    th { background:#f3f4f6; }
    .empty { margin-top:14px; opacity:.8; }
  `]
})
export class TransactionHistoryComponent {
  accountNumber = '';
  transactions: any[] = [];
  message = '';
  loaded = false;

  constructor(private api: ApiService, private auth: AuthService, private router: Router) {
    if (!auth.isLoggedIn()) this.router.navigateByUrl('/login');
  }

  load() {
    this.message = '';
    this.loaded = false;
    this.transactions = [];

    if (!this.accountNumber.trim()) {
      this.message = 'Account number required';
      return;
    }

    this.api.transactionHistory(this.accountNumber).subscribe({
      next: (res: any) => {
        this.loaded = true;
        this.transactions = res.transactions || [];
      },
      error: () => {
        this.loaded = true;
        this.message = 'Server error';
      }
    });
  }
  exportCSV(){
  if(this.transactions.length==0) return;

  let csv="From,To,Amount,Date\n";
  this.transactions.forEach((t:any)=>{
    csv+=`${t.fromAccountNumber},${t.toAccountNumber},${t.transferredAmount},${t.dateTime}\n`;
  });

  const blob=new Blob([csv],{type:'text/csv'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='transactions.csv';
  a.click();
}

}
