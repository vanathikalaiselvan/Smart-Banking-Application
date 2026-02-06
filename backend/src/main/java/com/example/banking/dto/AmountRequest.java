package com.example.banking.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter @Setter
public class AmountRequest {
    private String accountNumber;
    private BigDecimal amount;
}
