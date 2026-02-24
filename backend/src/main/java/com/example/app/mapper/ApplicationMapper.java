package com.example.app.mapper;

import java.util.List;

import org.apache.ibatis.annotations.Mapper;

import com.example.app.domain.Application;

@Mapper
public interface ApplicationMapper {
	// 新規申込登録
	int insert(Application application);

	// 申込一覧取得 
	List<Application> findAll();

	//申込IDで取得（詳細）
	Application findById(Integer applicationId);

	//検索
	List<Application> search(Application application);

	// 更新 
	void updateApplication(Application application);

	//削除 
	void delete(Integer applicationId);
}
