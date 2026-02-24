package com.example.app.controller;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.mindrot.jbcrypt.BCrypt;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.Errors;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import com.example.app.domain.Staff;
import com.example.app.service.StaffService;

import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/login")
@RequiredArgsConstructor
public class LoginController {

	private final StaffService service;
	private final HttpSession session;

	@GetMapping("/show")
	public String LoginShow(Model model) {
		model.addAttribute("staff", new Staff());
		return "login";
     
		
	}

	@PostMapping("/auth")
	public String Auth(
			@Valid Staff staff,
			Errors errors,
			RedirectAttributes redirectAttributes) {

		// 入力に不備がある
		if (errors.hasErrors()) {
			redirectAttributes.addFlashAttribute(
					"errorMessage", "入力内容に誤りがあります");
			redirectAttributes.addFlashAttribute("staff", staff);

			return "redirect:/login/show";

		}
		String loginId = staff.getLoginId();
		String loginPass = staff.getPassword();

		Staff staffInfo = service.isCorrectIdAndPassword(loginId);

		// ID or パスワード不正
		if (staffInfo == null ||
				!BCrypt.checkpw(loginPass, staffInfo.getPassword())) {
			redirectAttributes.addFlashAttribute(
					"errorMessage",
					"ログインIDまたはパスワードが正しくありません");
			return "redirect:/login/show";
		}

		// ログイン成功
		session.setAttribute("loginname", staffInfo);
		return "layout/base";
	}

	// セッションを破棄し、トップページへ遷移
	@GetMapping("/logout")
	public String logout() {
		session.invalidate();
		return "redirect:/login/show";
	}
}
