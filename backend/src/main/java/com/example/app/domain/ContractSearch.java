package com.example.app.domain;

import java.time.LocalDate;

import lombok.Data;

@Data
public class ContractSearch {
	private Integer contractId;
    private Integer applicationId;
    private String customerName;
    private String productType;
    private String productName;
    private String paymentMethod;
    private String applicationStatus;
    private LocalDate contractStartFrom;
    private LocalDate contractStartTo;
}
