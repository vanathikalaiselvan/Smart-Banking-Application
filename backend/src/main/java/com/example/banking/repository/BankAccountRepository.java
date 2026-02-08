package com.example.banking.repository;

import com.example.banking.entity.BankAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface BankAccountRepository extends JpaRepository<BankAccount, Long> {
    Optional<BankAccount> findByAccountNumber(String accountNumber);
    boolean existsByAccountNumber(String accountNumber);
//    List<BankAccount> findByUsername(String username);
    long countByUsername(String username);
    @Query("SELECT b.accountNumber FROM BankAccount b WHERE b.username = :username")
    List<String> findAccountNumbersByUsername(@Param("username") String username);

}
