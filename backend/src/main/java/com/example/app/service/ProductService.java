package com.example.app.service;

import java.util.List;
import java.util.Map;

import com.example.app.domain.Product;

public interface ProductService {
	 List<Product> findAll();
	 
	 /** 検索条件 */
	    List<Product> search(Map<String, Object> map);

	    Product findById(int productId);

	    void create(Product product, String loginUserId);

	    void update(Product product, String loginUserId);

	    void delete(int productId);
	

}
