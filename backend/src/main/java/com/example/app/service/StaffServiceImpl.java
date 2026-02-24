package com.example.app.service;

import org.springframework.stereotype.Service;

import com.example.app.domain.Staff;
import com.example.app.mapper.StaffMapper;

import lombok.RequiredArgsConstructor;


@Service
@RequiredArgsConstructor
public class StaffServiceImpl implements StaffService{
	private final StaffMapper mapper;
	
	@Override
	public Staff isCorrectIdAndPassword(String loginId) {
		Staff staff = mapper.selectByIdAndPass(loginId);
		// ログインID が正しいかチェック
				
				return staff;
			}

	
}
