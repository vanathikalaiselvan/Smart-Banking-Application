package com.example.banking.controller;

import com.example.banking.repository.TransactionRepository;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionRepository txRepo;

    public TransactionController(TransactionRepository txRepo) {
        this.txRepo = txRepo;
    }

    // view history by account number (both sent and received)
    @GetMapping("/{accountNumber}")
    public Map<String, Object> history(@PathVariable String accountNumber) {
        var list = txRepo.findByFromAccountNumberOrToAccountNumberOrderByDateTimeDesc(accountNumber, accountNumber);
        return Map.of("ok", true, "transactions", list);
    }
}
