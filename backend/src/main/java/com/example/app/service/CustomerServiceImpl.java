package com.example.app.service;

import java.time.LocalDate;
import java.time.Period;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.example.app.domain.Customer;
import com.example.app.mapper.CustomerMapper;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {

	private final CustomerMapper customerMapper;

	@Override
	public List<Customer> findAll() {

		return customerMapper.findAll();
	}

	@Override
	public Customer findById(Integer customerId) {

		return customerMapper.findById(customerId);
	}

	@Override
	public Customer register(Customer customer) {
		
		// 年齢計算
		LocalDate today = LocalDate.now();
		int age = Period.between(customer.getBirthday(), today).getYears();
		customer.setAge(age);

		customerMapper.insert(customer);
		return customer;
	}

	
	@Override
	public  Customer update(Customer customer) {
		customerMapper.update(customer);
		return customer;

	}

	@Override
	public void deleteById(Integer customerId) {
		customerMapper.delete(customerId);

	}

	@Override
	public List<Customer> search(Map<String, Object> map) {

		return customerMapper.search(map);
	}

}
