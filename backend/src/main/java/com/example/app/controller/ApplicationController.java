package com.example.app.controller;

import java.time.LocalDate;
import java.util.List;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.springframework.format.annotation.DateTimeFormat;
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
import com.example.app.domain.Application;
import com.example.app.domain.Customer;
import com.example.app.domain.Product;
import com.example.app.domain.Staff;
import com.example.app.service.ApplicationService;
import com.example.app.service.CustomerService;
import com.example.app.service.ProductService;

import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/application")
@RequiredArgsConstructor
public class ApplicationController {
	private final HttpSession session;

	private final ProductService productService;
	private final CustomerService customerService;
	private final ApplicationService applicationService;

	/* =====================
	 * 一覧画面表示
	 * ===================== */
	@GetMapping("showSearch")
	public String showSearch(Model model) {

		model.addAttribute("applicationForm", new Application());
		// 一覧データ
		model.addAttribute("applicationList", applicationService.findAll());
		model.addAttribute("function", "application");

		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 検索条件
	 * ===================== */
	@PostMapping("/search")
	public String search(
			@RequestParam(required = false) Integer applicationId,
			@RequestParam(required = false) String customerName,
			@RequestParam(required = false) String productName,
			@RequestParam(required = false) String productType,
			@RequestParam(required = false) String paymentMethod,
			@RequestParam(required = false) String applicationStatus,
			@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
			@RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
			Model model) {

		// 検索条件を保持（★ここがポイント）
		model.addAttribute("applicationId", applicationId);
		model.addAttribute("customerName", customerName);
		model.addAttribute("productName", productName);
		model.addAttribute("productType", productType);
		model.addAttribute("paymentMethod", paymentMethod);
		model.addAttribute("applicationStatus", applicationStatus);
		model.addAttribute("startDate", startDate);
		model.addAttribute("endDate", endDate);

		// ★ 全条件未入力チェック
		boolean noCondition = applicationId == null
				&& isBlank(customerName)
				&& isBlank(productName)
				&& isBlank(productType)
				&& isBlank(paymentMethod)
				&& isBlank(applicationStatus)
				&& startDate == null
				&& endDate == null;

		if (noCondition) {
			model.addAttribute("applicationList", List.of());
			model.addAttribute("errorMessage", "検索条件を1つ以上入力してください。");
			model.addAttribute("function", "application");
			return AppConstants.LAYOUT_BASE;
		}
		//会員の名前取得
		Customer custome = new Customer();
		custome.setCustomerName(customerName);

		//商品取得
		Product product = new Product();
		product.setProductName(productName);
		product.setProductType(productType);

		//申込取得
		Application application = new Application();
		application.setApplicationId(applicationId);
		application.setCustomer(custome);
		application.setProduct(product);
		application.setPaymentMethod(paymentMethod);
		application.setApplicationStatus(applicationStatus);
		application.setStartDate(startDate);
		application.setEndDate(endDate);

		// ★ 検索実行
		List<Application> applicationList = applicationService.search(application);

		// 検索結果が0件の場合
		if (applicationList == null || applicationList.isEmpty()) {
			model.addAttribute("successMessage", "該当する申込情報はありません。");
		}

		model.addAttribute("applicationList", applicationList);
		model.addAttribute("function", "application");

		return AppConstants.LAYOUT_BASE;
	}

	private boolean isBlank(String s) {
		return s == null || s.isBlank();
	}

	/* =====================
	* 詳細画面
	* ===================== */
	@GetMapping("/detail/{id}")
	public String detail(@PathVariable Integer id, Model model) {
		Application application = applicationService.findById(id);
		model.addAttribute("app", application);
		model.addAttribute("function", "application_detail");

		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 新規申込登録画面
	 * ===================== */
	@GetMapping("/create")
	public String createForm(@RequestParam(value = "customerId", required = false) Integer customerId,
			Model model) {
		Application app = new Application();
		app.setCustomer(new Customer()); // ★必須
		app.setApplicationStatus("新規");

		// ★ 会員直申込の場合
		if (customerId != null) {

			Customer customer = customerService.findById(customerId);
			if (customer == null) {
				throw new IllegalArgumentException("顧客が存在しません");
				//				model.addAttribute("errorMessage", "指定された顧客が存在しません。");
				//				return "redirect:/application/showSearch";
			}
			app.setCustomer(customer);// ★ 顧客確定
			model.addAttribute("selectedCustomer", true);
		} else {
			// ★ 従来通り「選択式」
			app.setCustomer(new Customer());
			model.addAttribute("selectedCustomer", false);
			model.addAttribute("customerList", customerService.findAll());
		}

		model.addAttribute("applicationForm", app);
		model.addAttribute("function", "application_create");
		// 商品一覧（販売中のみ）
		model.addAttribute("productList", productService.findAll());
		// 顧客一覧
		//		model.addAttribute("customerList", customerService.findAll());
		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 登録処理
	 * ===================== */
	@PostMapping("/create")
	public String create(
			@Valid @ModelAttribute("applicationForm") Application applicationForm,
			Errors errors,
			RedirectAttributes redirectAttributes,
			Model model) {

		// ★ 明細（商品）未選択チェック
		if (applicationForm.getDetailList() == null || applicationForm.getDetailList().isEmpty()) {
			errors.reject("detailList", "商品を1件以上追加してください");
		}

		// 顧客未選択チェック
		if (applicationForm.getCustomer() == null ||
				applicationForm.getCustomer().getCustomerId() == null) {

			errors.rejectValue("customer", "error.customer", "顧客を選択してください");
		}

		if (errors.hasErrors()) {
			// ★ 会員直申込かどうかを復元
			if (applicationForm.getCustomer() != null &&
					applicationForm.getCustomer().getCustomerId() != null) {
				Customer customer = customerService.findById(
						applicationForm.getCustomer().getCustomerId());
				
				applicationForm.setCustomer(customer);// ★ 顧客確定
				model.addAttribute("selectedCustomer", true);
			} else {
				model.addAttribute("selectedCustomer", false);
				model.addAttribute("customerList", customerService.findAll());
			}
			model.addAttribute("customerList", customerService.findAll());
//			model.addAttribute("productList", productService.findAll());
			model.addAttribute("function", "application_create");
			return AppConstants.LAYOUT_BASE;
		}

		// ★ ログインスタッフを設定
		Staff loginStaff = (Staff) session.getAttribute("loginname");
		applicationForm.setCreatedBy(loginStaff.getLoginId());
		applicationForm.setUpdatedBy(loginStaff.getLoginId());
		applicationForm.setStaff(loginStaff);

		applicationService.create(applicationForm);
		redirectAttributes.addFlashAttribute(
				"successMessage", "申し込みが完了しました。");
		return "redirect:/application/showSearch";
	}

	/* =====================
	 * 編集画面
	 * ===================== */
	@GetMapping("/edit/{id}")
	public String editForm(@PathVariable() Integer id,
			RedirectAttributes redirectAttributes,
			Model model) {
		Application app = applicationService.findById(id);

		model.addAttribute("applicationEdit", app);
		model.addAttribute("productList", productService.findAll());
		model.addAttribute("function", "application_edit");
		return AppConstants.LAYOUT_BASE;
	}

	@PostMapping("/update")
	public String update(@ModelAttribute Application application,
			RedirectAttributes redirectAttributes,
			Model model) {

		Application current = applicationService.findById(application.getApplicationId());

		// 承認後のため、チェック
		if (!"新規".equals(current.getApplicationStatus())) {
			redirectAttributes.addFlashAttribute("successMessage",
					"ステータスが承認後のため、この申込は編集できません");
			return "redirect:/application/edit/" + application.getApplicationId();
		}

		applicationService.update(application);
		return "redirect:/application/detail/" + application.getApplicationId();
	}

	/* =====================
	 * 削除処理（GET）
	 * ===================== */
	@GetMapping("/{id}/delete")
	public String delete(@PathVariable("id") Integer id,
			RedirectAttributes redirectAttributes) {

		applicationService.deleteById(id);

		redirectAttributes.addFlashAttribute(
				"successMessage", "申込情報を削除しました。");

		return "redirect:/application/showSearch";
	}

}
