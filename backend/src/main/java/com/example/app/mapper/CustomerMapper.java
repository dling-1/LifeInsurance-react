package com.example.app.mapper;

import java.util.List;
import java.util.Map;

import org.apache.ibatis.annotations.Mapper;

import com.example.app.domain.Customer;



@Mapper
public interface CustomerMapper {
	
	 /** 全件取得 */
    List<Customer> findAll();

    /** ID検索 */
    Customer findById(Integer customerId);

    /** 登録 */
    void insert(Customer customer);

    /** 更新 */
    void update(Customer customer);

    /** 削除 */
    void delete(Integer customerId);
    
    /** 検索条件 */
    List<Customer> search(Map<String, Object> map);
}


