package com.example.app.domain;

import lombok.Data;

@Data
public class ContractDetail {
	private Integer contractDetailId;
    private Integer contractId;

    private Integer productId;
    private String productName;      // ← 固定
    private Integer premiumAmount;   // ← 固定
    private Integer insuranceAmount; // ← 固定

}
