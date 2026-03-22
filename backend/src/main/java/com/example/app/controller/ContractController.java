package com.example.app.controller;

import java.util.List;

import jakarta.servlet.http.HttpSession;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.example.app.domain.Contract;
import com.example.app.domain.ContractSearch;
import com.example.app.domain.Staff;
import com.example.app.service.ApplicationService;
import com.example.app.service.ContractService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/contracts")
@RequiredArgsConstructor
public class ContractController {

    private final HttpSession session;
    private final ApplicationService applicationService;
    private final ContractService contractService;

    /* =====================
     * 一覧
     * ===================== */
    @GetMapping
    public ResponseEntity<List<Contract>> getList() {

        List<Contract> list = contractService.findAll();

        if (list == null || list.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        return ResponseEntity.ok(list);
    }

    /* =====================
     * 検索
     * ===================== */
    @PostMapping("/search")
    public ResponseEntity<List<Contract>> search(@RequestBody ContractSearch condition) {

        List<Contract> list = contractService.search(condition);

        if (list == null || list.isEmpty()) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        return ResponseEntity.ok(list);
    }

    /* =====================
     * 詳細
     * ===================== */
    @GetMapping("/{id}")
    public ResponseEntity<Contract> getById(@PathVariable Integer id) {

        Contract contract = contractService.findByContractId(id);

        if (contract == null) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }

        return ResponseEntity.ok(contract);
    }

    /* =====================
     * 契約作成
     * ===================== */
    @PostMapping("/{applicationId}")
    public ResponseEntity<?> create(
            @PathVariable Integer applicationId,
            @RequestBody Contract contract) {

        try {
            Staff loginStaff = (Staff) session.getAttribute("loginname");

            if (loginStaff == null) {
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).build();
            }

            int createdId = contractService.create(
                    applicationId,
                    loginStaff.getStaffName(),
                    contract
            );

            return ResponseEntity
                    .status(HttpStatus.CREATED)
                    .body(createdId);

        } catch (IllegalStateException e) {

            // 🔥 业务错误（重复契約等）
            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(e.getMessage());

        } catch (Exception e) {

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("サーバーエラー");
        }
    }

    /* =====================
     * 削除
     * ===================== */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id) {

        try {
            int deleted = contractService.deleteById(id);

            return ResponseEntity.ok(deleted);

        } catch (IllegalStateException e) {

            return ResponseEntity
                    .status(HttpStatus.CONFLICT)
                    .body(e.getMessage());

        } catch (Exception e) {

            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("削除失敗");
        }
    }
}