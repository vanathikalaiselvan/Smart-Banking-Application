package com.example.banking.controller;

import com.example.banking.dto.AmountRequest;
import com.example.banking.repository.BankAccountRepository;
import java.util.List;
import com.example.banking.dto.CreateAccountRequest;
import com.example.banking.dto.TransferRequest;
import com.example.banking.service.BankService;
import org.springframework.web.bind.annotation.*;
import com.example.banking.repository.BankAccountRepository;


import java.util.Map;

@RestController
@RequestMapping("/api/accounts")
@CrossOrigin(origins = "http://localhost:4200")
public class AccountController {

    private final BankService bankService;
    private final BankAccountRepository accountRepo;


    public AccountController(BankService bankService, BankAccountRepository accountRepo) {
        this.bankService = bankService;
        this.accountRepo = accountRepo;
    }

    @PostMapping("/create")
    public Map<String, Object> create(@RequestBody CreateAccountRequest req) {
        try {
            var acc = bankService.createAccount(req);
            return Map.of("ok", true, "message", "Account created", "accountNumber", acc.getAccountNumber());
        } catch (Exception e) {
            return Map.of("ok", false, "message", e.getMessage());
        }
    }

    @PostMapping("/deposit")
    public Map<String, Object> deposit(@RequestBody AmountRequest req) {
        try {
            var acc = bankService.deposit(req);
            return Map.of("ok", true, "message", "Deposit successful", "balance", acc.getBalance());
        } catch (Exception e) {
            return Map.of("ok", false, "message", e.getMessage());
        }
    }

    @PostMapping("/withdraw")
    public Map<String, Object> withdraw(@RequestBody AmountRequest req) {
        try {
            var acc = bankService.withdraw(req);
            return Map.of("ok", true, "message", "Withdraw successful", "balance", acc.getBalance());
        } catch (Exception e) {
            return Map.of("ok", false, "message", e.getMessage());
        }
    }

    @GetMapping("/balance/{accountNumber}")
    public Map<String, Object> balance(@PathVariable String accountNumber) {
        try {
            var bal = bankService.balance(accountNumber);
            return Map.of("ok", true, "accountNumber", accountNumber, "balance", bal);
        } catch (Exception e) {
            return Map.of("ok", false, "message", e.getMessage());
        }
    }

    @PostMapping("/transfer")
    public Map<String, Object> transfer(@RequestBody TransferRequest req) {
        try {
            String msg = bankService.transfer(req);
            return Map.of("ok", true, "message", msg);
        } catch (Exception e) {
            return Map.of("ok", false, "message", e.getMessage());
        }
    }
    @GetMapping("/count/{username}")
    public Map<String, Object> countAccounts(@PathVariable String username) {
        long count = accountRepo.countByUsername(username);
        return Map.of("count", count);
    }
    @GetMapping("/user/{username}")
    public List<String> accountsByUser(@PathVariable String username) {
        return accountRepo.findAccountNumbersByUsername(username);
    }





}
