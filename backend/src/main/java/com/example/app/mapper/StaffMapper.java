package com.example.app.mapper;

import org.apache.ibatis.annotations.Mapper;

import com.example.app.domain.Staff;

@Mapper
public interface StaffMapper {

	Staff selectByIdAndPass(String id);
}
