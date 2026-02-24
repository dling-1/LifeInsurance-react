package com.example.app.domain;

import java.time.LocalDateTime;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import lombok.Data;

@Data
public class Product {
	/** 商品ID */
	private Integer productId;

	/** 商品名 */
	@NotBlank(message = "商品名は必須です")
	@Size(max = 100, message = "商品名は100文字以内で入力してください")
	private String productName;

	/** 保険種類 */
	@NotBlank(message = "保険種類は必須です")
	@Size(max = 50, message = "保険種類は50文字以内で入力してください")
	private String productType;

	/** 保険期間（年） */
	@NotNull(message = "保険期間は必須です")
	@Min(value = 1, message = "保険期間は1年以上で入力してください")
	private Integer insuranceTerm;

	/** 保険料 */
	@NotNull(message = "保険料は必須です")
	@Min(value = 0, message = "保険料は0以上で入力してください")
	private Integer premiumAmount;

	/** 保険金額 */
	@NotNull(message = "保険金額は必須です")
	@Min(value = 0, message = "保険金額は0以上で入力してください")
	private Integer insuranceAmount;

	/** 商品説明 */
	@Size(max = 255, message = "商品説明は255文字以内で入力してください")
	private String description;

	
	private String saleStatus;
	
	 /** 作成者 */
    @Size(max = 50)
    private String createdBy;

    /** 更新者 */
    @Size(max = 50)
    private String updatedBy;

	/** 登録日時 */
	private LocalDateTime createdAt;

	/** 更新日時 */
	private LocalDateTime updatedAt;

}
