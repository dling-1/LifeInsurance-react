package com.example.app.controller;

import java.net.URI;
import java.time.LocalDate;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.app.domain.Customer;
import com.example.app.domain.Staff;
import com.example.app.service.CustomerService;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor

public class CustomerController {

    private final CustomerService customerService;
    private final HttpSession session;

    /* =====================
     * 一覧取得
     * ===================== */
    @GetMapping
    public ResponseEntity<List<Customer>> findAll() {
        List<Customer> customers = customerService.findAll();
        return ResponseEntity.ok(customers);   // 200 OK
    }

    /* =====================
     * 詳細取得
     * ===================== */
    @GetMapping("/{id}")
    public ResponseEntity<Customer> findById(@PathVariable Integer id) {

        Customer customer = customerService.findById(id);

        if (customer == null) {
            return ResponseEntity.notFound().build();  // 404
        }

        return ResponseEntity.ok(customer); // 200
    }

    /* =====================
     * 検索
     * ===================== */
    @GetMapping("/search")
    public ResponseEntity<?> search(
            @RequestParam(required = false) Integer customerId,
            @RequestParam(required = false) String customerName,
            @RequestParam(required = false) String email,
            @RequestParam(required = false) String phoneNumber,
            @RequestParam(required = false) String address,
            @RequestParam(required = false) String birthday,
            @RequestParam(required = false) LocalDate customerStartFrom,
            @RequestParam(required = false) LocalDate customerStartTo) {

    	 boolean isAllEmpty =
    	            customerId == null &&
    	            (customerName == null || customerName.isBlank()) &&
    	            (email == null || email.isBlank()) &&
    	            (phoneNumber == null || phoneNumber.isBlank()) &&
    	            (address == null || address.isBlank()) &&
    	            (birthday == null || birthday.isBlank()) &&
    	            customerStartFrom == null &&
    	            customerStartTo == null;

    	    if (isAllEmpty) {
    	        Map<String, String> error = new HashMap<>();
    	        error.put("message", "検索条件を1つ以上入力してください。");

    	        return ResponseEntity
    	                .badRequest()
    	                .body(error);   // 400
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

        List<Customer> result = customerService.search(params);

        return ResponseEntity.ok(result);
    }

    /* =====================
     * 新規登録
     * ===================== */
    @PostMapping
    public ResponseEntity<Customer> create(@RequestBody @Valid Customer customer) {

        Staff loginStaff = (Staff) session.getAttribute("loginname");

        if (loginStaff == null) {
            System.out.println("ログインしていません");
            return ResponseEntity.status(401).build(); // 401 Unauthorized
        }

        Staff staff = new Staff();
        staff.setStaffId(loginStaff.getStaffId());
        customer.setStaff(staff);

        Customer saved = customerService.register(customer);

        return ResponseEntity
                .created(URI.create("/api/customers/" + saved.getCustomerId())) // 201
                .body(saved);
    }

    /* =====================
     * 更新
     * ===================== */
    @PutMapping("/{id}")
    public ResponseEntity<Customer> update(
            @PathVariable Integer id,
            @RequestBody Customer customer) {

        Customer existing = customerService.findById(id);

        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        customer.setCustomerId(id);

        Customer updated = customerService.update(customer);

        return ResponseEntity.ok(updated); // 200
    }

    /* =====================
     * 削除
     * ===================== */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {

        Customer existing = customerService.findById(id);

        if (existing == null) {
            return ResponseEntity.notFound().build();
        }

        customerService.deleteById(id);

        return ResponseEntity.noContent().build(); // 204
    }
}