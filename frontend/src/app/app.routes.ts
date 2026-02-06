import { Routes } from '@angular/router';

import { HomeComponent } from './pages/home.component';
import { RegisterComponent } from './pages/register.component';
import { LoginComponent } from './pages/login.component';
import { DashboardComponent } from './pages/dashboard.component';
import { CreateAccountComponent } from './pages/create-account.component';
import { DepositComponent } from './pages/deposit.component';
import { WithdrawComponent } from './pages/withdraw.component';
import { BalanceComponent } from './pages/balance.component';
import { TransferComponent } from './pages/transfer.component';
import { TransactionHistoryComponent } from './pages/transaction-history.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'create-account', component: CreateAccountComponent, canActivate: [authGuard] },
  { path: 'deposit', component: DepositComponent, canActivate: [authGuard] },
  { path: 'withdraw', component: WithdrawComponent, canActivate: [authGuard] },
  { path: 'balance', component: BalanceComponent, canActivate: [authGuard] },
  { path: 'transfer', component: TransferComponent, canActivate: [authGuard] },
  { path: 'transactions', component: TransactionHistoryComponent, canActivate: [authGuard] },





  { path: '**', redirectTo: '' }
];
