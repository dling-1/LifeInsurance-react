package com.example.app.domain;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import org.springframework.format.annotation.DateTimeFormat;

import lombok.Data;

@Data
public class Application {

    private Integer applicationId;

    /** 顧客 */
    @NotNull(message = "顧客は必須です")
    private Customer customer;

    /** ★申込詳細リスト */
    private List<ApplicationDetail> detailList = new ArrayList<ApplicationDetail>();
    
    
    /** 申込日 */
    @NotNull(message = "申込日は必須です")
    @DateTimeFormat(pattern = "yyyy-MM-dd")
    private LocalDate appliedDate;

    /** 支払方法 */
    @NotBlank(message = "支払方法は必須です")
    private String paymentMethod;

    /** 申込ステータス */
    @NotBlank(message = "申込ステータスを選択してください")
    private String applicationStatus;

    /** 担当スタッフ */
    private Staff staff;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String createdBy;
    private String updatedBy;
    
    //商品検索条件用
    private Product product;
    
    //検索条件時間用
    private LocalDate startDate;
    private LocalDate endDate;
    
   
    // ★ 追加合計保険料 画面表示用（DB非保持）
    private Integer totalPremium;
}

