package com.example.app.domain;

import java.time.LocalDateTime;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

import lombok.EqualsAndHashCode;
import lombok.Data;
@EqualsAndHashCode(of = "staffId")
@Data
public class Staff {


	private Long staffId; //職員ID
	
	@NotBlank(message = "ログインIDを入力してください")
    @Size(max = 20, message = "ログインIDは20文字以内で入力してください")
	
	private String loginId; // ログインID

	@NotBlank(message = "パスワードを入力してください")
    @Size(min = 4, max = 20, message = "パスワードは4〜20文字で入力してください")
	private String password; //パスワード


	private String staffName;  //職員名

	
	private String staffNameKana; //職員名（カナ）


	private String email; //メールアドレス

	
	private String phoneNumber; // 電話番号


	private String branchName;

	
	private LocalDateTime createdAt;

	
	private LocalDateTime updatedAt;

	@JsonIgnore
public String getLoginId() {
return loginId;
}
@JsonProperty
public void setLoginId(String loginId) {
this.loginId = loginId;
}
@JsonIgnore
public String getPassword() {
return password;		
}
@JsonProperty
public void setPassword(String password) {
this.password = password;
}

}
