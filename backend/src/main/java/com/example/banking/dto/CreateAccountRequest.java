package com.example.banking.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter @Setter
public class CreateAccountRequest {
    private String username;
    private String holderName;
    private String accountNumber;
    private BigDecimal initialDeposit;
}
