package com.example.app.domain;

import lombok.Data;

@Data
public class ApplicationDetail {
	private Application application;
	
	 // 明細ID（1からの連番）
	private int detailId;
	
	private Product product;

}
