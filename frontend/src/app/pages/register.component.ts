import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../services/api.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
  <div class="card">
    <h2>Register</h2>

    <div class="form">
      <label>Username</label>
      <input [(ngModel)]="username" placeholder="Enter username" />

      <label>Password</label>
<div class="passBox">
  <input [type]="showPassword ? 'text' : 'password'"
         [(ngModel)]="password"
         placeholder="Enter password" />

  <button type="button" class="eye" (click)="showPassword = !showPassword">
    {{ showPassword ? 'Hide' : 'Show' }}
  </button>
</div>


     <label>Confirm Password</label>
<div class="passBox">
  <input [type]="showConfirmPassword ? 'text' : 'password'"
         [(ngModel)]="confirmPassword"
         placeholder="Confirm password" />

  <button type="button" class="eye" (click)="showConfirmPassword = !showConfirmPassword">
    {{ showConfirmPassword ? 'Hide' : 'Show' }}
  </button>
</div>


      <button class="btn" (click)="submit()">Register</button>

      <p class="msg" [class.ok]="ok" [class.bad]="!ok" *ngIf="message">{{message}}</p>

      <p class="small">Already have account? <a routerLink="/login">Login</a></p>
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

    .form { display:grid; gap:10px; max-width:420px; }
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
    .small { opacity:.8; }
    .passBox {
  display: flex;
  gap: 6px;
}

.eye {
  border: 0;
  background: #111827;
  color: #fff;
  padding: 6px 10px;
  border-radius: 10px;
  cursor: pointer;
}

  `]
})
export class RegisterComponent {
  username = '';
  password = '';
  confirmPassword = '';
  message = '';
  ok = false;
  showPassword = false;
  showConfirmPassword = false;


  constructor(private api: ApiService, private router: Router) {}

  submit() {
    this.message = '';
    const body = { username: this.username, password: this.password, confirmPassword: this.confirmPassword };
    this.api.register(body).subscribe({
      next: (res: any) => {
        this.ok = !!res.ok;
        this.message = res.message || 'Done';
        if (res.ok) setTimeout(() => this.router.navigateByUrl('/login'), 500);
      },
      error: (err) => {
        this.ok = false;
        this.message = err?.error?.message || 'Server error';
      }
    });
  }
}
