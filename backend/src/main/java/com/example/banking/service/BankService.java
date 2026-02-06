package com.example.banking.service;

import com.example.banking.dto.AmountRequest;
import com.example.banking.dto.CreateAccountRequest;
import com.example.banking.dto.TransferRequest;
import com.example.banking.entity.BankAccount;
import com.example.banking.entity.Transaction;
import com.example.banking.repository.BankAccountRepository;
import com.example.banking.repository.TransactionRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class BankService {

    private final BankAccountRepository accountRepo;
    private final TransactionRepository txRepo;

    public BankService(BankAccountRepository accountRepo, TransactionRepository txRepo) {
        this.accountRepo = accountRepo;
        this.txRepo = txRepo;
    }

    public BankAccount createAccount(CreateAccountRequest req) {
        if (req.getInitialDeposit() == null) req.setInitialDeposit(BigDecimal.ZERO);

        if (req.getInitialDeposit().compareTo(BigDecimal.ZERO) < 0) {
            throw new RuntimeException("Initial deposit cannot be negative");
        }
        if (isBlank(req.getUsername())) throw new RuntimeException("Username required");
        if (isBlank(req.getHolderName())) throw new RuntimeException("Holder name required");
        if (isBlank(req.getAccountNumber())) throw new RuntimeException("Account number required");

        if (accountRepo.existsByAccountNumber(req.getAccountNumber())) {
            throw new RuntimeException("Account number already exists");
        }

        BankAccount acc = new BankAccount();
        acc.setUsername(req.getUsername());
        acc.setHolderName(req.getHolderName());
        acc.setAccountNumber(req.getAccountNumber());
        acc.setBalance(req.getInitialDeposit());

        return accountRepo.save(acc);
    }

    @Transactional
    public BankAccount deposit(AmountRequest req) {
        BigDecimal amount = safeAmount(req.getAmount());
        BankAccount acc = accountRepo.findByAccountNumber(req.getAccountNumber())
                .orElseThrow(() -> new RuntimeException("Account not found"));
        acc.setBalance(acc.getBalance().add(amount));
        return acc;
    }

    @Transactional
    public BankAccount withdraw(AmountRequest req) {
        BigDecimal amount = safeAmount(req.getAmount());
        BankAccount acc = accountRepo.findByAccountNumber(req.getAccountNumber())
                .orElseThrow(() -> new RuntimeException("Account not found"));

        if (acc.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }
        acc.setBalance(acc.getBalance().subtract(amount));
        return acc;
    }

    public BigDecimal balance(String accountNumber) {
        BankAccount acc = accountRepo.findByAccountNumber(accountNumber)
                .orElseThrow(() -> new RuntimeException("Account not found"));
        return acc.getBalance();
    }

    @Transactional
    public String transfer(TransferRequest req) {
        BigDecimal amount = safeAmount(req.getAmount());

        if (req.getFromAccountNumber() == null || req.getToAccountNumber() == null) {
            throw new RuntimeException("Account numbers required");
        }
        if (req.getFromAccountNumber().equals(req.getToAccountNumber())) {
            throw new RuntimeException("From and To account cannot be same");
        }

        BankAccount from = accountRepo.findByAccountNumber(req.getFromAccountNumber())
                .orElseThrow(() -> new RuntimeException("From account not found"));
        BankAccount to = accountRepo.findByAccountNumber(req.getToAccountNumber())
                .orElseThrow(() -> new RuntimeException("To account not found"));

        if (from.getBalance().compareTo(amount) < 0) {
            throw new RuntimeException("Insufficient balance");
        }

        // Update balances
        from.setBalance(from.getBalance().subtract(amount));
        to.setBalance(to.getBalance().add(amount));

        // ✅ Save Transaction History (NEW - simple)
        Transaction tx = new Transaction();
        tx.setFromAccountNumber(req.getFromAccountNumber());
        tx.setToAccountNumber(req.getToAccountNumber());
        tx.setTransferredAmount(amount);
        tx.setDateTime(LocalDateTime.now());
        txRepo.save(tx);

        return "Transfer successful";
    }

    // ✅ NEW: View Transaction History by account number (sent + received)
    public List<Transaction> getTransactionHistory(String accountNumber) {
        if (isBlank(accountNumber)) {
            throw new RuntimeException("Account number required");
        }
        return txRepo.findByFromAccountNumberOrToAccountNumberOrderByDateTimeDesc(accountNumber, accountNumber);
    }

    private BigDecimal safeAmount(BigDecimal amount) {
        if (amount == null || amount.compareTo(BigDecimal.ZERO) <= 0) {
            throw new RuntimeException("Amount must be greater than 0");
        }
        return amount;
    }

    private boolean isBlank(String s) {
        return s == null || s.trim().isEmpty();
    }
}
