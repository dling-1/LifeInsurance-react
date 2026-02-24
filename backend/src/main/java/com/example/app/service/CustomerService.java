package com.example.app.service;

import java.util.List;
import java.util.Map;

import com.example.app.domain.Customer;

public interface CustomerService {

	 List<Customer> findAll();
	 List<Customer> search(Map<String, Object> map);

	    Customer findById(Integer customerId);

	    void register(Customer customer);

	    void update(Customer customer);

	    void deleteById(Integer customerId);
	
	
	

	
}
