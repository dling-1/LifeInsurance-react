package com.example.app.controller;

import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.Errors;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import com.example.app.common.AppConstants;
import com.example.app.domain.Customer;
import com.example.app.domain.Staff;
import com.example.app.service.CustomerService;

import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/customer")
@RequiredArgsConstructor
public class CustomerController {
	private final CustomerService customerService;
	private final HttpSession session;

	/* =====================
	 * 一覧画面表示
	 * ===================== */
	@GetMapping("showSearch")
	public String showSearch(Model model) {

		model.addAttribute("function", "customer");

		List<Customer> customerList = customerService.findAll();
		model.addAttribute("customerList", customerList);

		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 検索条件
	 * ===================== */
	@PostMapping("/search")
	public String search(
			@RequestParam(required = false) Integer customerId,
			@RequestParam(required = false) String customerName,
			@RequestParam(required = false) String email,
			@RequestParam(required = false) String phoneNumber,
			@RequestParam(required = false) String address,
			@RequestParam(required = false) String birthday,
			@RequestParam(required = false) LocalDate customerStartFrom,
			@RequestParam(required = false) LocalDate customerStartTo,
			Model model) {
		// 検索条件を保持（★ここがポイント）
		model.addAttribute("customerId", customerId);
		model.addAttribute("customerName", customerName);
		model.addAttribute("email", email);
		model.addAttribute("phoneNumber", phoneNumber);
		model.addAttribute("address", address);
		model.addAttribute("birthday", birthday);
		model.addAttribute("customerStartFrom", customerStartFrom);
		model.addAttribute("customerStartTo", customerStartTo);

		// すべて未入力の場合は検索しない
		     if (customerId == null &&
				(customerName == null || customerName.isBlank()) &&
				(email == null || email.isBlank()) &&
				(phoneNumber == null || phoneNumber.isBlank()) &&
				(address == null || address.isBlank()) &&
				(birthday == null || birthday.isBlank()) &&
				(customerStartFrom == null) &&
				(customerStartTo == null)) {

			model.addAttribute("customerList", List.of());
			model.addAttribute("errorMessage", "検索条件を1つ以上入力してください。");
			model.addAttribute("function", "customer");
			return "layout/base";
		}

		Map<String, Object> params = new HashMap<>();
		params.put("customerId", customerId);
		params.put("customerName", customerName);
		params.put("email", email);
		params.put("phoneNumber", phoneNumber);
		params.put("address", address);
		params.put("birthday", birthday);
		params.put("customerStartFrom", customerStartFrom);
		params.put("customerStartTo", customerStartTo);

		List<Customer> customerList = customerService.search(params);

		// 検索結果が0件の場合
		if (customerList == null || customerList.isEmpty()) {
			model.addAttribute("successMessage", "該当する会員情報はありません。");
		}

		model.addAttribute("customerList", customerList);
		model.addAttribute("function", "customer");

		return "layout/base";
	}

	/* =====================
	* 詳細画面
	* ===================== */

	@GetMapping("/detail/{id}")
	public String detail(@PathVariable Integer id, Model model) {
		Customer customer = customerService.findById(id);
		model.addAttribute("customer", customer);
		model.addAttribute("function", "customer_detail");

		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 新規会員登録画面
	 * ===================== */
	@GetMapping("/create")
	public String createForm(Model model) {
		model.addAttribute("customer", new Customer());
		model.addAttribute("function", "customer_create");

		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 登録処理
	 * ===================== */
	@PostMapping("/create")
	public String create(@ModelAttribute Customer customer,
			@Valid Customer custome,
			Errors errors,
			RedirectAttributes redirectAttributes,
			Model model) {
		// 入力に不備がある
		if (errors.hasErrors()) {
			model.addAttribute("function", "customer_create");

			return AppConstants.LAYOUT_BASE;
		}

		// セッションからログイン中の職員を取得
		Staff loginStaff = (Staff) session.getAttribute("loginname");

		if (loginStaff == null) {
			throw new IllegalStateException("ログイン情報が取得できません");
		}

		// 担当者IDをセット（Long → Integer）
		customer.getStaff().setStaffId(loginStaff.getStaffId());

		// 登録
		customerService.register(customer);

		// 完了メッセージ
		redirectAttributes.addFlashAttribute(
				"successMessage", "会員登録が完了しました。");

		return "redirect:/customer/showSearch";
	}

	/* =====================
	 * 編集画面
	 * ===================== */
	@GetMapping("/{id}/edit")
	public String editForm(@PathVariable("id") Integer id,
			Model model) {
		model.addAttribute("customer", customerService.findById(id));
		model.addAttribute("function", "customer_edit");
		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 更新処理
	 * ===================== */
	@PostMapping("/update")
	public String update(@ModelAttribute Customer customer,
			RedirectAttributes redirectAttributes) {

		//    	if (customer.getStaff() == null) {
		//            Staff staff = new Staff();
		//            staff.setStaffId(
		//                ((Staff) session.getAttribute("loginname")).getStaffId()
		//            );
		//            customer.setStaff(staff);
		//        }
		customerService.update(customer);
		redirectAttributes.addFlashAttribute(
				"successMessage", "会員情報を更新しました。");
		return "redirect:/customer/detail/" + customer.getCustomerId();
	}

	/* =====================
	 * 削除処理（GET）
	 * ===================== */
	@GetMapping("/{id}/delete")
	public String delete(@PathVariable("id") Integer id,
			RedirectAttributes redirectAttributes) {

		customerService.deleteById(id);

		redirectAttributes.addFlashAttribute(
				"successMessage", "会員情報を削除しました。");

		return "redirect:/customer/showSearch";
	}

}
