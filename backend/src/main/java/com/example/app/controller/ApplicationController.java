package com.example.app.controller;


import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.app.domain.Application;
import com.example.app.service.ApplicationService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
public class ApplicationController {

    private final ApplicationService applicationService;

    /* =====================
     * 一覧
     * ===================== */
    @GetMapping
    public ResponseEntity<List<Application>> findAll() {

        List<Application> list = applicationService.findAll();

        return ResponseEntity.ok(list);
    }

    /* =====================
     * 詳細
     * ===================== */
    @GetMapping("/{id}")
    public ResponseEntity<?> findById(@PathVariable Integer id) {

        Application app = applicationService.findById(id);

        if (app == null) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("該当する申込が存在しません");
        }

        return ResponseEntity.ok(app);
    }

    /* =====================
     * 検索
     * ===================== */
    @PostMapping("/search")
    public ResponseEntity<?> search(@RequestBody Application condition) {

        // 条件未输入检查（对应你原来的逻辑）
        boolean noCondition =
                condition.getApplicationId() == null &&
                isBlank(condition.getCustomer() != null ? condition.getCustomer().getCustomerName() : null) &&
                isBlank(condition.getProduct() != null ? condition.getProduct().getProductName() : null) &&
                isBlank(condition.getProduct() != null ? condition.getProduct().getProductType() : null) &&
                isBlank(condition.getPaymentMethod()) &&
                isBlank(condition.getApplicationStatus()) &&
                condition.getStartDate() == null &&
                condition.getEndDate() == null;

        if (noCondition) {
            return ResponseEntity
                    .badRequest()
                    .body("検索条件を1つ以上入力してください");
        }

        List<Application> list = applicationService.search(condition);

        if (list == null || list.isEmpty()) {
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("該当する申込情報はありません");
        }

        return ResponseEntity.ok(list);
    }

    /* =====================
     * 登録
     * ===================== */
    @PostMapping
    public ResponseEntity<?> create(@RequestBody Application app) {

        // ★ 明細チェック（你原来的逻辑）
        if (app.getDetailList() == null || app.getDetailList().isEmpty()) {
            return ResponseEntity
                    .badRequest()
                    .body("商品を1件以上追加してください");
        }

        // ★ 顧客チェック
        if (app.getCustomer() == null || app.getCustomer().getCustomerId() == null) {
            return ResponseEntity
                    .badRequest()
                    .body("顧客を選択してください");
        }

        try {
            applicationService.create(app);

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(app);

        } catch (Exception e) {

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("登録に失敗しました");
        }
    }

    /* =====================
     * 更新（ステータス制御）
     * ===================== */
    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            @PathVariable Integer id,
            @RequestBody Application application) {

        Application current = applicationService.findById(id);

        // ★ 承認後チェック（你原来的逻辑 그대로）
        if (!"新規".equals(current.getApplicationStatus())) {
            return ResponseEntity
                    .badRequest()
                    .body("ステータスが承認後のため編集できません");
        }

        applicationService.update(application);

        return ResponseEntity.ok(application);
    }

    /* =====================
     * 削除
     * ===================== */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {

        try {
            applicationService.deleteById(id);

            return ResponseEntity.ok("削除しました");

        } catch (Exception e) {

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("削除に失敗しました");
        }
    }

    /* ===================== */
    private boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}