package com.example.app.controller;

import java.util.List;

import jakarta.servlet.http.HttpSession;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.servlet.mvc.support.RedirectAttributes;

import com.example.app.common.AppConstants;
import com.example.app.domain.Application;
import com.example.app.domain.Contract;
import com.example.app.domain.ContractSearch;
import com.example.app.domain.Staff;
import com.example.app.service.ApplicationService;
import com.example.app.service.ContractService;

import lombok.RequiredArgsConstructor;

@Controller
@RequestMapping("/contract")
@RequiredArgsConstructor
public class ContractController {
	private final HttpSession session;
	private final ApplicationService applicationService;
	private final ContractService contractService;

	/* =====================
	 * 一覧画面表示
	 * ===================== */
	@GetMapping("showSearch")
	public String showSearch(Model model) {
		ContractSearch contractSearch = new ContractSearch();
		List<Contract> contractList = contractService.findAll();
		model.addAttribute("contractSearch", contractSearch);
		model.addAttribute("contractList", contractList);
		model.addAttribute("function", "contract");
		return AppConstants.LAYOUT_BASE;
	}

	/** 検索 */
	@PostMapping("/search")
	public String search(@ModelAttribute ContractSearch condition, Model model) {
		List<Contract> contractList = contractService.search(condition);

		// 検索結果が0件の場合
		if (contractList == null || contractList.isEmpty()) {
			model.addAttribute("successMessage", "該当する契約情報はありません。");
		}

		model.addAttribute("contractSearch", condition);
		model.addAttribute("contractList", contractList);
		model.addAttribute("function", "contract");
		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	    * 契約作成（申込詳細から）
	    * ===================== */
	@GetMapping("/create/{applicationId}")
	public String create(@PathVariable Integer applicationId, Model model) {

		Application application = applicationService.findById(applicationId);

		model.addAttribute("app", application);
		model.addAttribute("function", "contract_create");

		return AppConstants.LAYOUT_BASE;
	}

	/* =====================
	 * 契約登録（確定）
	 * ===================== */
	@PostMapping("/create/{applicationId}")
	public String createContract(
			@PathVariable Integer applicationId,
			@ModelAttribute Contract contract,
			RedirectAttributes redirectAttributes,
			Model model) {

		// ログインスタッフ取得
		Staff loginStaff = (Staff) session.getAttribute("loginname");

		// 契約作成
		try {
			contractService.create(applicationId,
					loginStaff.getStaffName(), contract);
		} catch (IllegalStateException e) {
			Application application = applicationService.findById(applicationId);
			model.addAttribute("app", application);
			model.addAttribute("errorMessage", e.getMessage());
			model.addAttribute("function", "contract_create");
			return AppConstants.LAYOUT_BASE;
		}
		// 完了メッセージ idは契約ID
		redirectAttributes.addFlashAttribute(
				"successMessage", "契約を完了しました");

		// 契約検索へ
		return "redirect:/contract/showSearch";
	}

	/* =====================
	 * 契約詳細表示
	 * ===================== */
	@GetMapping("/detail/{contractId}")
	public String detail(@PathVariable Integer contractId,
			Model model) {
		Contract contract = contractService.findByContractId(contractId);
		if (contract == null) {
			// 万一の保険
			return "redirect:/contract/search";
		}
		model.addAttribute("contract", contract);
		model.addAttribute("function", "contract_detail");
		return AppConstants.LAYOUT_BASE;
	}
}