package com.example.banking.entity;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

@Entity
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Table(name = "bank_accounts", uniqueConstraints = @UniqueConstraint(columnNames = "accountNumber"))
public class BankAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Owner username (simple mapping as per requirement)
    @Column(nullable=false)
    private String username;

    @Column(nullable=false)
    private String holderName;

    @Column(nullable=false)
    private String accountNumber;

    @Column(nullable=false, precision = 19, scale = 2)
    private BigDecimal balance = BigDecimal.ZERO;
}
