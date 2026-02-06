# Smart Banking (Angular + Spring Boot + MySQL)

## 1) Database
Create DB:
```sql
CREATE DATABASE smart_banking;
```

## 2) Run Backend (Spring Boot)
1. Open `backend/src/main/resources/application.properties`
2. Set your MySQL password:
   - `spring.datasource.password=YOUR_PASSWORD`
3. Run:
```bash
cd backend
mvn spring-boot:run
```
Backend runs at: `http://localhost:8080`

## 3) Run Frontend (Angular Standalone)
```bash
cd frontend
npm install
npm start
```
Frontend runs at: `http://localhost:4200`

## Features
- Home Page (simple modern UI)
- Register (username/password/confirm + messages)
- Login (invalid username/password messages)
- Dashboard (Create, Deposit, Withdraw, Balance, Transfer)
- Profile dropdown top-right (shows username + Logout)
- Create Account (holder name, account number, initial deposit)
- Deposit / Withdraw
- Check Balance
- Transfer (from -> to using account number)

> Note: Password is stored as plain text because you asked to keep it simple.
