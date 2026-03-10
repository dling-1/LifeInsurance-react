package com.example.app.controller;

import jakarta.servlet.http.HttpSession;

import org.mindrot.jbcrypt.BCrypt;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.app.domain.Staff;
import com.example.app.service.StaffService;

import lombok.RequiredArgsConstructor;

@RequiredArgsConstructor
@RestController
@RequestMapping("/api/auth")
public class LoginController {

	private final StaffService service;

	@PostMapping("/login")
	public ResponseEntity<Staff> login(@RequestBody Staff staff, HttpSession session) {

		String loginId = staff.getLoginId();
		String loginPass = staff.getPassword();

		Staff staffInfo = service.isCorrectIdAndPassword(loginId);

		if (staffInfo == null ||
				!BCrypt.checkpw(loginPass, staffInfo.getPassword())) {

			return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
		}

		// 認証成功時にセッションへログインユーザーを保存
		session.setAttribute("loginname", staffInfo);

		return ResponseEntity.ok(staffInfo);
	}

	@PostMapping("/logout")
	public ResponseEntity<Void> logout(HttpSession session) {
		session.invalidate();
		System.out.println("ログアウト成功");
		return ResponseEntity.noContent().build();
	}

}