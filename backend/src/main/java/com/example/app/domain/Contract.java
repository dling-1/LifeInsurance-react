package com.example.app.domain;

import java.time.LocalDate;
import java.time.LocalDateTime;

import lombok.Data;

@Data
public class Contract {
	/** 契約ID */
    private Integer contractId;

    /** 申込ID */
    private Integer applicationId;

    /** 申込（参照用） */
    private Application application;

    /** 契約開始日 */
    private LocalDate contractStartDate;

    /** 契約終了日 */
    private LocalDate contractEndDate;

    /** 契約ステータス（有効／解約／満了） */
    private String contractStatus;

    /** 合計保険料 */
    private Integer totalPremium;

    /** 契約作成日 */
    private LocalDateTime createdAt;

    /** 更新日 */
    private LocalDateTime updatedAt;
    
    private String createdBy;
    private String updatedBy;
    
//    private Staff staff;      // 作成者情報

    
}
