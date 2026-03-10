package com.example.app.controller;

import java.util.List;
import java.util.Map;

import jakarta.servlet.http.HttpSession;
import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.Errors;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.app.domain.Product;
import com.example.app.domain.Staff;
import com.example.app.service.ProductService;

import lombok.RequiredArgsConstructor;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;
    private final HttpSession session;

    /* =====================
     * 商品一覧
     * ===================== */
    @GetMapping
    public ResponseEntity <List<Product>> findAll() {

        List<Product> productList = productService.findAll();

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(productList);
    }

    /* =====================
     * 商品検索
     * ===================== */
    @PostMapping("/search")
    public ResponseEntity<?> search(@RequestBody Map<String,Object> params) {

        if(params == null || params.isEmpty()){
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("検索条件を入力してください");
        }

        List<Product> productList = productService.search(params);

        if(productList == null || productList.isEmpty()){
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("該当する商品情報はありません");
        }

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(productList);
    }

    /* =====================
     * 商品詳細
     * ===================== */
    @GetMapping("/{id}")
    public ResponseEntity<Product> detail(@PathVariable Integer id){

        Product product = productService.findById(id);

        if(product == null){
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .build();
        }

        return ResponseEntity
                .status(HttpStatus.OK)
                .body(product);
    }

    /* =====================
     * 商品登録
     * ===================== */
    @PostMapping
    public ResponseEntity<Product> create(
            @Valid @RequestBody Product product,
            Errors errors){

        if(errors.hasErrors()){
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .build();
        }

        Staff loginUser = (Staff) session.getAttribute("loginname");

        if(loginUser == null){
            return ResponseEntity
                    .status(HttpStatus.UNAUTHORIZED)
                    .build();
        }

        productService.create(product, loginUser.getLoginId());

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .build();
    }

    /* =====================
     * 商品更新
     * ===================== */
    @PutMapping("/{id}")
    public ResponseEntity<?> update(
            @PathVariable Integer id,
            @RequestBody Product product){

        Product exist = productService.findById(id);

        if(exist == null){
            return ResponseEntity
                    .status(HttpStatus.NOT_FOUND)
                    .body("更新対象の商品がありません");
        }

        product.setProductId(id);

        productService.update(product,null);

        return ResponseEntity
                .status(HttpStatus.OK)
                .body("商品を更新しました");
    }

    /* =====================
     * 商品削除
     * ===================== */
    @DeleteMapping("/{id}")
    public ResponseEntity<?> delete(@PathVariable Integer id){

        try{

            productService.delete(id);

            return ResponseEntity
                    .status(HttpStatus.OK)
                    .body("商品情報を削除しました");

        }catch(RuntimeException e){

            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body(e.getMessage());
        }
    }
}