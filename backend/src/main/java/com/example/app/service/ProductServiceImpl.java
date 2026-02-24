package com.example.app.service;

import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.app.domain.Product;
import com.example.app.mapper.ApplicationDetailMapper;
import com.example.app.mapper.ProductMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {

	private final ProductMapper productMapper;
	private final ApplicationDetailMapper DetailMapper;

	@Override
	public List<Product> findAll() {
		return productMapper.findAll();
	}

	@Override
	public Product findById(int productId) {
		return productMapper.findById(productId);
	}

	@Override
	public void create(Product product, String loginUserId) {
		product.setCreatedBy(loginUserId);
		product.setUpdatedBy(loginUserId);
		productMapper.insert(product);
	}

	@Override
	public void update(Product product, String loginUserId) {
		product.setUpdatedBy(loginUserId);
		productMapper.update(product);
	}

	@Override
	public void delete(int productId) {
		 int count = DetailMapper.countUsedInApplication(productId);

		    if (count > 0) {
		        throw new RuntimeException("この商品は申込情報で使用されているため削除できません。");
		    }
		productMapper.deleteById(productId);
	}

	@Override
	public List<Product> search(Map<String, Object> map) {

		return productMapper.search(map);
	}
}
