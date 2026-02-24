package com.example.app.mapper;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

import com.example.app.domain.Product;

@Mapper
public interface ProductMapper {
	
	List<Product> findAll();

    Product findById(int productId);

    int insert(Product product);

    int update(Product product);

    int deleteById(int productId);
    
    /** 検索条件 */
    List<Product> search(Map<String, Object> map);
    
    

}
