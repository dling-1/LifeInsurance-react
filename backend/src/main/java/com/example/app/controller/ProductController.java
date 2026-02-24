package com.example.app.controller;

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
import com.example.app.domain.Product;
import com.example.app.domain.Staff;
import com.example.app.service.ProductService;

import lombok.RequiredArgsConstructor;

@Controller
@RequiredArgsConstructor
@RequestMapping("/product")
public class ProductController {
	private final ProductService productService;
	private final HttpSession session;

	/* =====================
	 * 一覧画面表示
	 * ===================== */
	@GetMapping("/showSearch")
	public String search(Model model) {

		model.addAttribute("function", "product");
		List<Product> productList = productService.findAll();
		model.addAttribute("productList", productList);
		return "layout/base";
	}

	/* =====================
	 * 検索条件
	 * ===================== */
	@PostMapping("/search")
	public String search(
			@RequestParam(required = false) Integer productId,
			@RequestParam(required = false) String productName,
			@RequestParam(required = false) String productType,
			@RequestParam(required = false) Integer insuranceTerm,
			@RequestParam(required = false) Integer premiumAmount,
			@RequestParam(required = false) Integer insuranceAmount,
			@RequestParam(required = false) String saleStatus,
			Model model) {
		// 検索条件を保持（★ここがポイント）
		model.addAttribute("productId", productId);
		model.addAttribute("productName", productName);
		model.addAttribute("productType", productType);
		model.addAttribute("premiumAmount", premiumAmount);
		model.addAttribute("insuranceAmount", insuranceAmount);
		model.addAttribute("saleStatus", saleStatus);
		model.addAttribute("insuranceTerm", insuranceTerm);

		//		 すべて未入力の場合は検索しない
		if (productId == null &&
				(productName == null || productName.isBlank()) &&
				(productType == null || productType.isBlank())
				&& insuranceTerm == null
				&& premiumAmount == null
				&& insuranceAmount == null
				&& (saleStatus == null || saleStatus.isBlank())) {

			//			model.addAttribute("customerList", List.of());
			model.addAttribute("errorMessage", "検索条件を1つ以上入力してください。");
			model.addAttribute("function", "product");
			return "layout/base";
		}

		Map<String, Object> params = new HashMap<>();
		params.put("productId", productId);
		params.put("productName", productName);
		params.put("productType", productType);
		params.put("premiumAmount", premiumAmount);
		params.put("insuranceAmount", insuranceAmount);
		params.put("insuranceTerm", insuranceTerm);
		params.put("saleStatus", saleStatus);

		List<Product> productList = productService.search(params);

		// 検索結果が0件の場合
		if (productList == null || productList.isEmpty()) {
			model.addAttribute("message", "該当する商品情報はありません。");
		}

		model.addAttribute("productList", productList);
		model.addAttribute("function", "product");

		return "layout/base";
	}

	/** 新規登録画面 */
	@GetMapping("/create")
	public String createForm(Model model) {
		model.addAttribute("product", new Product());
		model.addAttribute("function", "product_create");
		return AppConstants.LAYOUT_BASE;
	}

	/** 新規登録処理 */
	@PostMapping("/create")
	public String create(
			@Valid Product product,
			Errors errors,
			RedirectAttributes redirectAttributes,
			Model model) {

		if (errors.hasErrors()) {

			model.addAttribute("function", "product_create");

			return AppConstants.LAYOUT_BASE;
		}

		Staff loginUser = (Staff) session.getAttribute("loginname");
		productService.create(product, loginUser.getLoginId());

		redirectAttributes.addFlashAttribute("message", "商品を登録しました");
		return "redirect:/product/showSearch";

	}

	/* =====================
	* 詳細画面
	* ===================== */

	@GetMapping("/detail/{id}")
	public String detail(@PathVariable Integer id, Model model) {
		Product product = productService.findById(id);
		model.addAttribute("product", product);
		model.addAttribute("function", "product_detail");

		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 編集画面
	 * ===================== */
	@GetMapping("/{id}/edit")
	public String editForm(@PathVariable("id") Integer id,
			Model model) {
		model.addAttribute("product", productService.findById(id));
		model.addAttribute("function", "product_edit");
		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 更新処理
	 * ===================== */
	@PostMapping("/update")
	public String update(@ModelAttribute Product product) {

		//    	if (customer.getStaff() == null) {
		//            Staff staff = new Staff();
		//            staff.setStaffId(
		//                ((Staff) session.getAttribute("loginname")).getStaffId()
		//            );
		//            customer.setStaff(staff);
		//        }
		productService.update(product, null);
		return "redirect:/product/detail/" + product.getProductId();
	}

	/* =====================
	 * 削除処理（GET）
	 * ===================== */
	@GetMapping("/{id}/delete")
	public String delete(@PathVariable("id") Integer id,
			RedirectAttributes redirectAttributes) {

		try {
			productService.delete(id);
			redirectAttributes.addFlashAttribute(
					"message", "商品情報を削除しました。");
			return "redirect:/product/showSearch";
		} catch (RuntimeException e) {
			redirectAttributes.addFlashAttribute("errorMessage", e.getMessage());
			return "redirect:/product/detail/" + id;
		}

	}

}
