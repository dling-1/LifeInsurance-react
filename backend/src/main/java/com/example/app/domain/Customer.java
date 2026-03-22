package com.example.app.domain;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import com.fasterxml.jackson.annotation.JsonFormat;

import lombok.Data;

@Data
public class Customer {

	private Integer customerId;

	@NotBlank(message = "氏名は必須です")
	private String customerName;

	@NotBlank(message = "氏名（カナ）は必須です")
	private String customerNameKana;

	private Integer age;

	@NotBlank(message = "電話番号は必須です")
	private String phoneNumber;

	@Email(message = "メールアドレスの形式が正しくありません")
	private String email;

	private String sex;

	@NotBlank(message = "住所は必須です")
	private String address;

	@NotNull(message = "生年月は必須です")
	@JsonFormat(pattern = "yyyy-MM-dd")
	private LocalDate birthday;

	private Staff staff;

	private LocalDateTime createdAt;

	private LocalDateTime updatedAt;

	//検索条件用
	private LocalDate customerStartFrom;
	private LocalDate customerStartTo;
}
