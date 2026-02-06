import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  register(data: any) { return this.http.post(`${this.baseUrl}/auth/register`, data); }
  login(data: any) { return this.http.post(`${this.baseUrl}/auth/login`, data); }
  profile(username: string) { return this.http.get(`${this.baseUrl}/auth/profile/${username}`); }

  createAccount(data: any) { return this.http.post(`${this.baseUrl}/accounts/create`, data); }
  deposit(data: any) { return this.http.post(`${this.baseUrl}/accounts/deposit`, data); }
  withdraw(data: any) { return this.http.post(`${this.baseUrl}/accounts/withdraw`, data); }
  balance(accountNumber: string) { return this.http.get(`${this.baseUrl}/accounts/balance/${accountNumber}`); }
  transfer(data: any) { return this.http.post(`${this.baseUrl}/accounts/transfer`, data); }
  transactionHistory(accountNumber: string) {return this.http.get(`${this.baseUrl}/transactions/${accountNumber}`); }
  accountsByUser(username: string) {return this.http.get(`${this.baseUrl}/accounts/user/${username}`);}
  countAccounts(username: string) {return this.http.get<any>(`${this.baseUrl}/accounts/count/${username}`);}


  
}
